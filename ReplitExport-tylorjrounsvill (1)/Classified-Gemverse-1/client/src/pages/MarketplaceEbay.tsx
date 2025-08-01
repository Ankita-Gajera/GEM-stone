/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/use-wallet";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Search, 
  ShoppingBag, 
  Tag, 
  Grid3X3, 
  LayoutList, 
  ChevronDown, 
  ListFilter, 
  SlidersHorizontal, 
  Heart, 
  BookOpen, 
  MapPin, 
  Truck, 
  Star, 
  DollarSign,
  Users,
  Clock,
  ShoppingCart,
  Building,
  GalleryVertical,
  Store,
  Upload,
  Plus
} from "lucide-react";

// Define listing type for marketplace
interface MarketListing {
  id: number;
  title: string;
  description: string;
  gemType: string;
  caratWeight: number;
  price: number;
  auctionPrice?: number;
  buyNowPrice?: number;
  bids?: number;
  listingType: 'fixed' | 'auction' | 'both';
  timeLeft?: string;
  shippingCost: number;
  location: string;
  sellerId: number;
  sellerName: string;
  sellerRating: number;
  sellerSales: number;
  images: string[];
  condition: string;
  certification: string;
  featuredListing: boolean;
  acceptOffers: boolean;
  watchCount: number;
  viewCount: number;
  tags: string[];
  listedAt: string;
  endsAt?: string;
}

