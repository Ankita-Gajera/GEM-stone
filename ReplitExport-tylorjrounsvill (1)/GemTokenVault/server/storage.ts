import { users, gemstones, type User, type InsertUser, type Gemstone, type InsertGemstone } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Gemstone operations
  createGemstone(gemstone: InsertGemstone & { userId: number }): Promise<Gemstone>;
  getGemstone(id: number): Promise<Gemstone | undefined>;
  getGemstonesByUser(userId: number): Promise<Gemstone[]>;
  updateGemstoneGrading(id: number, grading: {
    aiGradeOverall: string;
    aiGradeColor: number;
    aiGradeClarity: number;
    aiGradeCut: number;
    aiAuthenticityScore: number;
    aiEstimatedValue: string;
    aiCertified: boolean;
    aiGradingDate: string;
  }): Promise<Gemstone>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const { db } = await import("./db");
    const { users } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const { db } = await import("./db");
    const { users } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const { db } = await import("./db");
    const { users } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const { db } = await import("./db");
    const { users } = await import("@shared/schema");
    
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Gemstone operations
  async createGemstone(gemstoneData: InsertGemstone & { userId: number }): Promise<Gemstone> {
    const { db } = await import("./db");
    const { gemstones } = await import("@shared/schema");
    
    const gemstoneToCreate = {
      ...gemstoneData,
      submissionDate: new Date().toISOString()
    };
    
    const [gemstone] = await db
      .insert(gemstones)
      .values(gemstoneToCreate)
      .returning();
    return gemstone;
  }

  async getGemstone(id: number): Promise<Gemstone | undefined> {
    const { db } = await import("./db");
    const { gemstones } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    const [gemstone] = await db.select().from(gemstones).where(eq(gemstones.id, id));
    return gemstone || undefined;
  }

  async getGemstonesByUser(userId: number): Promise<Gemstone[]> {
    const { db } = await import("./db");
    const { gemstones } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    return await db.select().from(gemstones).where(eq(gemstones.userId, userId));
  }

  async updateGemstoneGrading(id: number, grading: {
    aiGradeOverall: string;
    aiGradeColor: number;
    aiGradeClarity: number;
    aiGradeCut: number;
    aiAuthenticityScore: number;
    aiEstimatedValue: string;
    aiCertified: boolean;
    aiGradingDate: string;
  }): Promise<Gemstone> {
    const { db } = await import("./db");
    const { gemstones } = await import("@shared/schema");
    const { eq } = await import("drizzle-orm");
    
    const [updatedGemstone] = await db
      .update(gemstones)
      .set(grading)
      .where(eq(gemstones.id, id))
      .returning();
    
    return updatedGemstone;
  }
}

export const storage = new DatabaseStorage();
