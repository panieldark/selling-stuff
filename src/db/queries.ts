import { randomUUID } from "node:crypto";
import { asc, desc, eq } from "drizzle-orm";

import { getDb } from "@/db/client";
import { getMockStore } from "@/db/mock-store";
import { inquiries, itemImages, items } from "@/db/schema";
import type { Inquiry, ItemStatus, SaleItem } from "@/lib/types";
import { slugify } from "@/lib/utils";

function isMissingRelationError(error: unknown) {
  return (
    error instanceof Error &&
    /relation ".*" does not exist/i.test(error.message)
  );
}

async function withReadFallback<T>(query: () => Promise<T>, fallback: () => T) {
  try {
    return await query();
  } catch (error) {
    if (isMissingRelationError(error)) {
      console.warn("Database schema missing, falling back to mock data.", error);
      return fallback();
    }

    throw error;
  }
}

function mapItemRecord(
  item: typeof items.$inferSelect,
  imagesForItem: typeof itemImages.$inferSelect[],
): SaleItem {
  return {
    ...item,
    createdAt: item.createdAt.toISOString(),
    bundleLabel: item.bundleLabel,
    images: imagesForItem
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((image) => ({
        id: image.id,
        url: image.url,
        alt: image.alt,
        sortOrder: image.sortOrder,
      })),
  } as SaleItem;
}

function mapInquiryRecord(
  inquiry: typeof inquiries.$inferSelect,
  itemSlug: string,
): Inquiry {
  return {
    ...inquiry,
    itemSlug,
    createdAt: inquiry.createdAt.toISOString(),
    updatedAt: inquiry.updatedAt.toISOString(),
  } as Inquiry;
}

export async function listItems() {
  const db = getDb();

  if (!db) {
    return getMockStore().items.sort((a, b) => a.title.localeCompare(b.title));
  }

  return withReadFallback(
    async () => {
      const itemRows = await db.select().from(items).orderBy(asc(items.title));
      const imageRows = await db.select().from(itemImages).orderBy(asc(itemImages.sortOrder));

      return itemRows.map((item) =>
        mapItemRecord(
          item,
          imageRows.filter((image) => image.itemId === item.id),
        ),
      );
    },
    () => getMockStore().items.sort((a, b) => a.title.localeCompare(b.title)),
  );
}

export async function getItemBySlug(slug: string) {
  const db = getDb();

  if (!db) {
    return getMockStore().items.find((item) => item.slug === slug) ?? null;
  }

  return withReadFallback(
    async () => {
      const [item] = await db.select().from(items).where(eq(items.slug, slug)).limit(1);

      if (!item) {
        return null;
      }

      const imageRows = await db
        .select()
        .from(itemImages)
        .where(eq(itemImages.itemId, item.id))
        .orderBy(asc(itemImages.sortOrder));

      return mapItemRecord(item, imageRows);
    },
    () => getMockStore().items.find((item) => item.slug === slug) ?? null,
  );
}

export async function createItem(input: Omit<SaleItem, "id" | "slug" | "createdAt">) {
  const db = getDb();
  const slug = slugify(input.title);

  if (!db) {
    const store = getMockStore();
    const record: SaleItem = {
      ...input,
      id: randomUUID(),
      slug,
      createdAt: new Date().toISOString(),
    };
    store.items.unshift(record);
    return record;
  }

  const [item] = await db
    .insert(items)
    .values({
      slug,
      title: input.title,
      price: input.price,
      status: input.status,
      category: input.category,
      room: input.room,
      condition: input.condition,
      description: input.description,
      pickupLocation: input.pickupLocation,
      bundleLabel: input.bundleLabel,
    })
    .returning();

  if (input.images.length > 0) {
    await db.insert(itemImages).values(
      input.images.map((image, index) => ({
        itemId: item.id,
        url: image.url,
        alt: image.alt,
        sortOrder: index,
      })),
    );
  }

  return getItemBySlug(slug);
}

