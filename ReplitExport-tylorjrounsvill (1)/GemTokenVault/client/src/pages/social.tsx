import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft,
  Users,
  MessageCircle,
  Heart,
  Share2,
  UserPlus,
  Crown,
  Gem,
  Star,
  Send,
  Image as ImageIcon,
  MoreHorizontal,
  TrendingUp,
  Award,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Eye,
  ThumbsUp,
  MessageSquare,
  Bell,
  Search,
  Filter
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

interface Post {
  id: number;
  user: {
    id: number;
    username: string;
    avatar?: string;
    verified: boolean;
    reputation: number;
  };
  content: string;
  images?: string[];
  gemstone?: {
    id: number;
    name: string;
    type: string;
    grade: string;
  };
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
  type: "post" | "achievement" | "listing" | "review";
}

interface User {
  id: number;
  username: string;
  displayName: string;
  avatar?: string;
  verified: boolean;
  reputation: number;
  followers: number;
  following: number;
  joinDate: string;
  location?: string;
  website?: string;
  bio?: string;
  specialties: string[];
  achievements: number;
  totalGemstones: number;
  isFollowing?: boolean;
}

interface Comment {
  id: number;
  user: {
    username: string;
    avatar?: string;
    verified: boolean;
  };
  content: string;
  timestamp: string;
  likes: number;
}

