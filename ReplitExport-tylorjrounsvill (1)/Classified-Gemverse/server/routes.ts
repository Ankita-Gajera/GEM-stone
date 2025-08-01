/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, insertGemstoneSchema, 
  insertTransactionSchema, insertStakingPositionSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const user = await storage.createUser(data);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const user = await storage.getUser(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  app.post("/api/wallet/connect", async (req, res) => {
    try {
      const { walletAddress } = req.body;
      if (!walletAddress) {
        return res.status(400).json({ message: "Wallet address is required" });
      }

      let user = await storage.getUserByWalletAddress(walletAddress);
      
      // If user doesn't exist, create a new one
      if (!user) {
        user = await storage.createUser({
          username: `user_${walletAddress.substring(0, 8)}`,
          password: "wallet_auth", // Password isn't used for wallet authentication
          walletAddress
        });
      }
      
      res.json({
        id: user.id,
        username: user.username,
        walletAddress: user.walletAddress,
        balance: user.balance,
        stakedBalance: user.stakedBalance
      });
    } catch (error) {
      res.status(500).json({ message: "Error connecting wallet" });
    }
  });

  // Gemstone routes
  app.get("/api/gemstones", async (req, res) => {
    const type = req.query.type as string | undefined;
    const ownerId = req.query.ownerId ? parseInt(req.query.ownerId as string) : undefined;
    const listedOnly = req.query.listed === "true";
    
    let gemstones;
    
    if (type) {
      gemstones = await storage.getGemstonesByType(type);
    } else if (ownerId) {
      gemstones = await storage.getGemstonesByOwner(ownerId);
    } else if (listedOnly) {
      gemstones = await storage.getListedGemstones();
    } else {
      gemstones = await storage.getAllGemstones();
    }
    
    res.json(gemstones);
  });

  app.get("/api/gemstones/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const gemstone = await storage.getGemstone(id);
    
    if (!gemstone) {
      return res.status(404).json({ message: "Gemstone not found" });
    }
    
    res.json(gemstone);
  });

  app.post("/api/gemstones", async (req, res) => {
    try {
      const data = insertGemstoneSchema.parse(req.body);
      const gemstone = await storage.createGemstone(data);
      res.status(201).json(gemstone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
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
    } catch (error) {
      res.status(500).json({ message: "Error updating gemstone" });
    }
  });

  // Transaction routes
  app.post("/api/transactions", async (req, res) => {
    try {
      const data = insertTransactionSchema.parse(req.body);
      
      // Get the gemstone and make sure it exists and is listed
      const gemstone = await storage.getGemstone(data.gemstoneId);
      if (!gemstone) {
        return res.status(404).json({ message: "Gemstone not found" });
      }
      if (!gemstone.listed) {
        return res.status(400).json({ message: "Gemstone is not listed for sale" });
      }
      
      // Get buyer and seller
      const buyer = await storage.getUser(data.buyerId);
      const seller = await storage.getUser(data.sellerId);
      if (!buyer || !seller) {
        return res.status(404).json({ message: "Buyer or seller not found" });
      }
      
      // Check if buyer has enough balance
      if (parseFloat(buyer.balance as unknown as string) < parseFloat(data.price as unknown as string)) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      
      // Update balances
      const price = parseFloat(data.price as unknown as string);
      await storage.updateUserBalance(buyer.id, -price);
      await storage.updateUserBalance(seller.id, price);
      
      // Update gemstone ownership and listing status
      await storage.updateGemstone(gemstone.id, {
        ownerId: buyer.id,
        listed: false
      });
      
      // Create transaction record
      const transaction = await storage.createTransaction(data);
      
      res.status(201).json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Error creating transaction" });
    }
  });

  app.get("/api/transactions", async (req, res) => {
    const gemstoneId = req.query.gemstoneId ? parseInt(req.query.gemstoneId as string) : undefined;
    const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
    
    let transactions;
    
    if (gemstoneId) {
      transactions = await storage.getTransactionsByGemstone(gemstoneId);
    } else if (userId) {
      transactions = await storage.getTransactionsByUser(userId);
    } else {
      transactions = await storage.getAllTransactions();
    }
    
    res.json(transactions);
  });

  // Staking routes
  app.post("/api/staking", async (req, res) => {
    try {
      const data = insertStakingPositionSchema.parse(req.body);
      
      // Get user
      const user = await storage.getUser(data.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Check if user has enough balance
      if (parseFloat(user.balance as unknown as string) < parseFloat(data.amount as unknown as string)) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      
      // Move funds from balance to staked balance
      const amount = parseFloat(data.amount as unknown as string);
      await storage.updateUserBalance(user.id, -amount);
      await storage.updateUserStakedBalance(user.id, amount);
      
      // Create staking position
      const position = await storage.createStakingPosition(data);
      
      res.status(201).json(position);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Error creating staking position" });
    }
  });

  app.get("/api/staking", async (req, res) => {
    const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
    
    let positions;
    
    if (userId) {
      positions = await storage.getStakingPositionsByUser(userId);
    } else {
      positions = await storage.getActiveStakingPositions();
    }
    
    res.json(positions);
  });

  app.post("/api/staking/:id/claim", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Valid amount required" });
      }
      
      // Get staking position
      const position = await storage.getStakingPositionsByUser(id);
      if (!position) {
        return res.status(404).json({ message: "Staking position not found" });
      }
      
      // Update staking position claimed rewards
      const updatedPosition = await storage.claimStakingRewards(id, amount);
      
      // Update user balance
      await storage.updateUserBalance(id, amount);
      
      res.json(updatedPosition);
    } catch (error) {
      res.status(500).json({ message: "Error claiming rewards" });
    }
  });

  app.post("/api/staking/:id/unstake", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      // Get staking position
      const positions = await storage.getStakingPositionsByUser(id);
      if (!positions || positions.length === 0) {
        return res.status(404).json({ message: "No staking positions found" });
      }
      
      // Get active position
      const position = positions.find(p => p.active);
      if (!position) {
        return res.status(400).json({ message: "No active staking position" });
      }
      
      // Calculate early withdrawal fee if applicable
      const now = new Date();
      const isEarly = now < position.endDate;
      let amount = parseFloat(position.amount as unknown as string);
      
      if (isEarly) {
        // 5% early withdrawal fee
        amount = amount * 0.95;
      }
      
      // Update user balance
      await storage.updateUserBalance(position.userId, amount);
      await storage.updateUserStakedBalance(position.userId, -parseFloat(position.amount as unknown as string));
      
      // Update staking position
      const updatedPosition = await storage.updateStakingPosition(position.id, {
        active: false
      });
      
      res.json({ 
        unstaked: amount,
        earlyWithdrawal: isEarly,
        position: updatedPosition
      });
    } catch (error) {
      res.status(500).json({ message: "Error unstaking position" });
    }
  });

  // Price history routes
  app.get("/api/price-history", async (req, res) => {
    const gemstoneType = req.query.type as string;
    const days = req.query.days ? parseInt(req.query.days as string) : undefined;
    
    if (!gemstoneType) {
      return res.status(400).json({ message: "Gemstone type is required" });
    }
    
    const history = await storage.getPriceHistoryByType(gemstoneType, days);
    
    // Format for charts
    const formattedHistory = history.map(entry => ({
      date: entry.date.toISOString().split('T')[0],
      price: parseFloat(entry.price as unknown as string)
    }));
    
    res.json(formattedHistory);
  });

  app.get("/api/price-history/latest", async (req, res) => {
    const latestPrices = await storage.getLatestPricesByType();
    res.json(latestPrices);
  });

  // Create HTTP server
  const httpServer = createServer(app);
  return httpServer;
}
