import { NextResponse } from "next/server";
import { z } from "zod";

import { createItem } from "@/db/queries";
import { isAdminAuthenticated } from "@/lib/admin";

const imageSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  alt: z.string(),
  sortOrder: z.number(),
});

const createItemSchema = z.object({
  title: z.string().min(3),
  price: z.number().int().nonnegative(),
  status: z.enum(["available", "reserved", "sold"]),
  category: z.enum([
    "furniture",
    "decor",
    "lighting",
    "kitchenware",
    "electronics",
    "storage",
    "clothing",
    "other",
  ]),
  room: z.enum(["bedroom", "living/office", "kitchen", "closet"]),
  condition: z.enum(["new", "excellent", "good", "fair"]),
  description: z.string().min(3),
  pickupLocation: z.string().min(3),
  bundleLabel: z.string().nullable(),
  images: z.array(imageSchema),
});

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = createItemSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json({ error: "Invalid item payload." }, { status: 400 });
  }

  const item = await createItem(payload.data);
  return NextResponse.json({ item });
}
