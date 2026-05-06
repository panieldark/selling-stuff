export const ROOMS = ["bedroom", "living/office", "kitchen", "closet"] as const;

export const CATEGORIES = [
  "furniture",
  "decor",
  "lighting",
  "kitchenware",
  "electronics",
  "storage",
  "clothing",
  "other",
] as const;

export const CONDITIONS = ["new", "excellent", "good", "fair"] as const;

export const STATUS_OPTIONS = ["available", "reserved", "sold"] as const;
export const DEFAULT_ROOM = "living/office" as const;
export const DEFAULT_CATEGORY = "other" as const;
export const DEFAULT_CONDITION = "good" as const;

export const PAYMENT_METHODS = ["Venmo", "Zelle", "Cash"] as const;

export const DEFAULT_PICKUP_LOCATION = "Los Angeles, CA";
export const ADMIN_COOKIE = "sale-admin";
