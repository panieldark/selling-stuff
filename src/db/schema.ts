import { relations } from "drizzle-orm";
import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const items = pgTable("items", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  price: integer("price"),
  status: varchar("status", { length: 24 }).notNull().default("available"),
  category: varchar("category", { length: 48 }).notNull(),
  room: varchar("room", { length: 48 }).notNull(),
  condition: varchar("condition", { length: 24 }).notNull(),
  description: text("description").notNull(),
  pickupLocation: varchar("pickup_location", { length: 255 }).notNull(),
  bundleLabel: varchar("bundle_label", { length: 120 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const itemImages = pgTable("item_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => items.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  alt: varchar("alt", { length: 160 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const inquiries = pgTable("inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => items.id, { onDelete: "cascade" }),
  buyerName: varchar("buyer_name", { length: 120 }).notNull(),
  contactType: varchar("contact_type", { length: 24 }).notNull(),
  contactValue: varchar("contact_value", { length: 255 }).notNull(),
  note: text("note").notNull(),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  accessToken: varchar("access_token", { length: 64 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const itemRelations = relations(items, ({ many }) => ({
  images: many(itemImages),
  inquiries: many(inquiries),
}));

export const imageRelations = relations(itemImages, ({ one }) => ({
  item: one(items, {
    fields: [itemImages.itemId],
    references: [items.id],
  }),
}));

export const inquiryRelations = relations(inquiries, ({ one }) => ({
  item: one(items, {
    fields: [inquiries.itemId],
    references: [items.id],
  }),
}));
