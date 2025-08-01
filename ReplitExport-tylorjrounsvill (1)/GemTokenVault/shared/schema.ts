import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  createdAt: text("created_at").notNull().default("now()"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  firstName: true,
  lastName: true,
});

export const loginSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export const signupSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
});

// Gemstones table
export const gemstones = pgTable("gemstones", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  type: text("type").notNull(), // diamond, ruby, sapphire, emerald, etc.
  weight: text("weight").notNull(), // in carats
  color: text("color"),
  clarity: text("clarity"),
  cut: text("cut"),
  origin: text("origin"),
  description: text("description"),
  imageUrl: text("image_url"),
  submissionDate: text("submission_date").notNull().default("now()"),
  
  // AI Grading Results
  aiGradeOverall: text("ai_grade_overall"), // A+, A, B+, B, C+, C, D
  aiGradeColor: integer("ai_grade_color"), // 1-10 scale
  aiGradeClarity: integer("ai_grade_clarity"), // 1-10 scale
  aiGradeCut: integer("ai_grade_cut"), // 1-10 scale
  aiAuthenticityScore: integer("ai_authenticity_score"), // 1-100 percentage
  aiEstimatedValue: text("ai_estimated_value"), // USD value
  aiCertified: boolean("ai_certified").default(false),
  aiGradingDate: text("ai_grading_date"),
  
  // NFT Status
  nftMinted: boolean("nft_minted").default(false),
  nftTokenId: text("nft_token_id"),
  nftContractAddress: text("nft_contract_address"),
  nftMetadataUri: text("nft_metadata_uri"),
  nftMintDate: text("nft_mint_date"),
  nftBlockchainNetwork: text("nft_blockchain_network").default("Ethereum"),
});

// NFT Collections table
export const nftCollections = pgTable("nft_collections", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  totalSupply: integer("total_supply").default(0),
  floorPrice: text("floor_price"),
  createdAt: text("created_at").notNull(),
});

// Marketplace Listings
export const marketplaceListings = pgTable("marketplace_listings", {
  id: serial("id").primaryKey(),
  gemstoneId: integer("gemstone_id").notNull().references(() => gemstones.id),
  sellerId: integer("seller_id").notNull().references(() => users.id),
  price: text("price").notNull(),
  currency: text("currency").default("ETH"),
  listingType: text("listing_type").notNull(), // "fixed" or "auction"
  status: text("status").default("active"), // "active", "sold", "cancelled"
  createdAt: text("created_at").notNull(),
  expiresAt: text("expires_at"),
  
  // Auction specific fields
  startingPrice: text("starting_price"),
  currentBid: text("current_bid"),
  highestBidderId: integer("highest_bidder_id").references(() => users.id),
  auctionEndTime: text("auction_end_time"),
});

// Auction Bids
export const auctionBids = pgTable("auction_bids", {
  id: serial("id").primaryKey(),
  listingId: integer("listing_id").notNull().references(() => marketplaceListings.id),
  bidderId: integer("bidder_id").notNull().references(() => users.id),
  bidAmount: text("bid_amount").notNull(),
  bidTime: text("bid_time").notNull(),
  isWinning: boolean("is_winning").default(false),
});

// User Wallets
export const userWallets = pgTable("user_wallets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  walletAddress: text("wallet_address").notNull(),
  walletType: text("wallet_type").notNull(), // "metamask", "coinbase", etc.
  isDefault: boolean("is_default").default(false),
  createdAt: text("created_at").notNull(),
});

// 3D Jewelry Designs
export const jewelryDesigns = pgTable("jewelry_designs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  gemstoneId: integer("gemstone_id").references(() => gemstones.id),
  name: text("name").notNull(),
  category: text("category").notNull(), // "ring", "necklace", "earrings", etc.
  style: text("style").notNull(), // "modern", "vintage", "classic", etc.
  metal: text("metal").notNull(), // "gold", "silver", "platinum", etc.
  description: text("description"),
  previewImageUrl: text("preview_image_url"),
  modelFileUrl: text("model_file_url"), // 3D model file
  isPublic: boolean("is_public").default(false),
  createdAt: text("created_at").notNull(),
});

// Gaming/Achievement System
export const userAchievements = pgTable("user_achievements", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  achievementType: text("achievement_type").notNull(),
  achievementName: text("achievement_name").notNull(),
  description: text("description"),
  badgeImageUrl: text("badge_image_url"),
  unlockedAt: text("unlocked_at").notNull(),
  points: integer("points").default(0),
});

// Educational Content
export const educationalContent = pgTable("educational_content", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // "gemology", "blockchain", "investing", etc.
  contentType: text("content_type").notNull(), // "article", "video", "course", etc.
  difficulty: text("difficulty").notNull(), // "beginner", "intermediate", "advanced"
  description: text("description"),
  content: text("content"), // HTML content for articles
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
  duration: integer("duration"), // in minutes
  publishedAt: text("published_at").notNull(),
  authorId: integer("author_id").references(() => users.id),
});

export const insertGemstoneSchema = createInsertSchema(gemstones).pick({
  name: true,
  type: true,
  weight: true,
  color: true,
  clarity: true,
  cut: true,
  origin: true,
  description: true,
  imageUrl: true,
});

export const gemstoneSubmissionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  weight: z.string().min(1, "Weight is required"),
  color: z.string().optional(),
  clarity: z.string().optional(),
  cut: z.string().optional(),
  origin: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url("Please provide a valid image URL").optional(),
});

// Additional schemas for new features
export const nftMintSchema = z.object({
  gemstoneId: z.number(),
  collectionName: z.string().optional(),
  royaltyPercentage: z.number().min(0).max(20).default(5),
});

export const marketplaceListingSchema = z.object({
  gemstoneId: z.number(),
  price: z.string(),
  currency: z.string().default("ETH"),
  listingType: z.enum(["fixed", "auction"]),
  duration: z.number().optional(), // hours
  startingPrice: z.string().optional(), // for auctions
});

export const jewelryDesignSchema = z.object({
  name: z.string().min(1),
  gemstoneId: z.number().optional(),
  category: z.enum(["ring", "necklace", "earrings", "bracelet", "pendant"]),
  style: z.enum(["modern", "vintage", "classic", "contemporary", "art_deco"]),
  metal: z.enum(["gold", "silver", "platinum", "white_gold", "rose_gold"]),
  description: z.string().optional(),
  isPublic: z.boolean().default(false),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertGemstone = z.infer<typeof insertGemstoneSchema>;
export type Gemstone = typeof gemstones.$inferSelect;
export type MarketplaceListing = typeof marketplaceListings.$inferSelect;
export type JewelryDesign = typeof jewelryDesigns.$inferSelect;
export type UserAchievement = typeof userAchievements.$inferSelect;
export type EducationalContent = typeof educationalContent.$inferSelect;
