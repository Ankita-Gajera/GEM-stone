import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { marketplaceListingSchema } from "@shared/schema";
import { z } from "zod";
import { 
  Gem, 
  Search, 
  Filter,
  ShoppingCart,
  Clock,
  TrendingUp,
  ArrowLeft,
  Heart,
  Share2,
  Tag,
  Gavel,
  Timer,
  Crown,
  Sparkles,
  Eye,
  DollarSign
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

type ListingForm = z.infer<typeof marketplaceListingSchema>;

interface MockListing {
  id: number;
  gemstone: {
    id: number;
    name: string;
    type: string;
    weight: string;
    color: string;
    aiGradeOverall: string;
    aiEstimatedValue: string;
    imageUrl?: string;
  };
  seller: {
    username: string;
    reputation: number;
  };
  price: string;
  currency: string;
  listingType: "fixed" | "auction";
  timeLeft?: string;
  currentBid?: string;
  bidCount?: number;
  likes: number;
  views: number;
  featured: boolean;
}

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [activeTab, setActiveTab] = useState("browse");
  const [isListingDialogOpen, setIsListingDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Fetch user's gemstones for listing
  const { data: userGemstones } = useQuery({
    queryKey: ["/api/gemstones"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    enabled: !!user,
  });

  const form = useForm<ListingForm>({
    resolver: zodResolver(marketplaceListingSchema),
    defaultValues: {
      gemstoneId: 0,
      price: "",
      currency: "ETH",
      listingType: "fixed",
      duration: 168, // 7 days
    },
  });

  // Mock marketplace data
  const mockListings: MockListing[] = [
    {
      id: 1,
      gemstone: {
        id: 1,
        name: "Royal Blue Sapphire",
        type: "Sapphire",
        weight: "3.45",
        color: "Royal Blue",
        aiGradeOverall: "A+",
        aiEstimatedValue: "$12,500",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
      },
      seller: { username: "GemCollector", reputation: 98 },
      price: "8.5",
      currency: "ETH",
      listingType: "auction",
      timeLeft: "2d 14h 32m",
      currentBid: "7.2",
      bidCount: 12,
      likes: 45,
      views: 234,
      featured: true
    },
    {
      id: 2,
      gemstone: {
        id: 2,
        name: "Emerald Cut Diamond",
        type: "Diamond",
        weight: "2.1",
        color: "D (Colorless)",
        aiGradeOverall: "A",
        aiEstimatedValue: "$18,000",
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400"
      },
      seller: { username: "DiamondDealer", reputation: 95 },
      price: "12.0",
      currency: "ETH",
      listingType: "fixed",
      likes: 32,
      views: 156,
      featured: false
    },
    {
      id: 3,
      gemstone: {
        id: 3,
        name: "Pigeon Blood Ruby",
        type: "Ruby",
        weight: "4.2",
        color: "Pigeon Blood Red",
        aiGradeOverall: "A+",
        aiEstimatedValue: "$15,800",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
      },
      seller: { username: "RubyKing", reputation: 92 },
      price: "10.8",
      currency: "ETH",
      listingType: "fixed",
      likes: 28,
      views: 189,
      featured: true
    },
    {
      id: 4,
      gemstone: {
        id: 4,
        name: "Vintage Amethyst",
        type: "Amethyst",
        weight: "5.6",
        color: "Deep Purple",
        aiGradeOverall: "B+",
        aiEstimatedValue: "$2,400",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
      },
      seller: { username: "VintageGems", reputation: 89 },
      price: "1.5",
      currency: "ETH",
      listingType: "auction",
      timeLeft: "5d 8h 15m",
      currentBid: "1.2",
      bidCount: 6,
      likes: 18,
      views: 94,
      featured: false
    },
    {
      id: 5,
      gemstone: {
        id: 5,
        name: "Ceylon Sapphire",
        type: "Sapphire",
        weight: "2.8",
        color: "Cornflower Blue",
        aiGradeOverall: "A",
        aiEstimatedValue: "$9,200",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
      },
      seller: { username: "CeylonExpert", reputation: 96 },
      price: "6.4",
      currency: "ETH",
      listingType: "fixed",
      likes: 22,
      views: 123,
      featured: false
    }
  ];

  const createListing = useMutation({
    mutationFn: async (data: ListingForm) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, listingId: Math.floor(Math.random() * 1000) };
    },
    onSuccess: () => {
      toast({
        title: "Listing Created!",
        description: "Your gemstone is now available on the marketplace",
      });
      setIsListingDialogOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/marketplace"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create listing",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmitListing = (data: ListingForm) => {
    createListing.mutate(data);
  };

  const filteredListings = mockListings.filter(listing => {
    const matchesSearch = searchQuery === "" || 
      listing.gemstone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.gemstone.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
      listing.gemstone.type.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const sortedListings = filteredListings.sort((a, b) => {
    switch (sortBy) {
      case "price_low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price_high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "popular":
        return b.likes - a.likes;
      case "ending_soon":
        return a.listingType === "auction" ? -1 : 1;
      default:
        return b.id - a.id;
    }
  });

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

  const eligibleGemstones = Array.isArray(userGemstones) ? userGemstones.filter((gem: any) => 
    gem.aiCertified && gem.nftMinted
  ) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-blue-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-emerald-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-purple-400" size="md" delay={2} />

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
            Gemstone Marketplace
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover, trade, and auction rare authenticated gemstone NFTs
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-white/20">
            <TabsTrigger value="browse" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Browse Marketplace
            </TabsTrigger>
            <TabsTrigger value="auctions" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Live Auctions
            </TabsTrigger>
            <TabsTrigger value="sell" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
              Sell Your Gems
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search gemstones..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-white/10 border-white/20 text-white"
                    />
                  </div>
                  
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="diamond">Diamond</SelectItem>
                      <SelectItem value="ruby">Ruby</SelectItem>
                      <SelectItem value="sapphire">Sapphire</SelectItem>
                      <SelectItem value="emerald">Emerald</SelectItem>
                      <SelectItem value="amethyst">Amethyst</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-1">0-1 ETH</SelectItem>
                      <SelectItem value="1-5">1-5 ETH</SelectItem>
                      <SelectItem value="5-10">5-10 ETH</SelectItem>
                      <SelectItem value="10+">10+ ETH</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price_low">Price: Low to High</SelectItem>
                      <SelectItem value="price_high">Price: High to Low</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="ending_soon">Ending Soon</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-500">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Marketplace Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedListings.map((listing) => (
                <motion.div
                  key={listing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 group cursor-pointer">
                    <div className="relative">
                      {listing.featured && (
                        <Badge className="absolute top-2 left-2 z-10 bg-yellow-400 text-slate-900">
                          <Crown className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 rounded-t-lg flex items-center justify-center">
                        <Gem className="w-16 h-16 text-yellow-400" />
                      </div>
                      
                      <div className="absolute top-2 right-2 flex space-x-1">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-black/50">
                          <Heart className="w-4 h-4 text-white" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-black/50">
                          <Share2 className="w-4 h-4 text-white" />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-white group-hover:text-yellow-400 transition-colors">
                          {listing.gemstone.name}
                        </h3>
                        <Badge variant="secondary" className="bg-emerald-600 text-white">
                          {listing.gemstone.aiGradeOverall}
                        </Badge>
                      </div>

                      <p className="text-slate-400 text-sm mb-2">
                        {listing.gemstone.type} • {listing.gemstone.weight} carats
                      </p>

                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-xs text-slate-400">by</span>
                        <span className="text-yellow-400 text-sm">@{listing.seller.username}</span>
                        <span className="text-emerald-400 text-xs">({listing.seller.reputation}%)</span>
                      </div>

                      {listing.listingType === "auction" ? (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">Current Bid</span>
                            <span className="text-white font-semibold">{listing.currentBid} {listing.currency}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">Time Left</span>
                            <span className="text-yellow-400 text-sm flex items-center">
                              <Timer className="w-3 h-3 mr-1" />
                              {listing.timeLeft}
                            </span>
                          </div>
                          <Button className="w-full bg-green-600 hover:bg-green-700">
                            <Gavel className="w-4 h-4 mr-2" />
                            Place Bid
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">Fixed Price</span>
                            <span className="text-white font-semibold text-lg">{listing.price} {listing.currency}</span>
                          </div>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Buy Now
                          </Button>
                        </div>
                      )}

                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center space-x-3 text-xs text-slate-400">
                          <span className="flex items-center">
                            <Heart className="w-3 h-3 mr-1" />
                            {listing.likes}
                          </span>
                          <span className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {listing.views}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400">
                          Est. Value: {listing.gemstone.aiEstimatedValue}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="auctions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedListings
                .filter(listing => listing.listingType === "auction")
                .map((listing) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="glass-effect border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 transition-all duration-300 group cursor-pointer">
                      <div className="relative">
                        <Badge className="absolute top-2 left-2 z-10 bg-orange-500 text-white">
                          <Clock className="w-3 h-3 mr-1" />
                          Live Auction
                        </Badge>
                        <div className="aspect-square bg-gradient-to-br from-orange-700 to-orange-800 rounded-t-lg flex items-center justify-center">
                          <Gem className="w-16 h-16 text-orange-400" />
                        </div>
                      </div>

                      <CardContent className="p-4">
                        <h3 className="font-semibold text-white mb-2">{listing.gemstone.name}</h3>
                        <p className="text-slate-400 text-sm mb-3">
                          {listing.gemstone.type} • {listing.gemstone.weight} carats
                        </p>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Current Bid</span>
                            <span className="text-orange-400 font-semibold">{listing.currentBid} {listing.currency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Bids</span>
                            <span className="text-white">{listing.bidCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Ends In</span>
                            <span className="text-yellow-400 font-mono">{listing.timeLeft}</span>
                          </div>
                        </div>

                        <Button className="w-full bg-orange-600 hover:bg-orange-700">
                          <Gavel className="w-4 h-4 mr-2" />
                          Bid Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="sell" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Tag className="w-6 h-6 mr-2 text-green-400" />
                  List Your Gemstone NFT
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Create a marketplace listing for your authenticated gemstone NFTs
                </CardDescription>
              </CardHeader>
              <CardContent>
                {eligibleGemstones.length === 0 ? (
                  <div className="text-center py-8">
                    <Gem className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      No NFTs Available
                    </h3>
                    <p className="text-slate-400 mb-6">
                      You need minted NFTs to create marketplace listings.
                    </p>
                    <Button
                      onClick={() => navigate("/nft-minting")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Mint Your First NFT
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmitListing)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="gemstoneId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Select Gemstone NFT</FormLabel>
                            <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                              <FormControl>
                                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                  <SelectValue placeholder="Choose a gemstone NFT to list" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {eligibleGemstones.map((gemstone: any) => (
                                  <SelectItem key={gemstone.id} value={gemstone.id.toString()}>
                                    <div className="flex items-center space-x-2">
                                      <Gem className="w-4 h-4 text-emerald-400" />
                                      <span>{gemstone.name}</span>
                                      <Badge variant="secondary">NFT #{gemstone.nftTokenId}</Badge>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="listingType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Listing Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="fixed">Fixed Price</SelectItem>
                                  <SelectItem value="auction">Auction</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="currency"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Currency</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="ETH">ETH</SelectItem>
                                  <SelectItem value="USDC">USDC</SelectItem>
                                  <SelectItem value="WETH">WETH</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">
                              {form.watch("listingType") === "auction" ? "Starting Price" : "Fixed Price"}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.001"
                                placeholder="0.00"
                                {...field}
                                className="bg-white/10 border-white/20 text-white"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Duration (Hours)</FormLabel>
                            <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value?.toString()}>
                              <FormControl>
                                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="24">1 Day</SelectItem>
                                <SelectItem value="72">3 Days</SelectItem>
                                <SelectItem value="168">7 Days</SelectItem>
                                <SelectItem value="336">14 Days</SelectItem>
                                <SelectItem value="720">30 Days</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700"
                        disabled={createListing.isPending}
                      >
                        {createListing.isPending ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 mr-2"
                          >
                            <Sparkles className="w-4 h-4" />
                          </motion.div>
                        ) : (
                          <DollarSign className="w-4 h-4 mr-2" />
                        )}
                        {createListing.isPending ? "Creating Listing..." : "Create Listing"}
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}