export async function updateItemStatus(itemId: string, status: ItemStatus) {
  const db = getDb();

  if (!db) {
    const item = getMockStore().items.find((entry) => entry.id === itemId);
    if (item) {
      item.status = status;
    }
    return item ?? null;
  }

  await db.update(items).set({ status }).where(eq(items.id, itemId));
  const [updated] = await db.select().from(items).where(eq(items.id, itemId)).limit(1);
  return updated;
}

export async function listInquiries() {
  const db = getDb();

  if (!db) {
    return getMockStore().inquiries
      .map((inquiry) => inquiry)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return withReadFallback(
    async () => {
      const rows = await db
        .select({
          inquiry: inquiries,
          itemSlug: items.slug,
        })
        .from(inquiries)
        .innerJoin(items, eq(inquiries.itemId, items.id))
        .orderBy(desc(inquiries.createdAt));

      return rows.map(({ inquiry, itemSlug }) => mapInquiryRecord(inquiry, itemSlug));
    },
    () =>
      getMockStore().inquiries
        .map((inquiry) => inquiry)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );
}

export async function getInquiryByToken(token: string) {
  const db = getDb();

  if (!db) {
    return getMockStore().inquiries.find((entry) => entry.accessToken === token) ?? null;
  }

  return withReadFallback(
    async () => {
      const [row] = await db
        .select({
          inquiry: inquiries,
          itemSlug: items.slug,
        })
        .from(inquiries)
        .innerJoin(items, eq(inquiries.itemId, items.id))
        .where(eq(inquiries.accessToken, token))
        .limit(1);

      if (!row) {
        return null;
      }

      return mapInquiryRecord(row.inquiry, row.itemSlug);
    },
    () => getMockStore().inquiries.find((entry) => entry.accessToken === token) ?? null,
  );
}

export async function createInquiry(input: {
  itemId: string;
  buyerName: string;
  contactType: Inquiry["contactType"];
  contactValue: string;
  note: string;
}) {
  const db = getDb();
  const accessToken = randomUUID().replaceAll("-", "");

  if (!db) {
    const store = getMockStore();
    const item = store.items.find((entry) => entry.id === input.itemId);

    if (!item) {
      throw new Error("Item not found.");
    }

    const inquiry: Inquiry = {
      id: randomUUID(),
      itemId: input.itemId,
      itemSlug: item.slug,
      buyerName: input.buyerName,
      contactType: input.contactType,
      contactValue: input.contactValue,
      note: input.note,
      status: "new",
      accessToken,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.inquiries.unshift(inquiry);
    return inquiry;
  }

  const [item] = await db.select().from(items).where(eq(items.id, input.itemId)).limit(1);

  if (!item) {
    throw new Error("Item not found.");
  }

  const [inquiry] = await db
    .insert(inquiries)
    .values({
      itemId: input.itemId,
      buyerName: input.buyerName,
      contactType: input.contactType,
      contactValue: input.contactValue,
      note: input.note,
      accessToken,
      status: "new",
    })
    .returning();

  return mapInquiryRecord(inquiry, item.slug);
}

export async function updateInquiryStatus(inquiryId: string, status: Inquiry["status"]) {
  const db = getDb();

  if (!db) {
    const inquiry = getMockStore().inquiries.find((entry) => entry.id === inquiryId);
    if (inquiry) {
      inquiry.status = status;
      inquiry.updatedAt = new Date().toISOString();
    }
    return inquiry ?? null;
  }

  await db
    .update(inquiries)
    .set({ status, updatedAt: new Date() })
    .where(eq(inquiries.id, inquiryId));

  const [row] = await db
    .select({
      inquiry: inquiries,
      itemSlug: items.slug,
    })
    .from(inquiries)
    .innerJoin(items, eq(inquiries.itemId, items.id))
    .where(eq(inquiries.id, inquiryId))
    .limit(1);

  return row ? mapInquiryRecord(row.inquiry, row.itemSlug) : null;
}
