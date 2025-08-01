import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft,
  Trophy,
  Star,
  Crown,
  Gem,
  Target,
  Zap,
  Award,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Calendar,
  Gift,
  Lock,
  CheckCircle,
  Clock,
  Flame,
  Heart,
  Medal
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

interface Achievement {
  id: number;
  name: string;
  description: string;
  category: "collector" | "trader" | "designer" | "scholar" | "social";
  difficulty: "bronze" | "silver" | "gold" | "platinum" | "diamond";
  points: number;
  icon: any;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedDate?: string;
  rarity: number; // percentage of users who have this
}

interface DailyChallenge {
  id: number;
  title: string;
  description: string;
  progress: number;
  maxProgress: number;
  reward: number;
  expiresIn: string;
  completed: boolean;
}

interface UserStats {
  level: number;
  experience: number;
  experienceToNext: number;
  totalPoints: number;
  rank: string;
  streak: number;
  completionRate: number;
}

export default function Achievements() {
  const [activeTab, setActiveTab] = useState("achievements");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Mock user stats
  const userStats: UserStats = {
    level: 12,
    experience: 2850,
    experienceToNext: 3500,
    totalPoints: 4750,
    rank: "Gem Collector",
    streak: 7,
    completionRate: 68
  };

  // Mock achievements data
  const achievements: Achievement[] = [
    {
      id: 1,
      name: "First Steps",
      description: "Submit your first gemstone for authentication",
      category: "collector",
      difficulty: "bronze",
      points: 50,
      icon: Gem,
      progress: 1,
      maxProgress: 1,
      unlocked: true,
      unlockedDate: "2024-01-15",
      rarity: 95
    },
    {
      id: 2,
      name: "Certified Collector",
      description: "Get 5 gemstones authenticated with A grade or higher",
      category: "collector",
      difficulty: "silver",
      points: 150,
      icon: Award,
      progress: 3,
      maxProgress: 5,
      unlocked: false,
      rarity: 45
    },
    {
      id: 3,
      name: "NFT Pioneer",
      description: "Mint your first gemstone NFT",
      category: "trader",
      difficulty: "bronze",
      points: 100,
      icon: Zap,
      progress: 1,
      maxProgress: 1,
      unlocked: true,
      unlockedDate: "2024-01-18",
      rarity: 78
    },
    {
      id: 4,
      name: "Market Maker",
      description: "Successfully sell 10 NFTs on the marketplace",
      category: "trader",
      difficulty: "gold",
      points: 500,
      icon: TrendingUp,
      progress: 2,
      maxProgress: 10,
      unlocked: false,
      rarity: 12
    },
    {
      id: 5,
      name: "Design Virtuoso",
      description: "Create and save 20 jewelry designs",
      category: "designer",
      difficulty: "silver",
      points: 250,
      icon: Sparkles,
      progress: 6,
      maxProgress: 20,
      unlocked: false,
      rarity: 28
    },
    {
      id: 6,
      name: "Knowledge Seeker",
      description: "Complete 15 educational modules in the Academy",
      category: "scholar",
      difficulty: "silver",
      points: 200,
      icon: Trophy,
      progress: 0,
      maxProgress: 15,
      unlocked: false,
      rarity: 34
    },
    {
      id: 7,
      name: "Community Builder",
      description: "Help 5 new users get their first authentication",
      category: "social",
      difficulty: "gold",
      points: 400,
      icon: Users,
      progress: 1,
      maxProgress: 5,
      unlocked: false,
      rarity: 8
    },
    {
      id: 8,
      name: "Diamond Hands",
      description: "Hold a rare gemstone NFT for 365 days",
      category: "collector",
      difficulty: "platinum",
      points: 1000,
      icon: Crown,
      progress: 45,
      maxProgress: 365,
      unlocked: false,
      rarity: 3
    },
    {
      id: 9,
      name: "Streak Master",
      description: "Maintain a 30-day login streak",
      category: "social",
      difficulty: "gold",
      points: 300,
      icon: Flame,
      progress: 7,
      maxProgress: 30,
      unlocked: false,
      rarity: 15
    },
    {
      id: 10,
      name: "Legendary Collector",
      description: "Own gemstones from all major categories",
      category: "collector",
      difficulty: "diamond",
      points: 2000,
      icon: Medal,
      progress: 4,
      maxProgress: 8,
      unlocked: false,
      rarity: 1
    }
  ];

  // Mock daily challenges
  const dailyChallenges: DailyChallenge[] = [
    {
      id: 1,
      title: "Gemstone Appraiser",
      description: "Submit a gemstone for AI authentication",
      progress: 0,
      maxProgress: 1,
      reward: 50,
      expiresIn: "18h 32m",
      completed: false
    },
    {
      id: 2,
      title: "Market Explorer",
      description: "Browse and like 10 marketplace listings",
      progress: 3,
      maxProgress: 10,
      reward: 25,
      expiresIn: "18h 32m",
      completed: false
    },
    {
      id: 3,
      title: "Design Inspiration",
      description: "Create a new jewelry design",
      progress: 1,
      maxProgress: 1,
      reward: 75,
      expiresIn: "18h 32m",
      completed: true
    }
  ];

  const filteredAchievements = achievements.filter(achievement => 
    selectedCategory === "all" || achievement.category === selectedCategory
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "bronze": return "bg-amber-600";
      case "silver": return "bg-slate-400";
      case "gold": return "bg-yellow-500";
      case "platinum": return "bg-purple-600";
      case "diamond": return "bg-blue-600";
      default: return "bg-slate-600";
    }
  };

  const getDifficultyTextColor = (difficulty: string) => {
    switch (difficulty) {
      case "bronze": return "text-amber-400";
      case "silver": return "text-slate-300";
      case "gold": return "text-yellow-400";
      case "platinum": return "text-purple-400";
      case "diamond": return "text-blue-400";
      default: return "text-slate-400";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "collector": return Gem;
      case "trader": return TrendingUp;
      case "designer": return Sparkles;
      case "scholar": return Trophy;
      case "social": return Users;
      default: return Star;
    }
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 text-yellow-400"
        >
          <Sparkles className="w-8 h-8" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-yellow-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-purple-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-emerald-400" size="md" delay={2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-4xl font-bold mb-4">
            Achievements & Rewards
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Track your progress, unlock achievements, and climb the leaderboards
          </p>
        </motion.div>

        {/* User Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="glass-effect border-yellow-500/30 bg-yellow-500/10">
            <CardContent className="p-6 text-center">
              <Crown className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">Level {userStats.level}</div>
              <div className="text-slate-400">{userStats.rank}</div>
              <Progress 
                value={(userStats.experience / userStats.experienceToNext) * 100} 
                className="mt-2 h-2"
              />
              <div className="text-xs text-slate-400 mt-1">
                {userStats.experience}/{userStats.experienceToNext} XP
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-purple-500/30 bg-purple-500/10">
            <CardContent className="p-6 text-center">
              <Trophy className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{userStats.totalPoints.toLocaleString()}</div>
              <div className="text-slate-400">Total Points</div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-orange-500/30 bg-orange-500/10">
            <CardContent className="p-6 text-center">
              <Flame className="w-8 h-8 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{userStats.streak}</div>
              <div className="text-slate-400">Day Streak</div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-emerald-500/30 bg-emerald-500/10">
            <CardContent className="p-6 text-center">
              <Target className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{userStats.completionRate}%</div>
              <div className="text-slate-400">Completion Rate</div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-white/20">
            <TabsTrigger value="achievements" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="challenges" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Daily Challenges
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="achievements" className="space-y-6">
            {/* Category Filter */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("all")}
                    className={selectedCategory === "all" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    All Categories
                  </Button>
                  <Button
                    variant={selectedCategory === "collector" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("collector")}
                    className={selectedCategory === "collector" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    <Gem className="w-4 h-4 mr-1" />
                    Collector
                  </Button>
                  <Button
                    variant={selectedCategory === "trader" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("trader")}
                    className={selectedCategory === "trader" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Trader
                  </Button>
                  <Button
                    variant={selectedCategory === "designer" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("designer")}
                    className={selectedCategory === "designer" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    <Sparkles className="w-4 h-4 mr-1" />
                    Designer
                  </Button>
                  <Button
                    variant={selectedCategory === "scholar" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("scholar")}
                    className={selectedCategory === "scholar" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    <Trophy className="w-4 h-4 mr-1" />
                    Scholar
                  </Button>
                  <Button
                    variant={selectedCategory === "social" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("social")}
                    className={selectedCategory === "social" ? "bg-yellow-400 text-slate-900" : "border-white/20 text-white hover:bg-white/10"}
                  >
                    <Users className="w-4 h-4 mr-1" />
                    Social
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement) => {
                const IconComponent = achievement.icon;
                const CategoryIcon = getCategoryIcon(achievement.category);
                
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className={`glass-effect border-white/20 ${
                      achievement.unlocked 
                        ? "bg-emerald-500/10 border-emerald-500/30" 
                        : "bg-black/20"
                    } hover:bg-black/30 transition-all duration-300 relative overflow-hidden`}>
                      {achievement.unlocked && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle className="w-6 h-6 text-emerald-400" />
                        </div>
                      )}
                      
                      {!achievement.unlocked && achievement.progress === 0 && (
                        <div className="absolute top-2 right-2">
                          <Lock className="w-5 h-5 text-slate-500" />
                        </div>
                      )}

                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-full ${getDifficultyColor(achievement.difficulty)}`}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className={`font-semibold ${achievement.unlocked ? "text-white" : "text-slate-300"}`}>
                                {achievement.name}
                              </h3>
                              <CategoryIcon className="w-4 h-4 text-slate-400" />
                            </div>
                            
                            <p className="text-slate-400 text-sm mb-3">
                              {achievement.description}
                            </p>

                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="secondary" className={`${getDifficultyColor(achievement.difficulty)} text-white`}>
                                {achievement.difficulty.charAt(0).toUpperCase() + achievement.difficulty.slice(1)}
                              </Badge>
                              <span className={`text-sm font-semibold ${getDifficultyTextColor(achievement.difficulty)}`}>
                                {achievement.points} pts
                              </span>
                            </div>

                            {!achievement.unlocked && (
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-slate-400">Progress</span>
                                  <span className="text-white">
                                    {achievement.progress}/{achievement.maxProgress}
                                  </span>
                                </div>
                                <Progress 
                                  value={(achievement.progress / achievement.maxProgress) * 100} 
                                  className="h-2"
                                />
                              </div>
                            )}

                            {achievement.unlocked && achievement.unlockedDate && (
                              <div className="flex items-center space-x-2 text-xs text-emerald-400">
                                <Calendar className="w-3 h-3" />
                                <span>Unlocked {achievement.unlockedDate}</span>
                              </div>
                            )}

                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                              <span className="text-xs text-slate-400">
                                {achievement.rarity}% of users have this
                              </span>
                              {achievement.rarity <= 5 && (
                                <Badge variant="secondary" className="bg-purple-600 text-white text-xs">
                                  Rare
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="w-6 h-6 mr-2 text-orange-400" />
                  Daily Challenges
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Complete daily challenges to earn bonus XP and rewards
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dailyChallenges.map((challenge) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className={`border-white/20 ${
                      challenge.completed 
                        ? "bg-emerald-500/10 border-emerald-500/30" 
                        : "bg-slate-800/50"
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className={`font-semibold ${challenge.completed ? "text-emerald-400" : "text-white"}`}>
                                {challenge.title}
                              </h4>
                              {challenge.completed && (
                                <CheckCircle className="w-4 h-4 text-emerald-400" />
                              )}
                            </div>
                            <p className="text-slate-400 text-sm mb-2">
                              {challenge.description}
                            </p>
                            
                            {!challenge.completed && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span className="text-slate-400">Progress</span>
                                  <span className="text-white">
                                    {challenge.progress}/{challenge.maxProgress}
                                  </span>
                                </div>
                                <Progress 
                                  value={(challenge.progress / challenge.maxProgress) * 100} 
                                  className="h-2"
                                />
                              </div>
                            )}
                          </div>
                          
                          <div className="text-right ml-4">
                            <div className="flex items-center space-x-1 text-yellow-400 font-semibold">
                              <Gift className="w-4 h-4" />
                              <span>{challenge.reward} XP</span>
                            </div>
                            <div className="flex items-center space-x-1 text-slate-400 text-xs mt-1">
                              <Clock className="w-3 h-3" />
                              <span>{challenge.expiresIn}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
                  Global Leaderboard
                </CardTitle>
                <CardDescription className="text-slate-400">
                  See how you rank against other collectors worldwide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: "DiamondCollector", points: 15420, level: 28, badge: "👑" },
                    { rank: 2, name: "GemMaster", points: 12890, level: 25, badge: "🥈" },
                    { rank: 3, name: "CrystalKing", points: 11240, level: 23, badge: "🥉" },
                    { rank: 4, name: "JewelExpert", points: 9870, level: 21, badge: "" },
                    { rank: 5, name: "RareStoneHunter", points: 8950, level: 19, badge: "" },
                    { rank: 42, name: user?.username || "You", points: userStats.totalPoints, level: userStats.level, badge: "", isCurrentUser: true },
                  ].map((player) => (
                    <motion.div
                      key={player.rank}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: player.rank * 0.1 }}
                    >
                      <Card className={`border-white/20 ${
                        player.isCurrentUser 
                          ? "bg-yellow-500/10 border-yellow-500/30" 
                          : "bg-slate-800/50"
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                                player.rank <= 3 ? "bg-yellow-600 text-white" : "bg-slate-600 text-white"
                              }`}>
                                {player.badge || player.rank}
                              </div>
                              <div>
                                <div className={`font-semibold ${
                                  player.isCurrentUser ? "text-yellow-400" : "text-white"
                                }`}>
                                  {player.name}
                                  {player.isCurrentUser && " (You)"}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Level {player.level}
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-white font-semibold">
                                {player.points.toLocaleString()} pts
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}