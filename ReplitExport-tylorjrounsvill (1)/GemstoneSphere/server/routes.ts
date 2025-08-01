import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertGemstoneSchema, insertTransactionSchema, insertVerificationRequestSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req: any, file: any, cb: any) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }
      
      const existingUsername = await storage.getUserByUsername(userData.username);
      if (existingUsername) {
        return res.status(400).json({ message: "Username already taken" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      // Don't return password
      const { password, ...userResponse } = user;
      res.status(201).json(userResponse);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Don't return password
      const { password: _, ...userResponse } = user;
      res.json(userResponse);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const { password, ...userResponse } = user;
      res.json(userResponse);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/users/:id/wallet", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { walletAddress } = req.body;
      
      const user = await storage.updateUserWallet(id, walletAddress);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const { password, ...userResponse } = user;
      res.json(userResponse);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Gemstone routes
  app.get("/api/gemstones", async (req, res) => {
    try {
      const { listed } = req.query;
      
      let gemstones;
      if (listed === 'true') {
        gemstones = await storage.getListedGemstones();
      } else {
        gemstones = await storage.getAllGemstones();
      }
      
      res.json(gemstones);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/gemstones/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const gemstone = await storage.getGemstone(id);
      
      if (!gemstone) {
        return res.status(404).json({ message: "Gemstone not found" });
      }
      
      res.json(gemstone);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/gemstones", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const { vault } = req.query;
      
      let gemstones;
      if (vault === 'true') {
        gemstones = await storage.getVaultGemstones(userId);
      } else {
        gemstones = await storage.getGemstonesByOwner(userId);
      }
      
      res.json(gemstones);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/gemstones", async (req, res) => {
    try {
      const gemstoneData = insertGemstoneSchema.parse(req.body);
      const gemstone = await storage.createGemstone(gemstoneData);
      res.status(201).json(gemstone);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/gemstones/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      
      const gemstone = await storage.updateGemstone(id, updates);
      if (!gemstone) {
        return res.status(404).json({ message: "Gemstone not found" });
      }
      
      res.json(gemstone);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Transaction routes
  app.get("/api/users/:userId/transactions", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const transactions = await storage.getTransactionsByUser(userId);
      res.json(transactions);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(transactionData);
      
      // Simulate blockchain transaction
      setTimeout(async () => {
        const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        await storage.updateTransactionStatus(transaction.id, "completed", mockTxHash);
        
        // Update gemstone ownership
        await storage.updateGemstone(transaction.gemstoneId, {
          ownerId: transaction.buyerId,
          isListed: false,
        });
      }, 2000);
      
      res.status(201).json(transaction);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Verification routes
  app.get("/api/users/:userId/verifications", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const verifications = await storage.getVerificationRequestsByUser(userId);
      res.json(verifications);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/verifications", upload.array('images', 5), async (req: any, res) => {
    try {
      const files = req.files as any[];
      const imageUrls = files.map(file => `/uploads/${file.filename}`);
      
      const verificationData = insertVerificationRequestSchema.parse({
        ...req.body,
        imageUrls,
        estimatedCarats: parseFloat(req.body.estimatedCarats),
      });
      
      const verification = await storage.createVerificationRequest(verificationData);
      
      // Simulate AI verification process
      setTimeout(async () => {
        const aiScore = Math.floor(Math.random() * 10) + 90; // 90-99% confidence
        const nftTokenId = `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`;
        const vaultId = `V-${Math.random().toString(36).substr(2, 4).toUpperCase()}-${verification.gemstoneType.substr(0, 2).toUpperCase()}`;
        
        // Create verified gemstone
        const gemstone = await storage.createGemstone({
          name: `Verified ${verification.gemstoneType.charAt(0).toUpperCase() + verification.gemstoneType.slice(1)}`,
          type: verification.gemstoneType,
          description: `${verification.estimatedCarats} carats • AI Verified`,
          caratWeight: verification.estimatedCarats.toString(),
          clarity: "Unknown", // Would be determined by AI
          color: "Unknown", // Would be determined by AI
          cut: "Unknown", // Would be determined by AI
          imageUrl: verification.imageUrls[0],
          ownerId: verification.userId,
          priceEth: (parseFloat(verification.estimatedCarats.toString()) * 0.5).toString(), // Mock pricing
          isListed: false,
        });
        
        // Update gemstone with verification results
        await storage.updateGemstone(gemstone.id, {
          isVerified: true,
          verificationScore: aiScore,
          nftTokenId,
          isInVault: true,
          vaultId,
        });
        
        // Update verification request
        await storage.updateVerificationRequest(verification.id, {
          status: "completed",
          aiScore,
          resultGemstoneId: gemstone.id,
        });
      }, 5000);
      
      res.status(201).json(verification);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Vault operations
  app.post("/api/gemstones/:id/redeem", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const gemstone = await storage.getGemstone(id);
      
      if (!gemstone) {
        return res.status(404).json({ message: "Gemstone not found" });
      }
      
      if (!gemstone.isInVault) {
        return res.status(400).json({ message: "Gemstone is not in vault" });
      }
      
      // Simulate redemption process
      const updatedGemstone = await storage.updateGemstone(id, {
        isInVault: false,
        vaultId: null,
        nftTokenId: null, // NFT is burned
        isListed: false,
      });
      
      res.json({ message: "Redemption initiated", gemstone: updatedGemstone });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Stats endpoint
  app.get("/api/stats", async (req, res) => {
    try {
      const allGemstones = await storage.getAllGemstones();
      const allTransactions = await storage.getAllTransactions();
      const allUsers = await storage.getAllUsers();
      
      const stats = {
        verified: allGemstones.filter(g => g.isVerified).length,
        nfts: allGemstones.filter(g => g.nftTokenId).length,
        volume: allTransactions.reduce((sum: number, t: any) => sum + parseFloat(t.priceEth), 0).toFixed(1),
        users: allUsers.length,
      };
      
      res.json(stats);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
