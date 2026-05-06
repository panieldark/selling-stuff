import type {
  CATEGORIES,
  CONDITIONS,
  ROOMS,
  STATUS_OPTIONS,
} from "@/lib/constants";

export type Room = (typeof ROOMS)[number];
export type Category = (typeof CATEGORIES)[number];
export type Condition = (typeof CONDITIONS)[number];
export type ItemStatus = (typeof STATUS_OPTIONS)[number];

export type ItemImage = {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
};

export type SaleItem = {
  id: string;
  slug: string;
  title: string;
  price: number | null;
  status: ItemStatus;
  category: Category;
  room: Room;
  condition: Condition;
  description: string;
  pickupLocation: string;
  bundleLabel: string | null;
  createdAt: string;
  images: ItemImage[];
};

export type InquiryStatus = "new" | "reply-soon" | "closed";

export type Inquiry = {
  id: string;
  itemId: string;
  itemSlug: string;
  buyerName: string;
  contactType: "email" | "instagram";
  contactValue: string;
  note: string;
  status: InquiryStatus;
  accessToken: string;
  createdAt: string;
  updatedAt: string;
};
