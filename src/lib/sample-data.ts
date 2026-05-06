import { DEFAULT_PICKUP_LOCATION } from "@/lib/constants";
import type { Inquiry, SaleItem } from "@/lib/types";
import { slugify } from "@/lib/utils";

function item(
  id: string,
  title: string,
  price: number,
  room: SaleItem["room"],
  category: SaleItem["category"],
  condition: SaleItem["condition"],
  status: SaleItem["status"],
  description: string,
  imageUrls: string[],
  bundleLabel?: string,
): SaleItem {
  return {
    id,
    slug: slugify(title),
    title,
    price,
    room,
    category,
    condition,
    status,
    description,
    pickupLocation: DEFAULT_PICKUP_LOCATION,
    bundleLabel: bundleLabel ?? null,
    createdAt: new Date().toISOString(),
    images: imageUrls.map((url, index) => ({
      id: `${id}-${index}`,
      url,
      alt: title,
      sortOrder: index,
    })),
  };
}

export const sampleItems: SaleItem[] = [
  item(
    "item-1",
    "Low oak dresser",
    180,
    "bedroom",
    "furniture",
    "good",
    "available",
    "Clean lines, six drawers, no wobble. One light surface mark on the top edge.",
    [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-2",
    "Glass floor lamp",
    70,
    "living/office",
    "lighting",
    "excellent",
    "available",
    "Soft white glow, heavy base, easy to place next to a sofa or desk.",
    [
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-3",
    "Stainless kitchen cart",
    95,
    "kitchen",
    "kitchenware",
    "good",
    "reserved",
    "Compact prep surface with lower shelf. Rolls smoothly and locks in place.",
    [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-4",
    "Black coat rack",
    45,
    "closet",
    "storage",
    "good",
    "available",
    "Slim footprint, matte black finish, works for entry or bedroom overflow.",
    [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-5",
    "Dining chair pair",
    140,
    "living/office",
    "furniture",
    "good",
    "available",
    "Two matching chairs with a clean silhouette. Sold together.",
    [
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=80",
    ],
    "Pair only",
  ),
  item(
    "item-6",
    "Ceramic side table",
    85,
    "living/office",
    "decor",
    "excellent",
    "sold",
    "Compact accent table with a glossy finish and no chips.",
    [
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-7",
    "Mirror door cabinet",
    160,
    "bedroom",
    "storage",
    "fair",
    "available",
    "Tall mirrored cabinet with visible wear on one side panel but solid storage inside.",
    [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    ],
  ),
  item(
    "item-8",
    "Desk bundle",
    220,
    "living/office",
    "furniture",
    "good",
    "available",
    "Writing desk, task chair, and lamp together. Prefer to move it in one pickup.",
    [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80",
    ],
    "Desk + chair + lamp",
  ),
];

export const sampleInquiries: Inquiry[] = [];