// Sample marketplace listings
const listings: MarketListing[] = [
  {
    id: 10001,
    title: "2.5ct Ceylon Blue Sapphire - GIA Certified - Natural & Unheated",
    description: "Beautiful natural Ceylon sapphire with exceptional cornflower blue color. GIA certified as unheated with excellent clarity. Perfect for investment or jewelry setting.",
    gemType: "Sapphire",
    caratWeight: 2.5,
    price: 3200,
    listingType: 'fixed',
    shippingCost: 45,
    location: "United States",
    sellerId: 201,
    sellerName: "PremiumGemCo",
    sellerRating: 4.9,
    sellerSales: 642,
    images: [
      "https://www.gemsociety.org/wp-content/uploads/2013/09/Blue-Sapphire.jpg",
      "https://www.gia.edu/images/Paraiba-type-cuprian-tourmaline.png"
    ],
    condition: "New",
    certification: "GIA",
    featuredListing: true,
    acceptOffers: true,
    watchCount: 24,
    viewCount: 187,
    tags: ["sapphire", "ceylon", "blue", "natural", "unheated", "investment grade"],
    listedAt: "2025-05-10T15:30:00Z"
  },
  {
    id: 10002,
    title: "3.01ct Colombian Emerald - Minor Oil Only - AGL Certified",
    description: "Vibrant green Colombian emerald with minor oil treatment only. AGL certified with excellent color saturation and garden-type inclusions typical of fine Colombian material.",
    gemType: "Emerald",
    caratWeight: 3.01,
    price: 5800,
    listingType: 'fixed',
    shippingCost: 65,
    location: "United Kingdom",
    sellerId: 124,
    sellerName: "GemHunterUK",
    sellerRating: 4.8,
    sellerSales: 219,
    images: [
      "https://www.gemsociety.org/wp-content/uploads/2013/09/Emerald.jpg"
    ],
    condition: "New",
    certification: "AGL",
    featuredListing: false,
    acceptOffers: true,
    watchCount: 31,
    viewCount: 245,
    tags: ["emerald", "colombian", "green", "minor oil", "gem quality"],
    listedAt: "2025-05-12T09:15:00Z"
  },
  {
    id: 10003,
    title: "Rare 1.65ct Burmese Ruby - No Heat - Pigeon Blood Red",
    description: "Exceptional Burmese ruby with classic pigeon blood red color. Certified unheated with excellent clarity. Extremely rare collector's item.",
    gemType: "Ruby",
    caratWeight: 1.65,
    price: 12000,
    auctionPrice: 7500,
    buyNowPrice: 12000,
    bids: 12,
    listingType: 'both',
    timeLeft: "1d 18h 45m",
    shippingCost: 75,
    location: "Hong Kong",
    sellerId: 389,
    sellerName: "AsianGemTreasures",
    sellerRating: 5.0,
    sellerSales: 1124,
    images: [
      "https://www.gemsociety.org/wp-content/uploads/2013/09/Ruby.jpg"
    ],
    condition: "New",
    certification: "GRS",
    featuredListing: true,
    acceptOffers: false,
    watchCount: 118,
    viewCount: 1642,
    tags: ["ruby", "burmese", "pigeon blood", "unheated", "collector", "investment"],
    listedAt: "2025-05-08T11:20:00Z",
    endsAt: "2025-05-22T11:20:00Z"
  },
  {
    id: 10004,
    title: "1.52ct D-VS1 Round Brilliant Diamond - GIA Certified",
    description: "Investment grade D-VS1 round brilliant cut diamond with excellent cut, polish, and symmetry. GIA certified with no fluorescence. Perfect for engagement rings or investment.",
    gemType: "Diamond",
    caratWeight: 1.52,
    price: 18500,
    listingType: 'fixed',
    shippingCost: 95,
    location: "Canada",
    sellerId: 156,
    sellerName: "DiamondExperts",
    sellerRating: 4.9,
    sellerSales: 827,
    images: [
      "https://www.gemsociety.org/wp-content/uploads/2013/09/diamond.jpg"
    ],
    condition: "New",
    certification: "GIA",
    featuredListing: false,
    acceptOffers: true,
    watchCount: 43,
    viewCount: 315,
    tags: ["diamond", "round", "colorless", "VS1", "investment grade"],
    listedAt: "2025-05-15T14:45:00Z"
  },
  {
    id: 10005,
    title: "Rare 1.12ct Paraiba Tourmaline - Electric Neon Blue - GRS Certified",
    description: "Rare and vibrant electric neon blue Paraiba tourmaline with excellent clarity. GRS certified with copper content confirmation. One of the rarest gemstones in the world.",
    gemType: "Paraiba Tourmaline",
    caratWeight: 1.12,
    price: 18000,
    auctionPrice: 14200,
    bids: 24,
    listingType: 'auction',
    timeLeft: "3d 08h 15m",
    shippingCost: 85,
    location: "Germany",
    sellerId: 278,
    sellerName: "RareGemsEurope",
    sellerRating: 4.7,
    sellerSales: 493,
    images: [
      "https://www.gemsociety.org/wp-content/uploads/2013/09/Tourmaline.jpg"
    ],
    condition: "New",
    certification: "GRS",
    featuredListing: true,
    acceptOffers: false,
    watchCount: 89,
    viewCount: 1247,
    tags: ["paraiba", "tourmaline", "neon", "blue", "rare", "copper bearing"],
    listedAt: "2025-05-13T16:30:00Z",
    endsAt: "2025-05-25T16:30:00Z"
  }
];

// Seller tiers and pricing
const sellerTiers = [
  {
    name: "Booth",
    monthlyFee: 0,
    listingFee: 1.00,
    transactionFee: "7.5%",
    maxItems: 5,
    features: ["Basic Listing Tools", "Community Forums Access"]
  },
  {
    name: "Small Store",
    monthlyFee: 3,
    listingFee: 0.75,
    transactionFee: "5%",
    maxItems: 25,
    features: ["Basic Store Page", "25 Listing Capacity", "Marketplace Analytics"]
  },
  {
    name: "Medium Store",
    monthlyFee: 5,
    listingFee: 0.50,
    transactionFee: "3%",
    maxItems: 50,
    features: ["Professional Store Page", "50 Listing Capacity", "Featured Items", "Sales Reports"]
  },
  {
    name: "Large Store",
    monthlyFee: 10,
    listingFee: 0.25,
    transactionFee: "1%",
    maxItems: "Unlimited",
    features: ["Premium Store Design", "Unlimited Listings", "Priority Placement", "Advanced Analytics", "Marketing Tools"]
  }
];

