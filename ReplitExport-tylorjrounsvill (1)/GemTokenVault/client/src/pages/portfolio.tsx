import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Gem,
  Eye,
  Share2,
  Download,
  Filter,
  Search,
  BarChart3,
  PieChart,
  Calendar,
  DollarSign,
  Award,
  Zap,
  Star,
  Crown,
  ExternalLink,
  RefreshCw,
  Settings,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Shield,
  Clock,
  Hash
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

interface PortfolioGemstone {
  id: number;
  name: string;
  type: string;
  weight: string;
  color: string;
  clarity: string;
  cut: string;
  origin?: string;
  
  // AI Grading
  aiGradeOverall: string;
  aiGradeColor: number;
  aiGradeClarity: number;
  aiGradeCut: number;
  aiAuthenticityScore: number;
  aiEstimatedValue: string;
  aiCertified: boolean;
  aiGradingDate: string;
  
  // NFT & Blockchain
  nftMinted: boolean;
  nftTokenId?: string;
  nftContractAddress?: string;
  nftMetadataUri?: string;
  nftMintDate?: string;
  nftBlockchainNetwork?: string;
  
  // Market Data
  currentMarketValue: string;
  valueChange24h: number;
  valueChangePercentage: number;
  marketListed: boolean;
  listingPrice?: string;
  
  // Analytics
  views: number;
  likes: number;
  offers: number;
  
  submissionDate: string;
}

interface PortfolioStats {
  totalValue: string;
  valueChange24h: number;
  valueChangePercentage: number;
  totalGemstones: number;
  authenticatedGemstones: number;
  nftsMinted: number;
  activeListings: number;
  totalViews: number;
  averageGrade: string;
  rareGemstones: number;
}

