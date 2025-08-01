import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest, getQueryFn } from "@/lib/queryClient";
import { AuthUser } from "@shared/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { 
  Gem, 
  User, 
  Mail, 
  Calendar, 
  Settings, 
  LogOut, 
  Plus, 
  Wallet,
  TrendingUp,
  Award,
  Star,
  Bell,
  Search,
  Filter,
  MoreVertical,
  Sparkles,
  Crown,
  Zap,
  BarChart3,
  Trophy,
  Users
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  const { data: user, isLoading: userLoading } = useQuery<AuthUser>({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Redirect to auth if not logged in
  if (!userLoading && !user) {
    navigate("/auth");
    return null;
  }

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Logout failed");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.setQueryData(["/api/auth/me"], null);
      toast({
        title: "Logged out successfully",
        description: "See you next time!",
      });
      navigate("/auth");
    },
    onError: (error: any) => {
      toast({
        title: "Logout failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  // Mock data for demonstration
  const stats = [
    { label: "Total NFTs", value: "0", icon: Gem, color: "text-emerald-400" },
    { label: "Portfolio Value", value: "$0.00", icon: Wallet, color: "text-yellow-400" },
    { label: "Reputation Score", value: "100", icon: Star, color: "text-blue-400" },
    { label: "Active Loans", value: "0", icon: TrendingUp, color: "text-purple-400" },
  ];

  const quickActions = [
    { label: "Submit Gemstone", icon: Plus, color: "bg-emerald-600 hover:bg-emerald-700", route: "/submit-gemstone" },
    { label: "Browse Marketplace", icon: Search, color: "bg-blue-600 hover:bg-blue-700", route: "/marketplace" },
    { label: "Design Jewelry", icon: Sparkles, color: "bg-purple-600 hover:bg-purple-700", route: "/jewelry-designer" },
    { label: "Academy", icon: Award, color: "bg-yellow-600 hover:bg-yellow-700", route: "/academy" },
    { label: "Mint NFT", icon: Zap, color: "bg-indigo-600 hover:bg-indigo-700", route: "/nft-minting" },
    { label: "View Portfolio", icon: TrendingUp, color: "bg-orange-600 hover:bg-orange-700", route: "/portfolio" },
    { label: "Achievements", icon: Award, color: "bg-pink-600 hover:bg-pink-700", route: "/achievements" },
    { label: "Social Hub", icon: User, color: "bg-cyan-600 hover:bg-cyan-700", route: "/social" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-emerald-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-yellow-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-blue-400" size="md" delay={2} />

      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Gem className="text-yellow-400 w-8 h-8 mr-3" />
              <span className="text-xl font-bold">Classified Rare GemVerse</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Settings className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Welcome Section */}
          <motion.div variants={itemVariants} className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16 border-2 border-yellow-400">
                <AvatarFallback className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-slate-900 text-xl font-bold">
                  {user?.firstName?.[0] || user?.username?.[0]?.toUpperCase()}{user?.lastName?.[0] || user?.username?.[1]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">
                  Welcome back, {user?.firstName || user?.username}!
                </h1>
                <p className="text-slate-400">
                  Ready to explore the world of luxury gemstones?
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-yellow-400/20 text-yellow-400 border-yellow-400/50">
              <Crown className="w-4 h-4 mr-1" />
              Premium Member
            </Badge>
          </motion.div>

          {/* User Info Card */}
          <motion.div variants={itemVariants}>
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-400">Email</p>
                      <p className="text-white">{user?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-400">Username</p>
                      <p className="text-white">{user?.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-400">Member Since</p>
                      <p className="text-white">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-400">Status</p>
                      <p className="text-emerald-400 font-semibold">Active</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="glass-effect border-white/20 bg-black/20 hover:bg-white/10 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-slate-400">{stat.label}</p>
                          <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                        <stat.icon className={`w-8 h-8 ${stat.color}`} />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
                <CardDescription className="text-slate-400">
                  Get started with these popular features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.label}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button
                        className={`w-full h-24 ${action.color} text-white font-semibold flex flex-col items-center justify-center space-y-2`}
                        variant="default"
                        onClick={() => action.route !== "#" ? navigate(action.route) : null}
                      >
                        <action.icon className="w-6 h-6" />
                        <span className="text-sm">{action.label}</span>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants}>
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
                <CardDescription className="text-slate-400">
                  Your latest interactions on the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Gem className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">No recent activity yet</p>
                  <p className="text-sm text-slate-500 mt-2">
                    Start by submitting your first gemstone for authentication!
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}