export default function MarketplaceEbay() {
  const { toast } = useToast();
  const { address, balance } = useWallet();
  const [location, navigate] = useLocation();
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGemType, setSelectedGemType] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [listingTypeFilter, setListingTypeFilter] = useState("all");
  const [certificationFilter, setCertificationFilter] = useState("all");
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  
  // Seller options states
  const [showSellerTools, setShowSellerTools] = useState(false);
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [showStorePlans, setShowStorePlans] = useState(false);
  
  // Item view state
  const [selectedListing, setSelectedListing] = useState<MarketListing | null>(null);
  const [showListingDetails, setShowListingDetails] = useState(false);
  
  // Apply filters to listings
  const filteredListings = listings.filter(listing => {
    // Apply search
    const matchesSearch = searchTerm === "" || 
      listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Apply gem type filter
    const matchesType = selectedGemType === "all" || listing.gemType.toLowerCase() === selectedGemType.toLowerCase();
    
    // Apply price range filter
    const matchesMinPrice = minPrice === "" || listing.price >= parseFloat(minPrice);
    const matchesMaxPrice = maxPrice === "" || listing.price <= parseFloat(maxPrice);
    
    // Apply listing type filter
    const matchesListingType = listingTypeFilter === "all" || 
      (listingTypeFilter === "auction" && (listing.listingType === "auction" || listing.listingType === "both")) ||
      (listingTypeFilter === "fixed" && (listing.listingType === "fixed" || listing.listingType === "both"));
    
    // Apply certification filter
    const matchesCertification = certificationFilter === "all" || 
      listing.certification.toLowerCase() === certificationFilter.toLowerCase();
    
    // Apply premium filter
    const matchesPremium = !showPremiumOnly || listing.featuredListing;
    
    return matchesSearch && matchesType && matchesMinPrice && matchesMaxPrice && 
           matchesListingType && matchesCertification && matchesPremium;
  });
  
  // Handle opening listing details
  const handleViewListing = (listing: MarketListing) => {
    setSelectedListing(listing);
    setShowListingDetails(true);
  };
  
  // Handle purchase
  const handlePurchase = (listing: MarketListing) => {
    if (balance < listing.price) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough CRGV tokens to complete this purchase.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Purchase Successful",
      description: `You have successfully purchased ${listing.title}`,
    });
    
    setShowListingDetails(false);
  };
  
  // Handle place bid
  const handlePlaceBid = (listing: MarketListing, bidAmount: number) => {
    if (balance < bidAmount) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough CRGV tokens to place this bid.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Bid Placed",
      description: `Your bid of $${bidAmount} has been placed on ${listing.title}`,
    });
  };
  
  // Handle make offer
  const handleMakeOffer = (listing: MarketListing, offerAmount: number) => {
    if (balance < offerAmount) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough CRGV tokens to make this offer.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Offer Sent",
      description: `Your offer of $${offerAmount} has been sent to the seller.`,
    });
  };
  
  // Seller-specific functions
  const handleCreateListing = () => {
    setShowCreateListing(true);
  };
  
  const handleViewSellerTools = () => {
    setShowSellerTools(true);
  };
  
  const handleViewStorePlans = () => {
    setShowStorePlans(true);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gemstone Marketplace</h1>
          <p className="text-muted-foreground mt-1">
            Buy, sell, and trade certified gemstones with trusted sellers
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search gemstones..."
              className="pl-8 min-w-[200px] md:w-[250px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
          
          <div className="flex border rounded-md">
            <Button 
              variant="ghost" 
              size="icon" 
              className={`rounded-r-none ${viewMode === 'grid' ? 'bg-muted' : ''}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className={`rounded-l-none ${viewMode === 'list' ? 'bg-muted' : ''}`}
              onClick={() => setViewMode("list")}
            >
              <LayoutList className="h-4 w-4" />
            </Button>
          </div>
          
          <Button onClick={() => handleCreateListing()}>
            <Tag className="h-4 w-4 mr-2" />
            Sell a Gemstone
          </Button>
        </div>
      </div>
      
      {/* Filters Panel */}
      {showFilters && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <Label htmlFor="gemType">Gemstone Type</Label>
                <Select value={selectedGemType} onValueChange={setSelectedGemType}>
                  <SelectTrigger id="gemType">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="diamond">Diamond</SelectItem>
                    <SelectItem value="sapphire">Sapphire</SelectItem>
                    <SelectItem value="ruby">Ruby</SelectItem>
                    <SelectItem value="emerald">Emerald</SelectItem>
                    <SelectItem value="paraiba tourmaline">Paraiba Tourmaline</SelectItem>
                    <SelectItem value="alexandrite">Alexandrite</SelectItem>
                    <SelectItem value="spinel">Spinel</SelectItem>
                    <SelectItem value="tanzanite">Tanzanite</SelectItem>
                    <SelectItem value="opal">Opal</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="priceRange">Price Range ($)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="minPrice"
                    placeholder="Min"
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <span>-</span>
                  <Input
                    id="maxPrice"
                    placeholder="Max"
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="listingType">Listing Type</Label>
                <Select value={listingTypeFilter} onValueChange={setListingTypeFilter}>
                  <SelectTrigger id="listingType">
                    <SelectValue placeholder="All Listings" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Listings</SelectItem>
                    <SelectItem value="fixed">Buy It Now</SelectItem>
                    <SelectItem value="auction">Auction</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="certification">Certification</Label>
                <Select value={certificationFilter} onValueChange={setCertificationFilter}>
                  <SelectTrigger id="certification">
                    <SelectValue placeholder="All Certifications" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Certifications</SelectItem>
                    <SelectItem value="gia">GIA</SelectItem>
                    <SelectItem value="igi">IGI</SelectItem>
                    <SelectItem value="grs">GRS</SelectItem>
                    <SelectItem value="agl">AGL</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center space-x-2">
                <Switch
                  id="premium-only"
                  checked={showPremiumOnly}
                  onCheckedChange={setShowPremiumOnly}
                />
                <Label htmlFor="premium-only">Premium listings only</Label>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => {
                  setSelectedGemType("all");
                  setMinPrice("");
                  setMaxPrice("");
                  setListingTypeFilter("all");
                  setCertificationFilter("all");
                  setShowPremiumOnly(false);
                }}>
                  Reset Filters
                </Button>
                <Button onClick={() => setShowFilters(false)}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Listings Display */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {filteredListings.length} {filteredListings.length === 1 ? 'result' : 'results'}
        </div>
        
        <Select defaultValue="newest">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest Listings</SelectItem>
            <SelectItem value="oldest">Oldest Listings</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="ending-soon">Ending Soon</SelectItem>
            <SelectItem value="most-bids">Most Bids</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <Card key={listing.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleViewListing(listing)}>
                {listing.featuredListing && (
                  <div className="bg-primary/90 text-primary-foreground text-xs font-medium px-3 py-1 text-center">
                    FEATURED LISTING
                  </div>
                )}
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={listing.images[0]} 
                    alt={listing.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {listing.listingType === 'auction' || listing.listingType === 'both' ? (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2">
                      <div className="flex justify-between">
                        <span>{listing.bids} bids</span>
                        <span>{listing.timeLeft} left</span>
                      </div>
                    </div>
                  ) : null}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium line-clamp-2 mb-1">{listing.title}</h3>
                  <div className="flex items-center mb-2">
                    <Badge variant="outline" className="mr-2 text-xs">
                      {listing.gemType}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {listing.caratWeight}ct
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      {listing.listingType === 'auction' ? (
                        <div>
                          <p className="font-semibold">${listing.auctionPrice?.toLocaleString() || listing.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Current Bid</p>
                        </div>
                      ) : listing.listingType === 'both' ? (
                        <div>
                          <p className="font-semibold">${listing.auctionPrice?.toLocaleString() || listing.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Bid or Buy Now</p>
                        </div>
                      ) : (
                        <div>
                          <p className="font-semibold">${listing.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Buy It Now</p>
                        </div>
                      )}
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <div className="flex items-center justify-end">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span>{listing.location}</span>
                      </div>
                      <div className="flex items-center justify-end mt-1">
                        <Truck className="h-3 w-3 mr-1" />
                        <span>${listing.shippingCost} shipping</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full flex items-center justify-center py-12">
              <div className="text-center">
                <Search className="mx-auto h-12 w-12 text-muted-foreground opacity-30" />
                <h3 className="mt-4 text-lg font-medium">No listings found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        // List View
        <div className="space-y-4">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <Card key={listing.id} className={`overflow-hidden cursor-pointer hover:shadow-md transition-shadow ${listing.featuredListing ? 'border-primary/30' : ''}`} onClick={() => handleViewListing(listing)}>
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 h-48 relative">
                    <img 
                      src={listing.images[0]} 
                      alt={listing.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {listing.featuredListing && (
                      <div className="absolute top-0 left-0 bg-primary/90 text-primary-foreground text-xs font-medium px-3 py-1">
                        FEATURED
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-1">
                    <div className="flex flex-col sm:flex-row justify-between">
                      <div className="mb-2 sm:mb-0">
                        <h3 className="font-medium line-clamp-2">{listing.title}</h3>
                        <div className="flex items-center mt-1 mb-2">
                          <Badge variant="outline" className="mr-2 text-xs">
                            {listing.gemType}
                          </Badge>
                          <Badge variant="outline" className="mr-2 text-xs">
                            {listing.caratWeight}ct
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {listing.certification}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        {listing.listingType === 'auction' ? (
                          <div>
                            <p className="font-semibold">${listing.auctionPrice?.toLocaleString() || listing.price.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Current Bid · {listing.bids} bids</p>
                            {listing.timeLeft && (
                              <p className="text-xs text-muted-foreground">{listing.timeLeft} left</p>
                            )}
                          </div>
                        ) : listing.listingType === 'both' ? (
                          <div>
                            <p className="font-semibold">${listing.auctionPrice?.toLocaleString() || listing.price.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Current Bid · {listing.bids} bids</p>
                            <p className="text-sm font-medium mt-1">Buy It Now: ${listing.buyNowPrice?.toLocaleString() || listing.price.toLocaleString()}</p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-semibold">${listing.price.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Buy It Now</p>
                            {listing.acceptOffers && (
                              <p className="text-xs text-primary mt-1">or Best Offer</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-2 mb-3">{listing.description}</p>
                    <div className="flex flex-wrap justify-between items-end">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <div className="flex items-center mr-4">
                          <Star className="h-3 w-3 mr-1 text-yellow-500" />
                          <span>{listing.sellerRating} · {listing.sellerSales} sales</span>
                        </div>
                        <div className="flex items-center mr-4">
                          <MapPin className="h-3 w-3 mr-1" />
                          <span>{listing.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Truck className="h-3 w-3 mr-1" />
                          <span>${listing.shippingCost} shipping</span>
                        </div>
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground mt-2 sm:mt-0">
                        <div className="flex items-center mr-4">
                          <Heart className="h-3 w-3 mr-1" />
                          <span>{listing.watchCount}</span>
                        </div>
                        <div className="flex items-center">
                          <BookOpen className="h-3 w-3 mr-1" />
                          <span>{listing.viewCount} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Search className="mx-auto h-12 w-12 text-muted-foreground opacity-30" />
                <h3 className="mt-4 text-lg font-medium">No listings found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Seller Tools Button */}
      <div className="fixed bottom-8 right-8 z-10">
        <Tabs defaultValue="tools" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tools" onClick={handleViewSellerTools}>
              <GalleryVertical className="h-4 w-4 mr-2" />
              Seller Tools
            </TabsTrigger>
            <TabsTrigger value="plans" onClick={handleViewStorePlans}>
              <Store className="h-4 w-4 mr-2" />
              Store Plans
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {/* Listing Details Dialog */}
      {selectedListing && (
        <Dialog open={showListingDetails} onOpenChange={setShowListingDetails}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedListing.title}</DialogTitle>
              <DialogDescription className="flex items-center">
                <span>Listed by </span>
                <span className="font-medium mx-1">{selectedListing.sellerName}</span>
                <Star className="h-3 w-3 mx-1 text-yellow-500 inline" />
                <span>{selectedListing.sellerRating} ({selectedListing.sellerSales} sales)</span>
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {/* Left Column - Image and Seller Info */}
              <div>
                <div className="aspect-square bg-muted rounded-md overflow-hidden mb-4">
                  <img 
                    src={selectedListing.images[0]} 
                    alt={selectedListing.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {selectedListing.images.map((image, index) => (
                    <div key={index} className="aspect-square bg-muted rounded-md overflow-hidden cursor-pointer">
                      <img 
                        src={image} 
                        alt={`${selectedListing.title} view ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                
                <Card className="mb-4">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Seller Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Username:</span>
                      <span className="text-sm font-medium">{selectedListing.sellerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Feedback Score:</span>
                      <span className="text-sm font-medium flex items-center">
                        {selectedListing.sellerRating}
                        <Star className="h-3 w-3 ml-1 text-yellow-500" />
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Sales:</span>
                      <span className="text-sm font-medium">{selectedListing.sellerSales}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Location:</span>
                      <span className="text-sm font-medium">{selectedListing.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Member Since:</span>
                      <span className="text-sm font-medium">Jan 2024</span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="outline" size="sm" className="w-full">
                      Contact Seller
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center">
                      <Truck className="h-4 w-4 mr-2" />
                      Shipping Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Cost:</span>
                      <span className="text-sm font-medium">${selectedListing.shippingCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Method:</span>
                      <span className="text-sm font-medium">Insured Shipping</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Delivery:</span>
                      <span className="text-sm font-medium">2-5 Business Days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Handling Time:</span>
                      <span className="text-sm font-medium">1 Business Day</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Ships From:</span>
                      <span className="text-sm font-medium">{selectedListing.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Right Column - Item Details and Purchase Options */}
              <div>
                <div className="space-y-4">
                  {selectedListing.listingType === 'auction' || selectedListing.listingType === 'both' ? (
                    <Card className="mb-4 border-primary/30">
                      <CardContent className="pt-6 pb-4">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-medium">Current Bid:</h3>
                            <p className="text-2xl font-bold">${selectedListing.auctionPrice?.toLocaleString() || selectedListing.price.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">{selectedListing.bids} bids</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-primary">Time Left:</p>
                            <p className="text-lg font-medium">{selectedListing.timeLeft}</p>
                            <p className="text-xs text-muted-foreground">
                              Ends {new Date(selectedListing.endsAt!).toLocaleDateString()} at {new Date(selectedListing.endsAt!).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          <Button onClick={() => handlePlaceBid(selectedListing, (selectedListing.auctionPrice || selectedListing.price) + 100)}>
                            Bid ${(selectedListing.auctionPrice || selectedListing.price) + 100}
                          </Button>
                          <Button onClick={() => handlePlaceBid(selectedListing, (selectedListing.auctionPrice || selectedListing.price) + 500)}>
                            Bid ${(selectedListing.auctionPrice || selectedListing.price) + 500}
                          </Button>
                          <Button onClick={() => handlePlaceBid(selectedListing, (selectedListing.auctionPrice || selectedListing.price) + 1000)}>
                            Bid ${(selectedListing.auctionPrice || selectedListing.price) + 1000}
                          </Button>
                        </div>
                        
                        {selectedListing.listingType === 'both' && (
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="text-base font-medium">Buy It Now Price:</h3>
                                <p className="text-xl font-bold">${selectedListing.buyNowPrice!.toLocaleString()}</p>
                              </div>
                              <Button onClick={() => handlePurchase(selectedListing)} className="ml-4">
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                Buy It Now
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="mb-4 border-primary/30">
                      <CardContent className="pt-6 pb-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium">Buy It Now:</h3>
                            <p className="text-2xl font-bold">${selectedListing.price.toLocaleString()}</p>
                            {selectedListing.acceptOffers && (
                              <p className="text-sm text-primary">or Best Offer</p>
                            )}
                          </div>
                          <Button onClick={() => handlePurchase(selectedListing)}>
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Buy It Now
                          </Button>
                        </div>
                        
                        {selectedListing.acceptOffers && (
                          <div className="mt-6 pt-4 border-t">
                            <h3 className="text-base font-medium mb-3">Make Offer:</h3>
                            <div className="flex gap-2">
                              <Input 
                                type="number" 
                                placeholder="Enter your offer" 
                                min={selectedListing.price * 0.7} 
                                max={selectedListing.price} 
                                defaultValue={Math.round(selectedListing.price * 0.85)}
                              />
                              <Button variant="outline" onClick={() => handleMakeOffer(selectedListing, Math.round(selectedListing.price * 0.85))}>
                                Send Offer
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-2">Item Details</h3>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Gemstone Type</p>
                          <p className="text-sm font-medium">{selectedListing.gemType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Carat Weight</p>
                          <p className="text-sm font-medium">{selectedListing.caratWeight}ct</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Certification</p>
                          <p className="text-sm font-medium">{selectedListing.certification}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Condition</p>
                          <p className="text-sm font-medium">{selectedListing.condition}</p>
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="text-lg font-medium mb-2">Description</h3>
                      <p className="text-sm whitespace-pre-line">{selectedListing.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mt-4">
                        {selectedListing.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between">
                      <div className="flex items-center">
                        <Button variant="ghost" size="sm" className="h-8 gap-1">
                          <Heart className="h-4 w-4" />
                          <span>Add to Watchlist</span>
                        </Button>
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>Listed on {new Date(selectedListing.listedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
      
      {/* Seller Tools Dialog */}
      <Dialog open={showSellerTools} onOpenChange={setShowSellerTools}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Seller Dashboard</DialogTitle>
            <DialogDescription>
              Manage your listings and track your sales performance
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="listings">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="listings">Listings</TabsTrigger>
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="listings" className="mt-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Your Active Listings</h3>
                <Button onClick={() => {
                  setShowSellerTools(false);
                  setShowCreateListing(true);
                }}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Listing
                </Button>
              </div>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Current Plan: Basic Store</CardTitle>
                  <CardDescription>You have used 2 of 5 available listings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '40%' }}></div>
                  </div>
                  <div className="mt-4">
                    <Button variant="outline" onClick={() => {
                      setShowSellerTools(false);
                      setShowStorePlans(true);
                    }}>
                      Upgrade Store Plan
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <div className="space-y-2">
                <div className="border rounded-md p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">1.5ct Sapphire - GIA Certified</h4>
                    <p className="text-sm text-muted-foreground">Fixed Price: $1,800</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>Active</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
                
                <div className="border rounded-md p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">0.82ct Ruby - Unheated</h4>
                    <p className="text-sm text-muted-foreground">Auction: $950 (5 bids)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>Active</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="sales" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center py-8">No recent sales to display</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="analytics" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="border rounded-md p-4 text-center">
                      <p className="text-sm text-muted-foreground">Total Views</p>
                      <p className="text-2xl font-bold">157</p>
                    </div>
                    <div className="border rounded-md p-4 text-center">
                      <p className="text-sm text-muted-foreground">Watchers</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <div className="border rounded-md p-4 text-center">
                      <p className="text-sm text-muted-foreground">Conversion Rate</p>
                      <p className="text-2xl font-bold">0%</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">Upgrade to Medium or Large Store plan to access detailed analytics and performance insights.</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Store Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="store-name">Store Name</Label>
                    <Input id="store-name" placeholder="Your Store Name" defaultValue="MyGemstore" />
                  </div>
                  <div>
                    <Label htmlFor="store-description">Store Description</Label>
                    <Input id="store-description" placeholder="Describe your store" defaultValue="Selling fine gemstones at great prices" />
                  </div>
                  <Button>Save Settings</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
      
      {/* Create Listing Dialog */}
      <Dialog open={showCreateListing} onOpenChange={setShowCreateListing}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Listing</DialogTitle>
            <DialogDescription>
              Enter the details of the gemstone you want to sell
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="e.g. 2ct Ceylon Blue Sapphire - GIA Certified" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gemType">Gemstone Type</Label>
                  <Select>
                    <SelectTrigger id="gemType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diamond">Diamond</SelectItem>
                      <SelectItem value="sapphire">Sapphire</SelectItem>
                      <SelectItem value="ruby">Ruby</SelectItem>
                      <SelectItem value="emerald">Emerald</SelectItem>
                      <SelectItem value="paraiba">Paraiba Tourmaline</SelectItem>
                      <SelectItem value="alexandrite">Alexandrite</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="caratWeight">Carat Weight</Label>
                  <Input id="caratWeight" type="number" step="0.01" min="0.01" placeholder="e.g. 1.25" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <textarea 
                  id="description" 
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  placeholder="Describe your gemstone in detail including color, clarity, origin, and any treatments"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="certification">Certification</Label>
                  <Select>
                    <SelectTrigger id="certification">
                      <SelectValue placeholder="Select lab" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gia">GIA</SelectItem>
                      <SelectItem value="igi">IGI</SelectItem>
                      <SelectItem value="grs">GRS</SelectItem>
                      <SelectItem value="agl">AGL</SelectItem>
                      <SelectItem value="none">Uncertified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="condition">Condition</Label>
                  <Select defaultValue="new">
                    <SelectTrigger id="condition">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="used">Used</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input id="tags" placeholder="e.g. sapphire, blue, ceylon, unheated" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Images</Label>
                <div className="border border-dashed rounded-md p-6 text-center">
                  <div className="mx-auto w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Drag and drop images here or click to browse</p>
                  <p className="text-xs text-muted-foreground">Upload up to 10 high quality images (PNG, JPG)</p>
                  <Button variant="outline" size="sm" className="mt-4">Select Files</Button>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <Label>Listing Type</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <Button variant="outline" className="justify-start">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Fixed Price
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Clock className="h-4 w-4 mr-2" />
                    Auction
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Both
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" type="number" min="1" placeholder="e.g. 1500" />
                </div>
                
                <div>
                  <Label htmlFor="shipping">Shipping Cost ($)</Label>
                  <Input id="shipping" type="number" min="0" placeholder="e.g. 25" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="acceptOffers" />
                  <Label htmlFor="acceptOffers">Accept Best Offers</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="featured" />
                  <Label htmlFor="featured">Featured Listing (+$2.00)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="international" />
                  <Label htmlFor="international">Ship Internationally</Label>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <Label>Listing Summary</Label>
                <Card className="mt-2">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Listing Fee:</span>
                        <span className="text-sm font-medium">$1.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Featured Fee:</span>
                        <span className="text-sm font-medium">$2.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Transaction Fee:</span>
                        <span className="text-sm font-medium">7.5% of final sale</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Total Upfront:</span>
                        <span className="text-sm font-medium">$3.00</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" onClick={() => setShowCreateListing(false)}>Cancel</Button>
            <Button onClick={() => {
              toast({
                title: "Listing Created",
                description: "Your gemstone listing has been created successfully.",
              });
              setShowCreateListing(false);
            }}>
              Create Listing
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Store Plans Dialog */}
      <Dialog open={showStorePlans} onOpenChange={setShowStorePlans}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Seller Store Plans</DialogTitle>
            <DialogDescription>
              Choose the plan that best fits your selling needs
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            {sellerTiers.map((tier, index) => (
              <Card key={index} className={index === 2 ? "border-primary" : ""}>
                {index === 2 && (
                  <div className="bg-primary text-primary-foreground text-center py-1 text-xs font-medium">
                    MOST POPULAR
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{tier.name}</CardTitle>
                  <CardDescription>
                    <span className="text-2xl font-bold">${tier.monthlyFee}</span>/month
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Listing Fee</span>
                      <span className="text-sm font-medium">${tier.listingFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Transaction Fee</span>
                      <span className="text-sm font-medium">{tier.transactionFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Maximum Items</span>
                      <span className="text-sm font-medium">{tier.maxItems}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    {tier.features.map((feature, i) => (
                      <div key={i} className="flex items-center">
                        <div className="h-4 w-4 flex items-center justify-center mr-2 text-primary">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3 w-3"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    variant={index === 0 ? "outline" : "default"}
                    onClick={() => {
                      toast({
                        title: `${tier.name} Plan Selected`,
                        description: `You have successfully subscribed to the ${tier.name} plan.`,
                      });
                      setShowStorePlans(false);
                    }}
                  >
                    {index === 0 ? "Current Plan" : "Select Plan"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}