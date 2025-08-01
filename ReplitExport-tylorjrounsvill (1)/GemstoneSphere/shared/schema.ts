import { pgTable, text, serial, integer, boolean, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  walletAddress: text("wallet_address"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const gemstones = pgTable("gemstones", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // diamond, ruby, emerald, sapphire, etc.
  description: text("description").notNull(),
  caratWeight: numeric("carat_weight", { precision: 10, scale: 2 }).notNull(),
  clarity: text("clarity").notNull(),
  color: text("color").notNull(),
  cut: text("cut").notNull(),
  imageUrl: text("image_url").notNull(),
  ownerId: integer("owner_id").references(() => users.id).notNull(),
  priceEth: numeric("price_eth", { precision: 18, scale: 8 }).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  verificationScore: integer("verification_score"), // AI confidence score 0-100
  nftTokenId: text("nft_token_id"),
  isInVault: boolean("is_in_vault").default(false).notNull(),
  vaultId: text("vault_id"),
  isListed: boolean("is_listed").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  gemstoneId: integer("gemstone_id").references(() => gemstones.id).notNull(),
  buyerId: integer("buyer_id").references(() => users.id).notNull(),
  sellerId: integer("seller_id").references(() => users.id).notNull(),
  priceEth: numeric("price_eth", { precision: 18, scale: 8 }).notNull(),
  transactionHash: text("transaction_hash"),
  status: text("status").notNull().default("pending"), // pending, completed, failed
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const verificationRequests = pgTable("verification_requests", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  gemstoneType: text("gemstone_type").notNull(),
  estimatedCarats: numeric("estimated_carats", { precision: 10, scale: 2 }).notNull(),
  imageUrls: text("image_urls").array().notNull(),
  status: text("status").notNull().default("processing"), // processing, completed, failed
  aiScore: integer("ai_score"), // 0-100
  resultGemstoneId: integer("result_gemstone_id").references(() => gemstones.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertGemstoneSchema = createInsertSchema(gemstones).omit({
  id: true,
  createdAt: true,
  isVerified: true,
  verificationScore: true,
  nftTokenId: true,
  vaultId: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
  transactionHash: true,
});

export const insertVerificationRequestSchema = createInsertSchema(verificationRequests).omit({
  id: true,
  createdAt: true,
  status: true,
  aiScore: true,
  resultGemstoneId: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Gemstone = typeof gemstones.$inferSelect;
export type InsertGemstone = z.infer<typeof insertGemstoneSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type VerificationRequest = typeof verificationRequests.$inferSelect;
export type InsertVerificationRequest = z.infer<typeof insertVerificationRequestSchema>;