export default function Social() {
  const [activeTab, setActiveTab] = useState("feed");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newPostContent, setNewPostContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Mock social feed data
  const posts: Post[] = [
    {
      id: 1,
      user: {
        id: 2,
        username: "GemCollector",
        verified: true,
        reputation: 98
      },
      content: "Just authenticated my first 5-carat emerald! The AI grading gave it an A+ with 95% authenticity. The color is absolutely stunning - perfect Colombian green. Planning to mint this as an NFT soon. What do you think about this beauty? 💎",
      images: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"],
      gemstone: {
        id: 15,
        name: "Colombian Emerald",
        type: "Emerald",
        grade: "A+"
      },
      timestamp: "2 hours ago",
      likes: 127,
      comments: 23,
      shares: 8,
      liked: false,
      type: "post"
    },
    {
      id: 2,
      user: {
        id: 3,
        username: "DiamondDealer",
        verified: true,
        reputation: 95
      },
      content: "Achievement unlocked! 🏆 Just completed my 50th successful marketplace trade. Thanks to everyone who's been part of this incredible journey. The GemVerse community is absolutely amazing!",
      timestamp: "4 hours ago",
      likes: 89,
      comments: 15,
      shares: 12,
      liked: true,
      type: "achievement"
    },
    {
      id: 3,
      user: {
        id: 4,
        username: "RubyQueen",
        verified: false,
        reputation: 87
      },
      content: "New listing alert! 🔥 Put my rare Pigeon Blood Ruby up for auction. Starting bid is 8.5 ETH. This stone has incredible clarity and that famous 'glowing' red color. Auction ends in 3 days!",
      gemstone: {
        id: 22,
        name: "Pigeon Blood Ruby",
        type: "Ruby",
        grade: "A+"
      },
      timestamp: "6 hours ago",
      likes: 156,
      comments: 31,
      shares: 18,
      liked: false,
      type: "listing"
    },
    {
      id: 4,
      user: {
        id: 5,
        username: "CrystalMaster",
        verified: true,
        reputation: 92
      },
      content: "Just finished designing a custom engagement ring using my authenticated sapphire in the 3D jewelry designer. The level of detail is incredible! You can adjust everything from prong count to metal texture. Game-changer for custom jewelry! 💍",
      images: ["https://images.unsplash.com/photo-1615655406736-3daa026aae58?w=600"],
      timestamp: "8 hours ago",
      likes: 73,
      comments: 12,
      shares: 6,
      liked: true,
      type: "post"
    },
    {
      id: 5,
      user: {
        id: 6,
        username: "GemologyExpert",
        verified: true,
        reputation: 99
      },
      content: "Educational post: Did you know that the Hope Diamond's blue color comes from trace amounts of boron? It's one of the most famous examples of how chemical composition affects gemstone color. Always fascinating to study the science behind these natural wonders! 🔬",
      timestamp: "12 hours ago",
      likes: 245,
      comments: 47,
      shares: 38,
      liked: false,
      type: "post"
    }
  ];

  // Mock trending users
  const trendingUsers: User[] = [
    {
      id: 7,
      username: "NewCollector2024",
      displayName: "Sarah Chen",
      verified: false,
      reputation: 72,
      followers: 1234,
      following: 567,
      joinDate: "January 2024",
      location: "San Francisco, CA",
      bio: "New to gemstone collecting but passionate about learning! Currently focused on sapphires and emeralds.",
      specialties: ["Sapphires", "Emeralds"],
      achievements: 8,
      totalGemstones: 12,
      isFollowing: false
    },
    {
      id: 8,
      username: "VintageGemsDealer",
      displayName: "Marcus Thompson",
      verified: true,
      reputation: 96,
      followers: 5678,
      following: 234,
      joinDate: "March 2023",
      location: "New York, NY",
      website: "vintagegemsnyc.com",
      bio: "Specializing in vintage and antique gemstones. 30+ years in the industry. Always happy to share knowledge!",
      specialties: ["Vintage Gems", "Antique Jewelry", "Appraisals"],
      achievements: 47,
      totalGemstones: 156,
      isFollowing: true
    },
    {
      id: 9,
      username: "TechGemInvestor",
      displayName: "Alex Kim",
      verified: true,
      reputation: 88,
      followers: 3456,
      following: 789,
      joinDate: "June 2023",
      location: "Seoul, Korea",
      bio: "Blockchain enthusiast & gemstone investor. Building the future of digital asset trading.",
      specialties: ["NFTs", "Investment", "Blockchain"],
      achievements: 23,
      totalGemstones: 89,
      isFollowing: false
    }
  ];

  // Mock comments
  const comments: Comment[] = [
    {
      id: 1,
      user: {
        username: "DiamondExpert",
        verified: true
      },
      content: "Absolutely stunning emerald! The color saturation is incredible. Colombian emeralds are definitely the gold standard.",
      timestamp: "1 hour ago",
      likes: 12
    },
    {
      id: 2,
      user: {
        username: "GemAppraiser",
        verified: false
      },
      content: "That's a museum-quality stone! The clarity is exceptional for an emerald of that size. Definitely worth minting as an NFT.",
      timestamp: "45 minutes ago",
      likes: 8
    },
    {
      id: 3,
      user: {
        username: "CollectorNoob",
        verified: false
      },
      content: "Wow! As someone new to collecting, this is inspiring. What should I look for when buying my first emerald?",
      timestamp: "30 minutes ago",
      likes: 3
    }
  ];

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case "achievement": return Award;
      case "listing": return TrendingUp;
      case "review": return Star;
      default: return MessageCircle;
    }
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case "achievement": return "text-yellow-400";
      case "listing": return "text-green-400";
      case "review": return "text-blue-400";
      default: return "text-slate-400";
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
          <Users className="w-8 h-8" />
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
      <FloatingGemstone className="top-20 left-20" color="text-pink-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-blue-400" size="sm" delay={1} />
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
            GemVerse Community
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Connect with collectors, share discoveries, and learn from experts worldwide
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/20 border border-white/20">
            <TabsTrigger value="feed" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              Feed
            </TabsTrigger>
            <TabsTrigger value="discover" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
              <Search className="w-4 h-4 mr-2" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="following" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Following
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-pink-600 data-[state=active]:text-white">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Feed */}
              <div className="lg:col-span-3 space-y-6">
                {/* Create Post */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardContent className="p-6">
                    <div className="flex space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-pink-600 text-white">
                          {user?.username?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Textarea
                          placeholder="Share your latest gemstone discovery..."
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 resize-none"
                          rows={3}
                        />
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                              <ImageIcon className="w-4 h-4 mr-2" />
                              Photo
                            </Button>
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                              <Gem className="w-4 h-4 mr-2" />
                              Gemstone
                            </Button>
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-pink-600 hover:bg-pink-700"
                            disabled={!newPostContent.trim()}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Post
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts Feed */}
                <div className="space-y-6">
                  {posts.map((post) => {
                    const TypeIcon = getPostTypeIcon(post.type);
                    
                    return (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300">
                          <CardContent className="p-6">
                            {/* Post Header */}
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={post.user.avatar} />
                                  <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                                    {post.user.username.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center space-x-2">
                                    <span className="font-semibold text-white">{post.user.username}</span>
                                    {post.user.verified && (
                                      <Crown className="w-4 h-4 text-yellow-400" />
                                    )}
                                    <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                                      {post.user.reputation}%
                                    </Badge>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm text-slate-400">
                                    <TypeIcon className={`w-3 h-3 ${getPostTypeColor(post.type)}`} />
                                    <span>{post.timestamp}</span>
                                  </div>
                                </div>
                              </div>
                              <Button size="sm" variant="ghost" className="text-slate-400">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>

                            {/* Post Content */}
                            <div className="mb-4">
                              <p className="text-white leading-relaxed">{post.content}</p>
                            </div>

                            {/* Gemstone Badge */}
                            {post.gemstone && (
                              <div className="mb-4">
                                <Card className="border-emerald-500/30 bg-emerald-500/10 p-3">
                                  <div className="flex items-center space-x-3">
                                    <Gem className="w-5 h-5 text-emerald-400" />
                                    <div>
                                      <div className="font-semibold text-white">{post.gemstone.name}</div>
                                      <div className="text-sm text-slate-400">{post.gemstone.type} • Grade {post.gemstone.grade}</div>
                                    </div>
                                  </div>
                                </Card>
                              </div>
                            )}

                            {/* Post Images */}
                            {post.images && post.images.length > 0 && (
                              <div className="mb-4">
                                <div className="grid grid-cols-1 gap-2 rounded-lg overflow-hidden">
                                  {post.images.map((image, index) => (
                                    <div key={index} className="aspect-video bg-slate-800 rounded-lg overflow-hidden">
                                      <div className="w-full h-full bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center">
                                        <Gem className="w-16 h-16 text-emerald-400" />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Post Actions */}
                            <div className="flex items-center justify-between pt-3 border-t border-white/10">
                              <div className="flex space-x-6">
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className={`${post.liked ? 'text-red-400' : 'text-slate-400'} hover:text-red-400`}
                                >
                                  <Heart className={`w-4 h-4 mr-2 ${post.liked ? 'fill-current' : ''}`} />
                                  {post.likes}
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="text-slate-400 hover:text-blue-400"
                                  onClick={() => setSelectedPost(post)}
                                >
                                  <MessageCircle className="w-4 h-4 mr-2" />
                                  {post.comments}
                                </Button>
                                <Button size="sm" variant="ghost" className="text-slate-400 hover:text-green-400">
                                  <Share2 className="w-4 h-4 mr-2" />
                                  {post.shares}
                                </Button>
                              </div>
                              <div className="text-slate-400 text-sm">
                                <Eye className="w-4 h-4 inline mr-1" />
                                {Math.floor(Math.random() * 1000 + 500)} views
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Trending Users */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Trending Collectors</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {trendingUsers.slice(0, 3).map((trendingUser) => (
                      <div key={trendingUser.id} className="flex items-center justify-between">
                        <div 
                          className="flex items-center space-x-3 cursor-pointer"
                          onClick={() => setSelectedUser(trendingUser)}
                        >
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={trendingUser.avatar} />
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs">
                              {trendingUser.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center space-x-1">
                              <span className="font-medium text-white text-sm">{trendingUser.username}</span>
                              {trendingUser.verified && (
                                <Crown className="w-3 h-3 text-yellow-400" />
                              )}
                            </div>
                            <div className="text-xs text-slate-400">{trendingUser.followers.toLocaleString()} followers</div>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          variant={trendingUser.isFollowing ? "outline" : "default"}
                          className={trendingUser.isFollowing ? "border-white/20 text-white hover:bg-white/10" : "bg-pink-600 hover:bg-pink-700"}
                        >
                          {trendingUser.isFollowing ? "Following" : "Follow"}
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Active Users</span>
                      <span className="text-white font-semibold">24,567</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Gemstones Authenticated</span>
                      <span className="text-white font-semibold">156,432</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">NFTs Minted</span>
                      <span className="text-white font-semibold">89,234</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Total Volume</span>
                      <span className="text-white font-semibold">45,678 ETH</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="discover" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardContent className="p-6">
                <div className="flex space-x-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search users, posts, or gemstones..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-white/10 border-white/20 text-white"
                    />
                  </div>
                  <Button className="bg-pink-600 hover:bg-pink-700">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trendingUsers.map((trendingUser) => (
                    <motion.div
                      key={trendingUser.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer">
                        <CardContent className="p-6 text-center">
                          <Avatar className="w-16 h-16 mx-auto mb-4">
                            <AvatarImage src={trendingUser.avatar} />
                            <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                              {trendingUser.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex items-center justify-center space-x-2 mb-2">
                            <h3 className="font-semibold text-white">{trendingUser.username}</h3>
                            {trendingUser.verified && (
                              <Crown className="w-4 h-4 text-yellow-400" />
                            )}
                          </div>
                          
                          <p className="text-slate-400 text-sm mb-3 line-clamp-2">{trendingUser.bio}</p>
                          
                          <div className="flex justify-center space-x-4 mb-4 text-sm">
                            <div className="text-center">
                              <div className="font-semibold text-white">{trendingUser.followers.toLocaleString()}</div>
                              <div className="text-slate-400">Followers</div>
                            </div>
                            <div className="text-center">
                              <div className="font-semibold text-white">{trendingUser.totalGemstones}</div>
                              <div className="text-slate-400">Gems</div>
                            </div>
                            <div className="text-center">
                              <div className="font-semibold text-white">{trendingUser.achievements}</div>
                              <div className="text-slate-400">Awards</div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mb-4">
                            {trendingUser.specialties.map((specialty) => (
                              <Badge key={specialty} variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>

                          <Button 
                            className={`w-full ${
                              trendingUser.isFollowing 
                                ? "bg-slate-600 hover:bg-slate-700" 
                                : "bg-pink-600 hover:bg-pink-700"
                            }`}
                          >
                            {trendingUser.isFollowing ? "Following" : "Follow"}
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="following" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Following Feed</CardTitle>
                <CardDescription className="text-slate-400">
                  Updates from users you follow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    No Recent Updates
                  </h3>
                  <p className="text-slate-400 mb-6">
                    Follow more collectors to see their latest posts and discoveries
                  </p>
                  <Button 
                    onClick={() => setActiveTab("discover")}
                    className="bg-pink-600 hover:bg-pink-700"
                  >
                    Discover Users
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    id: 1,
                    type: "like",
                    user: "GemCollector",
                    action: "liked your post about the Colombian emerald",
                    timestamp: "2 hours ago",
                    read: false
                  },
                  {
                    id: 2,
                    type: "follow",
                    user: "DiamondDealer",
                    action: "started following you",
                    timestamp: "5 hours ago",
                    read: false
                  },
                  {
                    id: 3,
                    type: "comment",
                    user: "RubyQueen",
                    action: "commented on your marketplace listing",
                    timestamp: "1 day ago",
                    read: true
                  }
                ].map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className={`border-white/20 ${
                      notification.read ? "bg-slate-800/50" : "bg-blue-500/10 border-blue-500/30"
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white text-xs">
                                {notification.user.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-white text-sm">
                                <span className="font-semibold">{notification.user}</span> {notification.action}
                              </p>
                              <p className="text-slate-400 text-xs">{notification.timestamp}</p>
                            </div>
                          </div>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Post Comments Modal */}
        <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
          <DialogContent className="glass-effect border-white/20 bg-black/90 text-white max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Comments</DialogTitle>
            </DialogHeader>
            
            {selectedPost && (
              <div className="space-y-4">
                {/* Original Post */}
                <Card className="border-white/20 bg-slate-800/50">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white text-xs">
                          {selectedPost.user.username.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="font-semibold text-white">{selectedPost.user.username}</span>
                        <div className="text-xs text-slate-400">{selectedPost.timestamp}</div>
                      </div>
                    </div>
                    <p className="text-white text-sm">{selectedPost.content}</p>
                  </CardContent>
                </Card>

                {/* Comments */}
                <div className="space-y-3">
                  {comments.map((comment) => (
                    <Card key={comment.id} className="border-white/20 bg-slate-800/30">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs">
                              {comment.user.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-white text-sm">{comment.user.username}</span>
                              {comment.user.verified && (
                                <Crown className="w-3 h-3 text-yellow-400" />
                              )}
                              <span className="text-xs text-slate-400">{comment.timestamp}</span>
                            </div>
                            <p className="text-slate-200 text-sm mb-2">{comment.content}</p>
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-red-400 h-6 px-2">
                              <Heart className="w-3 h-3 mr-1" />
                              {comment.likes}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Add Comment */}
                <div className="flex space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-pink-600 text-white text-xs">
                      {user?.username?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 flex space-x-2">
                    <Input
                      placeholder="Write a comment..."
                      className="bg-white/10 border-white/20 text-white"
                    />
                    <Button size="sm" className="bg-pink-600 hover:bg-pink-700">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* User Profile Modal */}
        <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
          <DialogContent className="glass-effect border-white/20 bg-black/90 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white">User Profile</DialogTitle>
            </DialogHeader>
            
            {selectedUser && (
              <div className="space-y-4">
                <div className="text-center">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src={selectedUser.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white text-xl">
                      {selectedUser.username.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <h3 className="text-xl font-bold text-white">{selectedUser.displayName}</h3>
                    {selectedUser.verified && (
                      <Crown className="w-5 h-5 text-yellow-400" />
                    )}
                  </div>
                  
                  <p className="text-slate-400 mb-2">@{selectedUser.username}</p>
                  
                  <Badge className="bg-slate-700 text-slate-300 mb-4">
                    {selectedUser.reputation}% Reputation
                  </Badge>
                </div>

                {selectedUser.bio && (
                  <p className="text-slate-300 text-center text-sm">{selectedUser.bio}</p>
                )}

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="font-bold text-white">{selectedUser.followers.toLocaleString()}</div>
                    <div className="text-slate-400 text-sm">Followers</div>
                  </div>
                  <div>
                    <div className="font-bold text-white">{selectedUser.following.toLocaleString()}</div>
                    <div className="text-slate-400 text-sm">Following</div>
                  </div>
                  <div>
                    <div className="font-bold text-white">{selectedUser.totalGemstones}</div>
                    <div className="text-slate-400 text-sm">Gemstones</div>
                  </div>
                </div>

                {selectedUser.specialties.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-white mb-2">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="bg-slate-700 text-slate-300">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-sm text-slate-400">
                  {selectedUser.location && (
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedUser.location}</span>
                    </div>
                  )}
                  {selectedUser.website && (
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="w-4 h-4" />
                      <span>{selectedUser.website}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {selectedUser.joinDate}</span>
                  </div>
                </div>

                <Button 
                  className={`w-full ${
                    selectedUser.isFollowing 
                      ? "bg-slate-600 hover:bg-slate-700" 
                      : "bg-pink-600 hover:bg-pink-700"
                  }`}
                >
                  {selectedUser.isFollowing ? "Following" : "Follow"}
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}