import {
  DEFAULT_CATEGORY,
  DEFAULT_CONDITION,
  DEFAULT_PICKUP_LOCATION,
  DEFAULT_ROOM,
} from "@/lib/constants";
import type { Inquiry, SaleItem } from "@/lib/types";
import { slugify } from "@/lib/utils";

function item(
  id: string,
  title: string,
  price: number | null,
  description: string,
  imageUrls: string[],
  bundleLabel?: string,
): SaleItem {
  return {
    id,
    slug: slugify(title),
    title,
    price,
    room: DEFAULT_ROOM,
    category: DEFAULT_CATEGORY,
    condition: DEFAULT_CONDITION,
    status: "available",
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
    "Standing desk",
    50,
    "Original $360 with shipping.",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUpkMPmGvHTOkYisgdtbuvc2BXorRlGAj5JM7m"],
  ),
  item(
    "item-1b",
    "Standing Desk 2",
    50,
    "Original $549 from liquidation store.",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU8Iuia2qQQLzmAUiy9D5MoRga37SdFbHPpqTj"],
  ),
  item(
    "item-2",
    "Queen bed frame",
    120,
    "Amazing quality, very sturdy, no squeaking. Original price $375. https://www.amazon.com/dp/B075GY6KHB",
    [
      "https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUIqJuDpkYcZn5luRHLbFwANJdj6pay3m48s2B",
      "https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUQ6h7AWTsLo2wK8lnO9TSUJibhG0NCHyjfr65",
    ],
  ),
  item(
    "item-3",
    "Drawer unit",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU97eJJYpHSP9X05m2YgKRkflBwQ4O6xWFyJNG"],
  ),
  item(
    "item-4",
    "Black drawer dresser",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU8zxolzQQLzmAUiy9D5MoRga37SdFbHPpqTjI"],
  ),
  item(
    "item-5",
    "Organizer",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUdMUA6vNZCGl1FgWBAYjXMatEpJ8cI3sQVw05"],
  ),
  item(
    "item-6",
    "Comfy couch",
    50,
    "Original $600.",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUYpZiqcFOb7ytd6aKcFkAqCwnx80Nfjzl5TVR"],
  ),
  item(
    "item-7",
    "Rug",
    40,
    "8'x10.5. Original $259.99 from Ikea.",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUEFTQBvC5IuhWPy6GCbfNlmnAr8jDsptaZJqT"],
  ),
  item(
    "item-8",
    "Cutting board set",
    10,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUq6lS4T9G75zAseZcjUObT9VFgRoi2PyrfxDu"],
  ),
  item(
    "item-9",
    "NINJA blender",
    40,
    "Original $150. https://www.amazon.com/dp/B0BMGSZMW9?th=1",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUqK1Pu19G75zAseZcjUObT9VFgRoi2PyrfxDu"],
  ),
  item(
    "item-10",
    "Trash can",
    30,
    "Original $99.",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUO4x0uaPVREJnCTyY3szZvw7HerDkmBbFqtL5"],
  ),
  item(
    "item-11",
    "3-tier shoe bench",
    30,
    "Original $99 Costco. https://trinityii.com/collections/shoe-organizers/products/3-tier-shoe-bench-slate-gray",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUpW7sbZrvHTOkYisgdtbuvc2BXorRlGAj5JM7"],
  ),
  item(
    "item-12",
    "Cookware bundle",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU81cR93QQLzmAUiy9D5MoRga37SdFbHPpqTjI"],
  ),
  item(
    "item-13",
    "Protein",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOU5zrzzHYVuA2Xqm7HLOCZ5bhQJoYslSK0rR1N"],
  ),
  item(
    "item-14",
    "Brita with filter",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUIoVd3ikYcZn5luRHLbFwANJdj6pay3m48s2B"],
  ),
  item(
    "item-15",
    "Keychron Q1 Pro keyboard",
    null,
    "",
    ["https://un8fjydr5s.ufs.sh/f/WgIYCjxiYHOUFEWyVO8TsGQvdLmeHB7Ofw4Yhpr1UMEJixoN"],
  ),
];

export const sampleInquiries: Inquiry[] = [];
