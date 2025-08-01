/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import { pgTable, text, serial, integer, numeric, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  walletAddress: text("wallet_address"),
  balance: numeric("balance", { precision: 10, scale: 2 }).default("0").notNull(),
  stakedBalance: numeric("staked_balance", { precision: 10, scale: 2 }).default("0").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Gemstone schema
export const gemstones = pgTable("gemstones", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(),
  caratWeight: numeric("carat_weight", { precision: 5, scale: 2 }).notNull(),
  gradeColor: text("grade_color").notNull(),
  clarity: text("clarity").notNull(),
  certification: text("certification").notNull(),
  certificationId: text("certification_id").notNull(),
  imageUrl: text("image_url").notNull(),
  modelUrl: text("model_url"),
  ownerId: integer("owner_id").references(() => users.id),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  listed: boolean("listed").default(false).notNull(),
  tokenId: text("token_id"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Transaction schema
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  gemstoneId: integer("gemstone_id").references(() => gemstones.id).notNull(),
  sellerId: integer("seller_id").references(() => users.id).notNull(),
  buyerId: integer("buyer_id").references(() => users.id).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  transactionDate: timestamp("transaction_date").defaultNow().notNull(),
});

// Staking schema
export const stakingPositions = pgTable("staking_positions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  duration: integer("duration").notNull(), // Duration in days
  startDate: timestamp("start_date").defaultNow().notNull(),
  endDate: timestamp("end_date").notNull(),
  apy: numeric("apy", { precision: 5, scale: 2 }).notNull(),
  active: boolean("active").default(true).notNull(),
  claimedRewards: numeric("claimed_rewards", { precision: 10, scale: 2 }).default("0").notNull(),
});

// Price history schema for price tracking
export const priceHistory = pgTable("price_history", {
  id: serial("id").primaryKey(),
  gemstoneType: text("gemstone_type").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  date: timestamp("date").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  balance: true,
  stakedBalance: true,
});

export const insertGemstoneSchema = createInsertSchema(gemstones).omit({
  id: true,
  createdAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  transactionDate: true,
});

export const insertStakingPositionSchema = createInsertSchema(stakingPositions).omit({
  id: true,
  startDate: true,
  claimedRewards: true,
  active: true,
});

export const insertPriceHistorySchema = createInsertSchema(priceHistory).omit({
  id: true,
  date: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertGemstone = z.infer<typeof insertGemstoneSchema>;
export type Gemstone = typeof gemstones.$inferSelect;

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

export type InsertStakingPosition = z.infer<typeof insertStakingPositionSchema>;
export type StakingPosition = typeof stakingPositions.$inferSelect;

export type InsertPriceHistory = z.infer<typeof insertPriceHistorySchema>;
export type PriceHistory = typeof priceHistory.$inferSelect;
