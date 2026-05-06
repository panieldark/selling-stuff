import { asc, eq } from "drizzle-orm";

import { getDb } from "@/db/client";
import { itemImages, items } from "@/db/schema";
import { sampleItems } from "@/lib/sample-data";

async function main() {
  const db = getDb();

  if (!db) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const existing = await db.select().from(items).orderBy(asc(items.createdAt));

  if (existing.length > 0) {
    console.log(`Seed skipped: ${existing.length} items already exist.`);
    return;
  }

  for (const sample of sampleItems) {
    const [created] = await db
      .insert(items)
      .values({
        slug: sample.slug,
        title: sample.title,
        price: sample.price,
        status: sample.status,
        category: sample.category,
        room: sample.room,
        condition: sample.condition,
        description: sample.description,
        pickupLocation: sample.pickupLocation,
        bundleLabel: sample.bundleLabel,
      })
      .returning();

    if (sample.images.length > 0) {
      await db.insert(itemImages).values(
        sample.images.map((image, index) => ({
          itemId: created.id,
          url: image.url,
          alt: image.alt,
          sortOrder: index,
        })),
      );
    }
  }

  const [lowOak] = await db.select().from(items).where(eq(items.slug, "low-oak-dresser"));
  console.log(`Seeded ${sampleItems.length} items. Example item id: ${lowOak?.id ?? "n/a"}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
