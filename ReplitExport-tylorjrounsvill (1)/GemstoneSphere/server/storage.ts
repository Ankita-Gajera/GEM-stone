import { users, gemstones, transactions, verificationRequests, type User, type InsertUser, type Gemstone, type InsertGemstone, type Transaction, type InsertTransaction, type VerificationRequest, type InsertVerificationRequest } from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserWallet(id: number, walletAddress: string): Promise<User | undefined>;

  // Gemstones
  getGemstone(id: number): Promise<Gemstone | undefined>;
  getAllGemstones(): Promise<Gemstone[]>;
  getGemstonesByOwner(ownerId: number): Promise<Gemstone[]>;
  getListedGemstones(): Promise<Gemstone[]>;
  getVaultGemstones(ownerId: number): Promise<Gemstone[]>;
  createGemstone(gemstone: InsertGemstone): Promise<Gemstone>;
  updateGemstone(id: number, updates: Partial<Gemstone>): Promise<Gemstone | undefined>;
  deleteGemstone(id: number): Promise<boolean>;

  // Transactions
  getTransaction(id: number): Promise<Transaction | undefined>;
  getTransactionsByUser(userId: number): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransactionStatus(id: number, status: string, transactionHash?: string): Promise<Transaction | undefined>;

  // Verification Requests
  getVerificationRequest(id: number): Promise<VerificationRequest | undefined>;
  getVerificationRequestsByUser(userId: number): Promise<VerificationRequest[]>;
  createVerificationRequest(request: InsertVerificationRequest): Promise<VerificationRequest>;
  updateVerificationRequest(id: number, updates: Partial<VerificationRequest>): Promise<VerificationRequest | undefined>;

  // Stats methods
  getAllTransactions(): Promise<Transaction[]>;
  getAllUsers(): Promise<User[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private gemstones: Map<number, Gemstone>;
  private transactions: Map<number, Transaction>;
  private verificationRequests: Map<number, VerificationRequest>;
  private currentUserId: number;
  private currentGemstoneId: number;
  private currentTransactionId: number;
  private currentVerificationId: number;

  constructor() {
    this.users = new Map();
    this.gemstones = new Map();
    this.transactions = new Map();
    this.verificationRequests = new Map();
    this.currentUserId = 1;
    this.currentGemstoneId = 1;
    this.currentTransactionId = 1;
    this.currentVerificationId = 1;

    // Seed with demo data
    this.seedData();
  }

  private seedData() {
    // Create demo user
    const demoUser: User = {
      id: this.currentUserId++,
      username: "demo",
      email: "demo@gemvault.com",
      password: "demo123",
      walletAddress: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Create demo gemstones
    const demoGemstones: Omit<Gemstone, 'id' | 'createdAt'>[] = [
      {
        name: "Premium Ruby",
        type: "ruby",
        description: "2.45 carats • VS1 clarity",
        caratWeight: "2.45",
        clarity: "VS1",
        color: "Pigeon Blood Red",
        cut: "Oval",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        ownerId: demoUser.id,
        priceEth: "0.75",
        isVerified: true,
        verificationScore: 98,
        nftTokenId: "0x7a4f...9c2d",
        isInVault: true,
        vaultId: "V-8847-RB",
        isListed: true,
      },
      {
        name: "Classic Diamond",
        type: "diamond",
        description: "1.20 carats • IF clarity",
        caratWeight: "1.20",
        clarity: "IF",
        color: "D",
        cut: "Round Brilliant",
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        ownerId: demoUser.id,
        priceEth: "1.2",
        isVerified: true,
        verificationScore: 96,
        nftTokenId: "0x3b2c...8f1a",
        isInVault: true,
        vaultId: "V-0892-DM",
        isListed: true,
      },
      {
        name: "Colombian Emerald",
        type: "emerald",
        description: "3.15 carats • VVS2 clarity",
        caratWeight: "3.15",
        clarity: "VVS2",
        color: "Vivid Green",
        cut: "Emerald Cut",
        imageUrl: "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        ownerId: demoUser.id,
        priceEth: "0.95",
        isVerified: true,
        verificationScore: 94,
        nftTokenId: "0x9f8e...3d2c",
        isInVault: false,
        vaultId: null,
        isListed: true,
      },
      {
        name: "Ceylon Sapphire",
        type: "sapphire",
        description: "4.02 carats • VS1 clarity",
        caratWeight: "4.02",
        clarity: "VS1",
        color: "Royal Blue",
        cut: "Cushion",
        imageUrl: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        ownerId: demoUser.id,
        priceEth: "1.45",
        isVerified: true,
        verificationScore: 97,
        nftTokenId: "0x4e5f...6a7b",
        isInVault: false,
        vaultId: null,
        isListed: true,
      },
    ];

    demoGemstones.forEach(gemstone => {
      const fullGemstone: Gemstone = {
        ...gemstone,
        id: this.currentGemstoneId++,
        createdAt: new Date(),
      };
      this.gemstones.set(fullGemstone.id, fullGemstone);
    });
  }

  // Users
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      ...insertUser,
      id: this.currentUserId++,
      walletAddress: insertUser.walletAddress || null,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUserWallet(id: number, walletAddress: string): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, walletAddress };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Gemstones
  async getGemstone(id: number): Promise<Gemstone | undefined> {
    return this.gemstones.get(id);
  }

  async getAllGemstones(): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values());
  }

  async getGemstonesByOwner(ownerId: number): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(gemstone => gemstone.ownerId === ownerId);
  }

  async getListedGemstones(): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(gemstone => gemstone.isListed);
  }

  async getVaultGemstones(ownerId: number): Promise<Gemstone[]> {
    return Array.from(this.gemstones.values()).filter(
      gemstone => gemstone.ownerId === ownerId && gemstone.isInVault
    );
  }

  async createGemstone(insertGemstone: InsertGemstone): Promise<Gemstone> {
    const gemstone: Gemstone = {
      ...insertGemstone,
      id: this.currentGemstoneId++,
      isVerified: false,
      verificationScore: null,
      nftTokenId: null,
      isInVault: false,
      vaultId: null,
      isListed: insertGemstone.isListed ?? false,
      createdAt: new Date(),
    };
    this.gemstones.set(gemstone.id, gemstone);
    return gemstone;
  }

  async updateGemstone(id: number, updates: Partial<Gemstone>): Promise<Gemstone | undefined> {
    const gemstone = this.gemstones.get(id);
    if (!gemstone) return undefined;
    
    const updatedGemstone = { ...gemstone, ...updates };
    this.gemstones.set(id, updatedGemstone);
    return updatedGemstone;
  }

  async deleteGemstone(id: number): Promise<boolean> {
    return this.gemstones.delete(id);
  }

  // Transactions
  async getTransaction(id: number): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async getTransactionsByUser(userId: number): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      transaction => transaction.buyerId === userId || transaction.sellerId === userId
    );
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const transaction: Transaction = {
      ...insertTransaction,
      id: this.currentTransactionId++,
      status: "pending",
      transactionHash: null,
      createdAt: new Date(),
    };
    this.transactions.set(transaction.id, transaction);
    return transaction;
  }

  async updateTransactionStatus(id: number, status: string, transactionHash?: string): Promise<Transaction | undefined> {
    const transaction = this.transactions.get(id);
    if (!transaction) return undefined;
    
    const updatedTransaction = { 
      ...transaction, 
      status, 
      transactionHash: transactionHash || transaction.transactionHash 
    };
    this.transactions.set(id, updatedTransaction);
    return updatedTransaction;
  }

  // Verification Requests
  async getVerificationRequest(id: number): Promise<VerificationRequest | undefined> {
    return this.verificationRequests.get(id);
  }

  async getVerificationRequestsByUser(userId: number): Promise<VerificationRequest[]> {
    return Array.from(this.verificationRequests.values()).filter(
      request => request.userId === userId
    );
  }

  async createVerificationRequest(insertRequest: InsertVerificationRequest): Promise<VerificationRequest> {
    const request: VerificationRequest = {
      ...insertRequest,
      id: this.currentVerificationId++,
      status: "processing",
      aiScore: null,
      resultGemstoneId: null,
      createdAt: new Date(),
    };
    this.verificationRequests.set(request.id, request);
    return request;
  }

  async updateVerificationRequest(id: number, updates: Partial<VerificationRequest>): Promise<VerificationRequest | undefined> {
    const request = this.verificationRequests.get(id);
    if (!request) return undefined;
    
    const updatedRequest = { ...request, ...updates };
    this.verificationRequests.set(id, updatedRequest);
    return updatedRequest;
  }

  // Stats methods
  async getAllTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values());
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }
}

export const storage = new MemStorage();
