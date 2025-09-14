import { relations } from "drizzle-orm";
import {
  integer,
  pgEnum,
  pgTable,
  uuid,
  text,
  timestamp,
  json,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  password: text("password").notNull(),
});

export const citiesEnum = pgEnum("cities", [
  "Chandigarh",
  "Mohali",
  "Zirakpur",
  "Panchkula",
  "Other",
]);

export const propertyTypeEnum = pgEnum("propertyType", [
  "Apartment",
  "Villa",
  "Plot",
  "Office",
  "Retail",
]);

export const bhkEnum = pgEnum("bhk", ["1", "2", "3", "4", "Studio", ""]);

export const purposeEnum = pgEnum("purpose", ["Buy", "Rent"]);

export const timelineEnum = pgEnum("timeline", [
  "0-3m",
  "3-6m",
  ">6m",
  "Exploring",
]);

export const sourceEnum = pgEnum("source", [
  "Website",
  "Referral",
  "Walkin",
  "Call",
  "Other",
]);

export const statusEnum = pgEnum("status", [
  "New",
  "Qualified",
  "Contacted",
  "Visited",
  "Negotiation",
  "Converted",
  "Dropped",
]);

export const buyersTable = pgTable("buyers", {
  id: uuid("id").primaryKey().defaultRandom(),
  fullName: text("fullName").notNull(),
  email: text("email"),
  phone: text("phone").notNull(),
  city: citiesEnum("city").notNull(),
  propertyType: propertyTypeEnum("propertyType").notNull(),
  bhk: bhkEnum("bhk"),
  purpose: purposeEnum("purpose").notNull(),
  budgetMin: integer("budgetMin"),
  budgetMax: integer("budgetMax"),
  timeline: timelineEnum("timeline").notNull(),
  source: sourceEnum("source").notNull(),
  status: statusEnum("status").notNull(),
  notes: text("notes"),
  tags: text("tags").array(),
  ownerId: uuid("ownerId"),
  updatedAt: timestamp("updateAt").notNull().defaultNow(),
});

export const buyer_history = pgTable("buyer_history", {
  id: uuid("id").primaryKey().defaultRandom(),
  buyerId: uuid("buyerId").references(() => buyersTable.id),
  changedBy: uuid("changedBy"),
  changedAt: timestamp("changedAt").notNull().defaultNow(),
  diff: json("diff").notNull(),
});

export const usersRelations = relations(usersTable, ({ many }) => ({
  buyers: many(buyersTable),
}));

export const buyersRelations = relations(buyersTable, ({ one, many }) => ({
  owner: one(usersTable, {
    fields: [buyersTable.ownerId],
    references: [usersTable.id],
  }),
  history: many(buyer_history),
}));

export const historyRelations = relations(buyer_history, ({ one }) => ({
  buyer: one(buyersTable, {
    fields: [buyer_history.buyerId],
    references: [buyersTable.id],
  }),
  changedByUser: one(usersTable, {
    fields: [buyer_history.changedBy],
    references: [usersTable.id],
  }),
}));