interface AnalyticsData {
  portfolioValue: Array<{ date: string; value: number }>;
  gemstoneTypes: Array<{ type: string; count: number; value: number }>;
  gradeDistribution: Array<{ grade: string; count: number }>;
  monthlyActivity: Array<{ month: string; authentications: number; mints: number; sales: number }>;
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedGemstone, setSelectedGemstone] = useState<PortfolioGemstone | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterType, setFilterType] = useState("all");
  const [filterGrade, setFilterGrade] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Mock portfolio data
  const portfolioStats: PortfolioStats = {
    totalValue: "$127,450",
    valueChange24h: 3250,
    valueChangePercentage: 2.6,
    totalGemstones: 15,
    authenticatedGemstones: 12,
    nftsMinted: 8,
    activeListings: 3,
    totalViews: 2847,
    averageGrade: "B+",
    rareGemstones: 4
  };

  const portfolioGemstones: PortfolioGemstone[] = [
    {
      id: 1,
      name: "Royal Blue Sapphire",
      type: "Sapphire",
      weight: "3.45",
      color: "Royal Blue",
      clarity: "VVS1",
      cut: "Oval",
      origin: "Kashmir",
      aiGradeOverall: "A+",
      aiGradeColor: 9,
      aiGradeClarity: 9,
      aiGradeCut: 8,
      aiAuthenticityScore: 96,
      aiEstimatedValue: "$18,500",
      aiCertified: true,
      aiGradingDate: "2024-01-15",
      nftMinted: true,
      nftTokenId: "1234",
      nftContractAddress: "0xa1b2c3d4e5f6...",
      nftMetadataUri: "ipfs://Qm...",
      nftMintDate: "2024-01-18",
      nftBlockchainNetwork: "Ethereum",
      currentMarketValue: "$19,200",
      valueChange24h: 700,
      valueChangePercentage: 3.8,
      marketListed: true,
      listingPrice: "12.5 ETH",
      views: 234,
      likes: 56,
      offers: 3,
      submissionDate: "2024-01-12"
    },
    {
      id: 2,
      name: "Pink Diamond",
      type: "Diamond",
      weight: "1.8",
      color: "Fancy Pink",
      clarity: "IF",
      cut: "Round",
      origin: "Argyle",
      aiGradeOverall: "A+",
      aiGradeColor: 10,
      aiGradeClarity: 10,
      aiGradeCut: 9,
      aiAuthenticityScore: 98,
      aiEstimatedValue: "$45,000",
      aiCertified: true,
      aiGradingDate: "2024-01-10",
      nftMinted: true,
      nftTokenId: "1235",
      nftContractAddress: "0xa1b2c3d4e5f6...",
      nftMetadataUri: "ipfs://Qm...",
      nftMintDate: "2024-01-12",
      nftBlockchainNetwork: "Ethereum",
      currentMarketValue: "$47,800",
      valueChange24h: 2800,
      valueChangePercentage: 6.2,
      marketListed: false,
      views: 892,
      likes: 167,
      offers: 12,
      submissionDate: "2024-01-08"
    },
    {
      id: 3,
      name: "Colombian Emerald",
      type: "Emerald",
      weight: "2.7",
      color: "Vivid Green",
      clarity: "VS1",
      cut: "Emerald",
      origin: "Colombia",
      aiGradeOverall: "A",
      aiGradeColor: 8,
      aiGradeClarity: 7,
      aiGradeCut: 8,
      aiAuthenticityScore: 92,
      aiEstimatedValue: "$15,800",
      aiCertified: true,
      aiGradingDate: "2024-01-20",
      nftMinted: false,
      currentMarketValue: "$16,100",
      valueChange24h: 300,
      valueChangePercentage: 1.9,
      marketListed: false,
      views: 156,
      likes: 34,
      offers: 1,
      submissionDate: "2024-01-18"
    },
    {
      id: 4,
      name: "Burmese Ruby",
      type: "Ruby",
      weight: "4.2",
      color: "Pigeon Blood",
      clarity: "SI1",
      cut: "Cushion",
      origin: "Myanmar",
      aiGradeOverall: "A",
      aiGradeColor: 9,
      aiGradeClarity: 6,
      aiGradeCut: 7,
      aiAuthenticityScore: 94,
      aiEstimatedValue: "$22,000",
      aiCertified: true,
      aiGradingDate: "2024-01-08",
      nftMinted: true,
      nftTokenId: "1236",
      nftContractAddress: "0xa1b2c3d4e5f6...",
      nftMetadataUri: "ipfs://Qm...",
      nftMintDate: "2024-01-10",
      nftBlockchainNetwork: "Ethereum",
      currentMarketValue: "$21,400",
      valueChange24h: -600,
      valueChangePercentage: -2.7,
      marketListed: true,
      listingPrice: "14.2 ETH",
      views: 178,
      likes: 45,
      offers: 2,
      submissionDate: "2024-01-05"
    }
  ];

  const analyticsData: AnalyticsData = {
    portfolioValue: [
      { date: "Jan 1", value: 98500 },
      { date: "Jan 5", value: 105200 },
      { date: "Jan 10", value: 112800 },
      { date: "Jan 15", value: 119300 },
      { date: "Jan 20", value: 124700 },
      { date: "Jan 25", value: 127450 }
    ],
    gemstoneTypes: [
      { type: "Diamond", count: 3, value: 67800 },
      { type: "Sapphire", count: 4, value: 32400 },
      { type: "Ruby", count: 3, value: 28900 },
      { type: "Emerald", count: 2, value: 21200 },
      { type: "Others", count: 3, value: 7150 }
    ],
    gradeDistribution: [
      { grade: "A+", count: 4 },
      { grade: "A", count: 5 },
      { grade: "B+", count: 3 },
      { grade: "B", count: 2 },
      { grade: "C+", count: 1 }
    ],
    monthlyActivity: [
      { month: "Oct", authentications: 2, mints: 1, sales: 0 },
      { month: "Nov", authentications: 4, mints: 3, sales: 1 },
      { month: "Dec", authentications: 6, mints: 4, sales: 2 },
      { month: "Jan", authentications: 3, mints: 0, sales: 0 }
    ]
  };

  const filteredGemstones = useMemo(() => {
    let filtered = portfolioGemstones.filter(gem => {
      const matchesSearch = searchQuery === "" || 
        gem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        gem.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = filterType === "all" || gem.type.toLowerCase() === filterType.toLowerCase();
      const matchesGrade = filterGrade === "all" || gem.aiGradeOverall === filterGrade;
      
      return matchesSearch && matchesType && matchesGrade;
    });

    // Sort gemstones
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "value_high":
          return parseFloat(b.currentMarketValue.replace(/[$,]/g, '')) - parseFloat(a.currentMarketValue.replace(/[$,]/g, ''));
        case "value_low":
          return parseFloat(a.currentMarketValue.replace(/[$,]/g, '')) - parseFloat(b.currentMarketValue.replace(/[$,]/g, ''));
        case "grade_high":
          const gradeOrder = { "A+": 5, "A": 4, "B+": 3, "B": 2, "C+": 1, "C": 0 };
          return (gradeOrder[b.aiGradeOverall as keyof typeof gradeOrder] || 0) - (gradeOrder[a.aiGradeOverall as keyof typeof gradeOrder] || 0);
        case "oldest":
          return new Date(a.submissionDate).getTime() - new Date(b.submissionDate).getTime();
        default: // newest
          return new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime();
      }
    });

    return filtered;
  }, [portfolioGemstones, searchQuery, filterType, filterGrade, sortBy]);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+": return "text-purple-400";
      case "A": return "text-blue-400";
      case "B+": return "text-green-400";
      case "B": return "text-yellow-400";
      default: return "text-slate-400";
    }
  };

  const getValueChangeColor = (change: number) => {
    return change >= 0 ? "text-green-400" : "text-red-400";
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 text-yellow-400"
        >
          <BarChart3 className="w-8 h-8" />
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
      <FloatingGemstone className="top-20 left-20" color="text-emerald-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-purple-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-yellow-400" size="md" delay={2} />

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
            Portfolio Dashboard
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive analytics and management for your gemstone collection
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/20 border border-white/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="collection" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <Gem className="w-4 h-4 mr-2" />
              Collection
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <PieChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Portfolio Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="glass-effect border-emerald-500/30 bg-emerald-500/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Total Portfolio Value</p>
                      <p className="text-2xl font-bold text-white">{portfolioStats.totalValue}</p>
                      <div className={`flex items-center mt-1 ${getValueChangeColor(portfolioStats.valueChange24h)}`}>
                        {portfolioStats.valueChange24h >= 0 ? (
                          <ArrowUpRight className="w-4 h-4 mr-1" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 mr-1" />
                        )}
                        <span className="text-sm">
                          ${Math.abs(portfolioStats.valueChange24h).toLocaleString()} ({portfolioStats.valueChangePercentage}%)
                        </span>
                      </div>
                    </div>
                    <DollarSign className="w-8 h-8 text-emerald-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-blue-500/30 bg-blue-500/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Total Gemstones</p>
                      <p className="text-2xl font-bold text-white">{portfolioStats.totalGemstones}</p>
                      <p className="text-blue-400 text-sm">{portfolioStats.authenticatedGemstones} authenticated</p>
                    </div>
                    <Gem className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-purple-500/30 bg-purple-500/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">NFTs Minted</p>
                      <p className="text-2xl font-bold text-white">{portfolioStats.nftsMinted}</p>
                      <p className="text-purple-400 text-sm">{portfolioStats.activeListings} active listings</p>
                    </div>
                    <Hash className="w-8 h-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-yellow-500/30 bg-yellow-500/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Average Grade</p>
                      <p className="text-2xl font-bold text-white">{portfolioStats.averageGrade}</p>
                      <p className="text-yellow-400 text-sm">{portfolioStats.rareGemstones} rare stones</p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
                <CardDescription className="text-slate-400">
                  Manage your gemstone portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    className="bg-emerald-600 hover:bg-emerald-700 h-20 flex flex-col"
                    onClick={() => navigate("/submit-gemstone")}
                  >
                    <Plus className="w-6 h-6 mb-2" />
                    Add Gemstone
                  </Button>
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700 h-20 flex flex-col"
                    onClick={() => navigate("/nft-minting")}
                  >
                    <Zap className="w-6 h-6 mb-2" />
                    Mint NFT
                  </Button>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 h-20 flex flex-col"
                    onClick={() => navigate("/marketplace")}
                  >
                    <TrendingUp className="w-6 h-6 mb-2" />
                    List for Sale
                  </Button>
                  <Button 
                    className="bg-yellow-600 hover:bg-yellow-700 h-20 flex flex-col"
                    onClick={() => navigate("/jewelry-designer")}
                  >
                    <Crown className="w-6 h-6 mb-2" />
                    Design Jewelry
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      type: "authentication",
                      icon: Shield,
                      title: "Colombian Emerald authenticated",
                      description: "Grade A • $15,800 estimated value",
                      timestamp: "2 hours ago",
                      color: "text-green-400"
                    },
                    {
                      type: "mint",
                      icon: Hash,
                      title: "Royal Blue Sapphire minted as NFT",
                      description: "Token ID #1234 • Ethereum network",
                      timestamp: "1 day ago",
                      color: "text-purple-400"
                    },
                    {
                      type: "offer",
                      icon: Target,
                      title: "New offer received",
                      description: "15.2 ETH for Pink Diamond",
                      timestamp: "2 days ago",
                      color: "text-blue-400"
                    },
                    {
                      type: "listing",
                      icon: TrendingUp,
                      title: "Burmese Ruby listed on marketplace",
                      description: "Starting bid: 14.2 ETH",
                      timestamp: "3 days ago",
                      color: "text-yellow-400"
                    }
                  ].map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-3 rounded-lg bg-slate-800/50"
                    >
                      <div className={`p-2 rounded-full bg-slate-700 ${activity.color}`}>
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">{activity.title}</h4>
                        <p className="text-sm text-slate-400">{activity.description}</p>
                      </div>
                      <div className="text-xs text-slate-400">{activity.timestamp}</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collection" className="space-y-6">
            {/* Collection Filters */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <Input
                        placeholder="Search gemstones..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-white/10 border-white/20 text-white w-64"
                      />
                    </div>
                    
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white w-32">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="diamond">Diamond</SelectItem>
                        <SelectItem value="sapphire">Sapphire</SelectItem>
                        <SelectItem value="ruby">Ruby</SelectItem>
                        <SelectItem value="emerald">Emerald</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterGrade} onValueChange={setFilterGrade}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white w-32">
                        <SelectValue placeholder="Grade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Grades</SelectItem>
                        <SelectItem value="A+">Grade A+</SelectItem>
                        <SelectItem value="A">Grade A</SelectItem>
                        <SelectItem value="B+">Grade B+</SelectItem>
                        <SelectItem value="B">Grade B</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white w-36">
                        <SelectValue placeholder="Sort" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="oldest">Oldest First</SelectItem>
                        <SelectItem value="value_high">Highest Value</SelectItem>
                        <SelectItem value="value_low">Lowest Value</SelectItem>
                        <SelectItem value="grade_high">Highest Grade</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant={viewMode === "grid" ? "default" : "outline"}
                      onClick={() => setViewMode("grid")}
                      className="border-white/20"
                    >
                      Grid
                    </Button>
                    <Button
                      size="sm"
                      variant={viewMode === "list" ? "default" : "outline"}
                      onClick={() => setViewMode("list")}
                      className="border-white/20"
                    >
                      List
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Gemstone Collection */}
            <div className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
              : "space-y-4"
            }>
              {filteredGemstones.map((gemstone) => (
                <motion.div
                  key={gemstone.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {viewMode === "grid" ? (
                    <Card 
                      className="glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedGemstone(gemstone)}
                    >
                      {/* Image placeholder */}
                      <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                        <Gem className="w-16 h-16 text-emerald-400" />
                      </div>

                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-white line-clamp-1">{gemstone.name}</h3>
                          <Badge variant="secondary" className={`${getGradeColor(gemstone.aiGradeOverall)} bg-slate-700`}>
                            {gemstone.aiGradeOverall}
                          </Badge>
                        </div>

                        <p className="text-slate-400 text-sm mb-2">
                          {gemstone.type} • {gemstone.weight} carats
                        </p>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">Current Value</span>
                            <span className="text-white font-semibold">{gemstone.currentMarketValue}</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">24h Change</span>
                            <span className={`text-sm ${getValueChangeColor(gemstone.valueChange24h)}`}>
                              {gemstone.valueChange24h >= 0 ? '+' : ''}${gemstone.valueChange24h.toLocaleString()} ({gemstone.valueChangePercentage}%)
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                          <div className="flex items-center space-x-4 text-xs text-slate-400">
                            <span className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {gemstone.views}
                            </span>
                            <span className="flex items-center">
                              <Target className="w-3 h-3 mr-1" />
                              {gemstone.offers}
                            </span>
                          </div>
                          
                          <div className="flex space-x-1">
                            {gemstone.aiCertified && (
                              <Badge variant="secondary" className="bg-green-600 text-white text-xs">
                                Certified
                              </Badge>
                            )}
                            {gemstone.nftMinted && (
                              <Badge variant="secondary" className="bg-purple-600 text-white text-xs">
                                NFT
                              </Badge>
                            )}
                            {gemstone.marketListed && (
                              <Badge variant="secondary" className="bg-blue-600 text-white text-xs">
                                Listed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card 
                      className="glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedGemstone(gemstone)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                            <Gem className="w-8 h-8 text-emerald-400" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-semibold text-white truncate">{gemstone.name}</h3>
                              <Badge variant="secondary" className={`${getGradeColor(gemstone.aiGradeOverall)} bg-slate-700`}>
                                {gemstone.aiGradeOverall}
                              </Badge>
                            </div>
                            <p className="text-slate-400 text-sm">
                              {gemstone.type} • {gemstone.weight} carats • {gemstone.color}
                            </p>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-white font-semibold">{gemstone.currentMarketValue}</div>
                            <div className={`text-sm ${getValueChangeColor(gemstone.valueChange24h)}`}>
                              {gemstone.valueChange24h >= 0 ? '+' : ''}${gemstone.valueChange24h.toLocaleString()}
                            </div>
                          </div>
                          
                          <div className="flex flex-col space-y-1">
                            {gemstone.aiCertified && (
                              <Badge variant="secondary" className="bg-green-600 text-white text-xs">
                                Certified
                              </Badge>
                            )}
                            {gemstone.nftMinted && (
                              <Badge variant="secondary" className="bg-purple-600 text-white text-xs">
                                NFT
                              </Badge>
                            )}
                            {gemstone.marketListed && (
                              <Badge variant="secondary" className="bg-blue-600 text-white text-xs">
                                Listed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Portfolio Composition */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-effect border-white/20 bg-black/20">
                <CardHeader>
                  <CardTitle className="text-white">Portfolio by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.gemstoneTypes.map((type, index) => (
                      <div key={type.type} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}
                          />
                          <span className="text-white">{type.type}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">${type.value.toLocaleString()}</div>
                          <div className="text-slate-400 text-sm">{type.count} stones</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20 bg-black/20">
                <CardHeader>
                  <CardTitle className="text-white">Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.gradeDistribution.map((grade, index) => (
                      <div key={grade.grade} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: `hsl(${280 + index * 20}, 70%, 50%)` }}
                          />
                          <span className="text-white">Grade {grade.grade}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">{grade.count}</div>
                          <div className="text-slate-400 text-sm">
                            {Math.round((grade.count / portfolioStats.totalGemstones) * 100)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Activity */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Monthly Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {analyticsData.monthlyActivity.map((month) => (
                    <div key={month.month} className="text-center">
                      <div className="text-lg font-bold text-white mb-2">{month.month}</div>
                      <div className="space-y-2">
                        <div className="bg-green-600 rounded-full h-2" style={{ width: `${month.authentications * 20}%` }} />
                        <div className="text-xs text-slate-400">{month.authentications} authentications</div>
                        <div className="bg-purple-600 rounded-full h-2" style={{ width: `${month.mints * 25}%` }} />
                        <div className="text-xs text-slate-400">{month.mints} mints</div>
                        <div className="bg-blue-600 rounded-full h-2" style={{ width: `${month.sales * 50}%` }} />
                        <div className="text-xs text-slate-400">{month.sales} sales</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* Portfolio Value Chart */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Value Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-400">Interactive chart would display here</p>
                    <p className="text-slate-500 text-sm">Showing portfolio value trend: ${analyticsData.portfolioValue[0].value.toLocaleString()} → ${analyticsData.portfolioValue[analyticsData.portfolioValue.length - 1].value.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass-effect border-green-500/30 bg-green-500/10">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">+28.9%</div>
                  <div className="text-slate-400">Total Return</div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-blue-500/30 bg-blue-500/10">
                <CardContent className="p-6 text-center">
                  <Star className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">4.2</div>
                  <div className="text-slate-400">Avg Quality Score</div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-purple-500/30 bg-purple-500/10">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">847</div>
                  <div className="text-slate-400">Days Holding</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Gemstone Detail Modal */}
        <Dialog open={!!selectedGemstone} onOpenChange={() => setSelectedGemstone(null)}>
          <DialogContent className="glass-effect border-white/20 bg-black/90 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white flex items-center space-x-2">
                <Gem className="w-6 h-6 text-emerald-400" />
                <span>{selectedGemstone?.name}</span>
              </DialogTitle>
            </DialogHeader>
            
            {selectedGemstone && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Image and basic info */}
                <div className="space-y-4">
                  <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                    <Gem className="w-24 h-24 text-emerald-400" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-400">Type:</span>
                      <span className="text-white ml-2">{selectedGemstone.type}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Weight:</span>
                      <span className="text-white ml-2">{selectedGemstone.weight} carats</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Color:</span>
                      <span className="text-white ml-2">{selectedGemstone.color}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Clarity:</span>
                      <span className="text-white ml-2">{selectedGemstone.clarity}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Cut:</span>
                      <span className="text-white ml-2">{selectedGemstone.cut}</span>
                    </div>
                    {selectedGemstone.origin && (
                      <div>
                        <span className="text-slate-400">Origin:</span>
                        <span className="text-white ml-2">{selectedGemstone.origin}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Detailed information */}
                <div className="space-y-6">
                  {/* AI Grading */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <Award className="w-5 h-5 mr-2 text-yellow-400" />
                      AI Authentication
                    </h3>
                    <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Overall Grade</span>
                        <Badge className={`${getGradeColor(selectedGemstone.aiGradeOverall)} bg-slate-700`}>
                          {selectedGemstone.aiGradeOverall}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-yellow-400 font-semibold">{selectedGemstone.aiGradeColor}/10</div>
                          <div className="text-slate-400">Color</div>
                        </div>
                        <div className="text-center">
                          <div className="text-blue-400 font-semibold">{selectedGemstone.aiGradeClarity}/10</div>
                          <div className="text-slate-400">Clarity</div>
                        </div>
                        <div className="text-center">
                          <div className="text-purple-400 font-semibold">{selectedGemstone.aiGradeCut}/10</div>
                          <div className="text-slate-400">Cut</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Authenticity Score</span>
                        <span className="text-emerald-400 font-semibold">{selectedGemstone.aiAuthenticityScore}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">AI Estimated Value</span>
                        <span className="text-white font-semibold">{selectedGemstone.aiEstimatedValue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Market Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                      Market Data
                    </h3>
                    <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Current Market Value</span>
                        <span className="text-white font-semibold">{selectedGemstone.currentMarketValue}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">24h Change</span>
                        <span className={`font-semibold ${getValueChangeColor(selectedGemstone.valueChange24h)}`}>
                          {selectedGemstone.valueChange24h >= 0 ? '+' : ''}${selectedGemstone.valueChange24h.toLocaleString()} ({selectedGemstone.valueChangePercentage}%)
                        </span>
                      </div>
                      {selectedGemstone.marketListed && selectedGemstone.listingPrice && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Listed Price</span>
                          <span className="text-blue-400 font-semibold">{selectedGemstone.listingPrice}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-white font-semibold">{selectedGemstone.views}</div>
                          <div className="text-slate-400">Views</div>
                        </div>
                        <div className="text-center">
                          <div className="text-white font-semibold">{selectedGemstone.likes}</div>
                          <div className="text-slate-400">Likes</div>
                        </div>
                        <div className="text-center">
                          <div className="text-white font-semibold">{selectedGemstone.offers}</div>
                          <div className="text-slate-400">Offers</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* NFT Information */}
                  {selectedGemstone.nftMinted && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                        <Hash className="w-5 h-5 mr-2 text-purple-400" />
                        NFT Details
                      </h3>
                      <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Token ID</span>
                          <span className="text-white font-mono">#{selectedGemstone.nftTokenId}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Network</span>
                          <span className="text-white">{selectedGemstone.nftBlockchainNetwork}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Mint Date</span>
                          <span className="text-white">{selectedGemstone.nftMintDate}</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="border-white/20 text-white">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View on OpenSea
                          </Button>
                          <Button size="sm" variant="outline" className="border-white/20 text-white">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Etherscan
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    {!selectedGemstone.nftMinted && selectedGemstone.aiCertified && (
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Zap className="w-4 h-4 mr-2" />
                        Mint NFT
                      </Button>
                    )}
                    {selectedGemstone.nftMinted && !selectedGemstone.marketListed && (
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        List for Sale
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}