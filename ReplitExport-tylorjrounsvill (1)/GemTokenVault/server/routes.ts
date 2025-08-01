import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, loginSchema, signupSchema, gemstoneSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // User registration endpoint
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const userData = signupSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }
      
      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }
      
      // Create user with current timestamp
      const userToCreate = {
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      const user = await storage.createUser(userToCreate);
      
      // Set session
      req.session.userId = user.id;
      req.session.username = user.username;
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // User login endpoint
  app.post("/api/auth/login", async (req, res) => {
    try {
      const loginData = loginSchema.parse(req.body);
      
      const user = await storage.getUserByUsername(loginData.username);
      if (!user || user.password !== loginData.password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Set session
      req.session.userId = user.id;
      req.session.username = user.username;
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get current user endpoint
  app.get("/api/auth/me", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Could not log out" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get user by ID endpoint
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(parseInt(req.params.id));
      if (user) {
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      } else {
        res.status(404).json({ error: "User not found" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Gemstone submission endpoint
  app.post("/api/gemstones", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const gemstoneData = gemstoneSubmissionSchema.parse(req.body);
      
      const gemstone = await storage.createGemstone({
        ...gemstoneData,
        userId: req.session.userId
      });

      res.json(gemstone);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // AI Grading simulation endpoint
  app.post("/api/gemstones/:id/grade", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const gemstoneId = parseInt(req.params.id);
      const gemstone = await storage.getGemstone(gemstoneId);
      
      if (!gemstone) {
        return res.status(404).json({ error: "Gemstone not found" });
      }

      if (gemstone.userId !== req.session.userId) {
        return res.status(403).json({ error: "Not authorized" });
      }

      // Simulate AI grading with random but realistic results
      const gradingResults = generateAIGrading(gemstone.type);
      
      const updatedGemstone = await storage.updateGemstoneGrading(gemstoneId, {
        ...gradingResults,
        aiGradingDate: new Date().toISOString()
      });

      res.json(updatedGemstone);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get user's gemstones
  app.get("/api/gemstones", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const gemstones = await storage.getGemstonesByUser(req.session.userId);
      res.json(gemstones);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get specific gemstone
  app.get("/api/gemstones/:id", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const gemstoneId = parseInt(req.params.id);
      const gemstone = await storage.getGemstone(gemstoneId);
      
      if (!gemstone) {
        return res.status(404).json({ error: "Gemstone not found" });
      }

      if (gemstone.userId !== req.session.userId) {
        return res.status(403).json({ error: "Not authorized" });
      }

      res.json(gemstone);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// AI Grading simulation function
function generateAIGrading(gemstoneType: string) {
  const baseScores = {
    diamond: { color: 8, clarity: 8, cut: 8, authenticity: 95, value: 5000 },
    ruby: { color: 7, clarity: 7, cut: 7, authenticity: 90, value: 3000 },
    sapphire: { color: 7, clarity: 7, cut: 7, authenticity: 92, value: 2500 },
    emerald: { color: 6, clarity: 6, cut: 7, authenticity: 88, value: 4000 },
    topaz: { color: 6, clarity: 8, cut: 7, authenticity: 85, value: 800 },
    amethyst: { color: 7, clarity: 8, cut: 6, authenticity: 90, value: 600 },
  };

  const base = baseScores[gemstoneType.toLowerCase() as keyof typeof baseScores] || baseScores.topaz;
  
  // Add some randomness
  const colorScore = Math.max(1, Math.min(10, base.color + (Math.random() - 0.5) * 2));
  const clarityScore = Math.max(1, Math.min(10, base.clarity + (Math.random() - 0.5) * 2));
  const cutScore = Math.max(1, Math.min(10, base.cut + (Math.random() - 0.5) * 2));
  const authenticityScore = Math.max(50, Math.min(100, base.authenticity + (Math.random() - 0.5) * 10));
  
  const averageScore = (colorScore + clarityScore + cutScore) / 3;
  let overallGrade = "C";
  
  if (averageScore >= 9) overallGrade = "A+";
  else if (averageScore >= 8.5) overallGrade = "A";
  else if (averageScore >= 8) overallGrade = "B+";
  else if (averageScore >= 7) overallGrade = "B";
  else if (averageScore >= 6) overallGrade = "C+";
  else if (averageScore >= 5) overallGrade = "C";
  else overallGrade = "D";

  const estimatedValue = Math.round(base.value * (averageScore / 7) * (0.8 + Math.random() * 0.4));

  return {
    aiGradeOverall: overallGrade,
    aiGradeColor: Math.round(colorScore),
    aiGradeClarity: Math.round(clarityScore),
    aiGradeCut: Math.round(cutScore),
    aiAuthenticityScore: Math.round(authenticityScore),
    aiEstimatedValue: `$${estimatedValue.toLocaleString()}`,
    aiCertified: authenticityScore >= 85 && averageScore >= 7,
  };
}
