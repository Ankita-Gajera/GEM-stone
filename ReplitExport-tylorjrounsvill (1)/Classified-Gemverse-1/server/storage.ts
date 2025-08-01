import { 
  users, type User, type InsertUser,
  gemstones, type Gemstone, type InsertGemstone,
  transactions, type Transaction, type InsertTransaction,
  stakingPositions, type StakingPosition, type InsertStakingPosition,
  priceHistory, type PriceHistory, type InsertPriceHistory
} from "@shared/schema";

// Interface for storage operations
/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: number, amount: number): Promise<User | undefined>;
  updateUserStakedBalance(id: number, amount: number): Promise<User | undefined>;

  // Gemstone operations
  getGemstone(id: number): Promise<Gemstone | undefined>;
  getAllGemstones(): Promise<Gemstone[]>;
  getGemstonesByType(type: string): Promise<Gemstone[]>;
  getGemstonesByOwner(ownerId: number): Promise<Gemstone[]>;
  getListedGemstones(): Promise<Gemstone[]>;
  createGemstone(gemstone: InsertGemstone): Promise<Gemstone>;
  updateGemstone(id: number, updates: Partial<InsertGemstone>): Promise<Gemstone | undefined>;
  deleteGemstone(id: number): Promise<boolean>;

  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByGemstone(gemstoneId: number): Promise<Transaction[]>;
  getTransactionsByUser(userId: number): Promise<Transaction[]>;
  getAllTransactions(): Promise<Transaction[]>;

  // Staking operations
  createStakingPosition(position: InsertStakingPosition): Promise<StakingPosition>;
  getStakingPositionsByUser(userId: number): Promise<StakingPosition[]>;
  getActiveStakingPositions(): Promise<StakingPosition[]>;
  updateStakingPosition(id: number, updates: Partial<InsertStakingPosition>): Promise<StakingPosition | undefined>;
  claimStakingRewards(id: number, amount: number): Promise<StakingPosition | undefined>;

  // Price history operations
  addPriceHistory(entry: InsertPriceHistory): Promise<PriceHistory>;
  getPriceHistoryByType(gemstoneType: string, days?: number): Promise<PriceHistory[]>;
  getLatestPricesByType(): Promise<Record<string, number>>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private gemstones: Map<number, Gemstone>;
  private transactions: Map<number, Transaction>;
  private stakingPositions: Map<number, StakingPosition>;
  private priceHistories: Map<number, PriceHistory>;
  private currentIds: {
    user: number;
    gemstone: number;
    transaction: number;
    stakingPosition: number;
    priceHistory: number;
  };

  constructor() {
    this.users = new Map();
    this.gemstones = new Map();
    this.transactions = new Map();
    this.stakingPositions = new Map();
    this.priceHistories = new Map();
    this.currentIds = {
      user: 1,
      gemstone: 1,
      transaction: 1,
      stakingPosition: 1,
      priceHistory: 1,
    };

    // Seed with some price history data
    this.seedPriceHistory();
  }

  // Seed price history with some initial data
  private seedPriceHistory() {
    const gemTypes = ["Diamond", "Ruby", "Sapphire", "Emerald", "Amethyst"];
    const basePrices = {
      "Diamond": 1500,
      "Ruby": 800,
      "Sapphire": 1000,
      "Emerald": 1200,
      "Amethyst": 300
    };
    
    // Create 30 days of price history for each gem type
    const now = new Date();
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(now.getDate() - i);
      
      for (const type of gemTypes) {
        const basePrice = basePrices[type as keyof typeof basePrices];
        const volatility = Math.random() * 0.06 - 0.03; // -3% to +3% daily change
        const price = basePrice * (1 + volatility * i);
        
        this.addPriceHistory({
          gemstoneType: type,
          price: price.toFixed(2) as unknown as number,
          date: date
        });
      }
    }
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.walletAddress === walletAddress
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentIds.user++;
    const now = new Date();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: now,
      balance: "0",
      stakedBalance: "0" 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserBalance(id: number, amount: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const newBalance = parseFloat(user.balance as unknown as string) + amount;
    const updatedUser = { ...user, balance: newBalance.toString() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserStakedBalance(id: number, amount: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const newStakedBalance = parseFloat(user.stakedBalance as unknown as string) + amount;
    const updatedUser = { ...user, stakedBalance: newStakedBalance.toString() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Gemstone operations
  async getGemstone(id: number): Promise<Gemstone | undefined> {
    return this.gemstones.get(id);
  }

  async getAllGemstones(): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values());
  }

  async getGemstonesByType(type: string): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(
      (gemstone) => gemstone.type === type
    );
  }

  async getGemstonesByOwner(ownerId: number): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(
      (gemstone) => gemstone.ownerId === ownerId
    );
  }

  async getListedGemstones(): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(
      (gemstone) => gemstone.listed === true
    );
  }

  async createGemstone(insertGemstone: InsertGemstone): Promise<Gemstone> {
    const id = this.currentIds.gemstone++;
    const now = new Date();
    const gemstone: Gemstone = { ...insertGemstone, id, createdAt: now };
    this.gemstones.set(id, gemstone);
    return gemstone;
  }

  async updateGemstone(id: number, updates: Partial<InsertGemstone>): Promise<Gemstone | undefined> {
    const gemstone = this.gemstones.get(id);
    if (!gemstone) return undefined;
    
    const updatedGemstone = { ...gemstone, ...updates };
    this.gemstones.set(id, updatedGemstone);
    return updatedGemstone;
  }

  async deleteGemstone(id: number): Promise<boolean> {
    return this.gemstones.delete(id);
  }

  // Transaction operations
  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = this.currentIds.transaction++;
    const now = new Date();
    const transaction: Transaction = { ...insertTransaction, id, transactionDate: now };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransactionsByGemstone(gemstoneId: number): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      (transaction) => transaction.gemstoneId === gemstoneId
    );
  }

  async getTransactionsByUser(userId: number): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      (transaction) => transaction.buyerId === userId || transaction.sellerId === userId
    );
  }

  async getAllTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values());
  }

  // Staking operations
  async createStakingPosition(insertPosition: InsertStakingPosition): Promise<StakingPosition> {
    const id = this.currentIds.stakingPosition++;
    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(now.getDate() + insertPosition.duration);
    
    const position: StakingPosition = { 
      ...insertPosition, 
      id, 
      startDate: now, 
      endDate,
      claimedRewards: "0",
      active: true 
    };
    this.stakingPositions.set(id, position);
    return position;
  }

  async getStakingPositionsByUser(userId: number): Promise<StakingPosition[]> {
    return Array.from(this.stakingPositions.values()).filter(
      (position) => position.userId === userId
    );
  }

  async getActiveStakingPositions(): Promise<StakingPosition[]> {
    return Array.from(this.stakingPositions.values()).filter(
      (position) => position.active === true
    );
  }

  async updateStakingPosition(id: number, updates: Partial<InsertStakingPosition>): Promise<StakingPosition | undefined> {
    const position = this.stakingPositions.get(id);
    if (!position) return undefined;
    
    const updatedPosition = { ...position, ...updates };
    this.stakingPositions.set(id, updatedPosition);
    return updatedPosition;
  }

  async claimStakingRewards(id: number, amount: number): Promise<StakingPosition | undefined> {
    const position = this.stakingPositions.get(id);
    if (!position) return undefined;
    
    const currentClaimed = parseFloat(position.claimedRewards as unknown as string);
    const updatedPosition = { 
      ...position, 
      claimedRewards: (currentClaimed + amount).toString()
    };
    this.stakingPositions.set(id, updatedPosition);
    return updatedPosition;
  }

  // Price history operations
  async addPriceHistory(insertEntry: InsertPriceHistory): Promise<PriceHistory> {
    const id = this.currentIds.priceHistory++;
    const date = insertEntry.date || new Date();
    const entry: PriceHistory = { ...insertEntry, id, date };
    this.priceHistories.set(id, entry);
    return entry;
  }

  async getPriceHistoryByType(gemstoneType: string, days?: number): Promise<PriceHistory[]> {
    let history = Array.from(this.priceHistories.values()).filter(
      (entry) => entry.gemstoneType === gemstoneType
    );
    
    // Sort by date in ascending order
    history = history.sort((a, b) => a.date.getTime() - b.date.getTime());
    
    // If days is specified, limit to the most recent 'days' entries
    if (days !== undefined && days > 0) {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      history = history.filter(entry => entry.date >= cutoff);
    }
    
    return history;
  }

  async getLatestPricesByType(): Promise<Record<string, number>> {
    const result: Record<string, number> = {};
    const types = new Set(Array.from(this.priceHistories.values()).map(entry => entry.gemstoneType));
    
    for (const type of types) {
      const history = await this.getPriceHistoryByType(type);
      if (history.length > 0) {
        // Get the most recent price
        const latestEntry = history[history.length - 1];
        result[type] = parseFloat(latestEntry.price as unknown as string);
      }
    }
    
    return result;
  }
}

// Export an instance of the storage
export const storage = new MemStorage();
