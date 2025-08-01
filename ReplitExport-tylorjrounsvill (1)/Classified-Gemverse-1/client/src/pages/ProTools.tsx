/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PremiumBadge } from "@/components/ui/badge-premium";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardTitle, LuxuryCardContent, LuxuryCardFooter } from "@/components/ui/luxury-card";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/use-wallet";
import { 
  BarChart, 
  Search, 
  TrendingUp, 
  BarChart4, 
  Percent, 
  ArrowUp, 
  ArrowDown, 
  ArrowRight, 
  Sparkles, 
  Loader2, 
  FileSearch, 
  DollarSign, 
  Upload, 
  ShoppingBag, 
  CalendarDays,
  ArrowBigUpDash,
  BriefcaseBusiness,
  Sparkle as SparkleIcon,
  ImagePlus,
  Scan,
  Diamond,
  Eye as EyeIcon,
  Star as StarIcon,
  MapPin,
  Star
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Define interface for marketplace analysis result
interface MarketAnalysisResult {
  platform: string;
  averagePrice: number;
  lowestPrice: number;
  highestPrice: number;
  soldCount: number;
  avgTimeToSell: number; // in days
  competitionLevel: 'Low' | 'Medium' | 'High';
  recommendedPrice: number;
  recommendedPlatform: boolean;
  similarListings: number;
  fees: {
    listingFee: number;
    finalValueFee: number | string;
    paymentProcessingFee: number | string;
    estimatedTotalFees: number;
  };
  potentialProfit: number;
  confidence: number; // 0-100
}

// Define interface for ROI calculation
interface ROICalculation {
  platform: string;
  purchasePrice: number;
  expectedSalePrice: number;
  fees: {
    listingFee: number;
    finalValueFee: number;
    paymentProcessingFee: number;
    shippingFee: number;
    otherFees: number;
    totalFees: number;
  };
  netProfit: number;
  roi: number; // percentage
  timeToSell: number; // in days
  recommendationScore: number; // 0-100
}

// Define interface for deal analysis
interface DealAnalysis {
  gemType: string;
  caratWeight: number;
  quality: string;
  askingPrice: number;
  estimatedMarketValue: number;
  priceDifference: number;
  percentageDifference: number;
  dealRating: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Overpriced';
  confidenceScore: number;
  potentialResaleValue: number;
  potentialROI: number;
  similarDeals: {
    platform: string;
    price: number;
    url: string;
    sold: boolean;
    date: string;
  }[];
  recommendation: string;
}

// Sample market analysis data
const sampleMarketAnalysis: MarketAnalysisResult[] = [
  {
    platform: "eBay",
    averagePrice: 2650,
    lowestPrice: 1999,
    highestPrice: 3500,
    soldCount: 12,
    avgTimeToSell: 8.5,
    competitionLevel: 'Medium',
    recommendedPrice: 2499,
    recommendedPlatform: true,
    similarListings: 37,
    fees: {
      listingFee: 0,
      finalValueFee: "12.55%",
      paymentProcessingFee: "2.9% + $0.30",
      estimatedTotalFees: 385
    },
    potentialProfit: 2114,
    confidence: 87
  },
  {
    platform: "Etsy",
    averagePrice: 2850,
    lowestPrice: 2200,
    highestPrice: 3900,
    soldCount: 7,
    avgTimeToSell: 14.2,
    competitionLevel: 'Low',
    recommendedPrice: 2799,
    recommendedPlatform: false,
    similarListings: 15,
    fees: {
      listingFee: 0.20,
      finalValueFee: "6.5%",
      paymentProcessingFee: "3% + $0.25",
      estimatedTotalFees: 270
    },
    potentialProfit: 2529,
    confidence: 72
  },
  {
    platform: "Ruby Lane",
    averagePrice: 3100,
    lowestPrice: 2800,
    highestPrice: 4200,
    soldCount: 4,
    avgTimeToSell: 21.5,
    competitionLevel: 'Low',
    recommendedPrice: 2999,
    recommendedPlatform: false,
    similarListings: 9,
    fees: {
      listingFee: 0,
      finalValueFee: "9.5%",
      paymentProcessingFee: "2.9% + $0.30",
      estimatedTotalFees: 360
    },
    potentialProfit: 2639,
    confidence: 65
  },
  {
    platform: "1stDibs",
    averagePrice: 3800,
    lowestPrice: 3200,
    highestPrice: 5000,
    soldCount: 3,
    avgTimeToSell: 29.7,
    competitionLevel: 'Low',
    recommendedPrice: 3599,
    recommendedPlatform: true,
    similarListings: 5,
    fees: {
      listingFee: 0,
      finalValueFee: "15%",
      paymentProcessingFee: "3%",
      estimatedTotalFees: 648
    },
    potentialProfit: 2951,
    confidence: 59
  }
];

// Sample ROI calculation
const sampleROICalculation: ROICalculation[] = [
  {
    platform: "eBay",
    purchasePrice: 1800,
    expectedSalePrice: 2499,
    fees: {
      listingFee: 0,
      finalValueFee: 313.62,
      paymentProcessingFee: 72.77,
      shippingFee: 35,
      otherFees: 15,
      totalFees: 436.39
    },
    netProfit: 262.61,
    roi: 14.59,
    timeToSell: 8.5,
    recommendationScore: 78
  },
  {
    platform: "Etsy",
    purchasePrice: 1800,
    expectedSalePrice: 2799,
    fees: {
      listingFee: 0.20,
      finalValueFee: 181.94,
      paymentProcessingFee: 84.22,
      shippingFee: 35,
      otherFees: 15,
      totalFees: 316.36
    },
    netProfit: 682.64,
    roi: 37.92,
    timeToSell: 14.2,
    recommendationScore: 85
  },
  {
    platform: "Ruby Lane",
    purchasePrice: 1800,
    expectedSalePrice: 2999,
    fees: {
      listingFee: 0,
      finalValueFee: 284.91,
      paymentProcessingFee: 87.27,
      shippingFee: 45,
      otherFees: 30,
      totalFees: 447.18
    },
    netProfit: 751.82,
    roi: 41.77,
    timeToSell: 21.5,
    recommendationScore: 73
  },
  {
    platform: "1stDibs",
    purchasePrice: 1800,
    expectedSalePrice: 3599,
    fees: {
      listingFee: 0,
      finalValueFee: 539.85,
      paymentProcessingFee: 107.97,
      shippingFee: 65,
      otherFees: 25,
      totalFees: 737.82
    },
    netProfit: 1061.18,
    roi: 58.95,
    timeToSell: 29.7,
    recommendationScore: 68
  }
];

// Sample deal analysis
const sampleDealAnalysis: DealAnalysis = {
  gemType: "Ceylon Sapphire",
  caratWeight: 2.35,
  quality: "Unheated, VS Clarity, Vivid Blue",
  askingPrice: 2200,
  estimatedMarketValue: 3450,
  priceDifference: 1250,
  percentageDifference: 36.23,
  dealRating: 'Excellent',
  confidenceScore: 89,
  potentialResaleValue: 3300,
  potentialROI: 50,
  similarDeals: [
    {
      platform: "eBay",
      price: 3275,
      url: "https://www.ebay.com/itm/sample1",
      sold: true,
      date: "2025-04-12"
    },
    {
      platform: "Ruby Lane",
      price: 3550,
      url: "https://www.rubylane.com/sample2",
      sold: true,
      date: "2025-04-05"
    },
    {
      platform: "1stDibs",
      price: 3900,
      url: "https://www.1stdibs.com/sample3",
      sold: false,
      date: "Active"
    }
  ],
  recommendation: "This is an excellent purchase opportunity with significant profit potential. The unheated Ceylon sapphire's vivid blue color commands a premium in the current market. Recommended acquisition for resale on 1stDibs or a specialized gem marketplace."
};

// Membership plan options
const membershipPlans = [
  {
    id: 'large-store',
    name: 'Large Store',
    price: 10,
    listingFee: 0.25,
    transactionFee: '1%',
    maxItems: 'Unlimited',
    features: [
      'AI Market Analyzer with Premium Accuracy',
      'AI Gemstone Analyzer - Unlimited Scans',
      'Deal Finder with Priority Alerts',
      'Advanced ROI Profit Calculator',
      'Smart Pricing with Historical Trends',
      'Bulk Upload & Management Tools',
      'Featured Store Promotion',
      'Priority Customer Support'
    ]
  },
  {
    id: 'medium-store',
    name: 'Medium Store',
    price: 5,
    listingFee: 0.50,
    transactionFee: '2%',
    maxItems: 50,
    features: [
      'AI Market Analyzer - Standard Accuracy',
      'AI Gemstone Analyzer - 25 Scans/Month',
      'Deal Finder - Standard Alerts',
      'ROI Profit Calculator',
      'Smart Pricing Suggestions',
      'Basic Store Promotion',
      'Standard Customer Support'
    ]
  },
  {
    id: 'small-store',
    name: 'Small Store',
    price: 3,
    listingFee: 0.75,
    transactionFee: '5%',
    maxItems: 25,
    features: [
      'AI Market Analyzer - Basic Accuracy',
      'AI Gemstone Analyzer - 10 Scans/Month',
      'Basic ROI Calculator',
      'Basic Store Page',
      'Email Support'
    ]
  },
  {
    id: 'booth',
    name: 'Booth',
    price: 0,
    listingFee: 1.00,
    transactionFee: '7.5%',
    maxItems: 5,
    features: [
      'Basic Listing Tools',
      'Community Forums Access',
      'Limited Customer Support'
    ]
  }
];

export default function ProTools() {
  const { toast } = useToast();
  const { address } = useWallet();
  const [activeMembership, setActiveMembership] = useState<string>("booth");
  const [marketTab, setMarketTab] = useState<string>("analyzer");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResults, setAnalysisResults] = useState<MarketAnalysisResult[] | null>(null);
  const [roiResults, setRoiResults] = useState<ROICalculation[] | null>(null);
  const [dealAnalysisResult, setDealAnalysisResult] = useState<DealAnalysis | null>(null);
  const [showFullAnalysisResults, setShowFullAnalysisResults] = useState<boolean>(false);
  const [showMarketplaceUpgradeDialog, setShowMarketplaceUpgradeDialog] = useState<boolean>(false);
  const [showAIAnalyzerUpgradeDialog, setShowAIAnalyzerUpgradeDialog] = useState<boolean>(false);
  
  // Market Analyzer Form States
  const [gemType, setGemType] = useState<string>("");
  const [caratWeight, setCaratWeight] = useState<string>("");
  const [gemQuality, setGemQuality] = useState<string>("");
  const [gemOrigin, setGemOrigin] = useState<string>("");
  const [estimatedValue, setEstimatedValue] = useState<string>("");
  const [includeEbay, setIncludeEbay] = useState<boolean>(true);
  const [includeEtsy, setIncludeEtsy] = useState<boolean>(true);
  const [includeRubyLane, setIncludeRubyLane] = useState<boolean>(true);
  const [include1stDibs, setInclude1stDibs] = useState<boolean>(true);
  
  // ROI Calculator Form States
  const [purchasePrice, setPurchasePrice] = useState<string>("");
  const [shippingCost, setShippingCost] = useState<string>("35");
  const [additionalCosts, setAdditionalCosts] = useState<string>("15");
  
  // Deal Analyzer Form States
  const [dealGemType, setDealGemType] = useState<string>("");
  const [dealCaratWeight, setDealCaratWeight] = useState<string>("");
  const [dealQuality, setDealQuality] = useState<string>("");
  const [dealAskingPrice, setDealAskingPrice] = useState<string>("");
  
  // AI Gemstone Analyzer States
  const [isAnalyzingImage, setIsAnalyzingImage] = useState<boolean>(false);
  const [colorAnalysisResult, setColorAnalysisResult] = useState<any>(null);
  
  // Handle Market Analysis
  const handleRunMarketAnalysis = () => {
    // Validate form
    if (!gemType || !caratWeight || !gemQuality) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields to run the analysis.",
        variant: "destructive"
      });
      return;
    }
    
    if (activeMembership === "booth") {
      setShowMarketplaceUpgradeDialog(true);
      return;
    }
    
    setIsAnalyzing(true);
    
    // Simulate API call with delay
    setTimeout(() => {
      setAnalysisResults(sampleMarketAnalysis);
      setIsAnalyzing(false);
      
      toast({
        title: "Market Analysis Complete",
        description: "We found data across 4 platforms for your gemstone.",
      });
    }, 2500);
  };
  
  // Handle ROI Calculation
  const handleCalculateROI = () => {
    // Validate form
    if (!gemType || !caratWeight || !gemQuality || !purchasePrice) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields to calculate ROI.",
        variant: "destructive"
      });
      return;
    }
    
    if (activeMembership === "booth") {
      setShowMarketplaceUpgradeDialog(true);
      return;
    }
    
    setIsAnalyzing(true);
    
    // Simulate API call with delay
    setTimeout(() => {
      setRoiResults(sampleROICalculation);
      setIsAnalyzing(false);
      
      toast({
        title: "ROI Calculation Complete",
        description: "Here's your potential return on investment.",
      });
    }, 2500);
  };
  
  // Handle Deal Analysis
  const handleRunDealAnalysis = () => {
    // Validate form
    if (!dealGemType || !dealCaratWeight || !dealQuality || !dealAskingPrice) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields to analyze this deal.",
        variant: "destructive"
      });
      return;
    }
    
    if (activeMembership === "booth" || activeMembership === "small-store") {
      setShowMarketplaceUpgradeDialog(true);
      return;
    }
    
    setIsAnalyzing(true);
    
    // Simulate API call with delay
    setTimeout(() => {
      setDealAnalysisResult(sampleDealAnalysis);
      setIsAnalyzing(false);
      
      toast({
        title: "Deal Analysis Complete",
        description: "We've analyzed this purchase opportunity.",
      });
    }, 2500);
  };
  
  // Handle AI Gemstone Analysis
  const handleAnalyzeGemstone = () => {
    if (activeMembership === "booth") {
      setShowAIAnalyzerUpgradeDialog(true);
      return;
    }
    
    setIsAnalyzingImage(true);
    
    // Simulate API call with delay
    setTimeout(() => {
      setColorAnalysisResult({
        colorGrade: "Vivid Blue (GIA)",
        clarity: "VS1-VS2",
        estimatedOrigin: "Ceylon (Sri Lanka)",
        treatmentDetection: "Likely Unheated",
        confidence: 87,
        recommendations: "This appears to be a fine quality Ceylon sapphire with excellent color saturation. The absence of color zoning and specific inclusion patterns suggests this is an unheated stone, which significantly increases its value. Recommended to obtain a professional laboratory certification to confirm unheated status."
      });
      
      setIsAnalyzingImage(false);
      
      toast({
        title: "Gemstone Analysis Complete",
        description: "We've analyzed your gemstone image.",
      });
    }, 3000);
  };
  
  // Handle Membership Upgrade
  const handleUpgradeMembership = (planId: string) => {
    setActiveMembership(planId);
    setShowMarketplaceUpgradeDialog(false);
    setShowAIAnalyzerUpgradeDialog(false);
    
    toast({
      title: "Membership Updated",
      description: `Your account has been upgraded to the ${membershipPlans.find(p => p.id === planId)?.name} plan.`,
    });
  };
  
  // Get current membership details
  const currentMembership = membershipPlans.find(plan => plan.id === activeMembership);
  
  // Handle reset forms
  const handleResetForms = () => {
    setGemType("");
    setCaratWeight("");
    setGemQuality("");
    setGemOrigin("");
    setEstimatedValue("");
    setPurchasePrice("");
    setShippingCost("35");
    setAdditionalCosts("15");
    setDealGemType("");
    setDealCaratWeight("");
    setDealQuality("");
    setDealAskingPrice("");
    setAnalysisResults(null);
    setRoiResults(null);
    setDealAnalysisResult(null);
    setColorAnalysisResult(null);
  };

  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <div className="flex items-center">
            <h1 className="text-3xl font-bold">Pro Tools</h1>
            <PremiumBadge variant="premium" className="ml-3">
              {currentMembership?.name || "Free"}
            </PremiumBadge>
          </div>
          <p className="text-muted-foreground mt-1">
            Advanced analysis and pricing tools for gemstone professionals
          </p>
        </div>
        
        <Button 
          variant="outline" 
          onClick={() => setShowMarketplaceUpgradeDialog(true)}
          className="mt-4 sm:mt-0 border-primary/50 text-primary hover:bg-primary/10"
        >
          <SparkleIcon className="w-4 h-4 mr-2" />
          Upgrade Membership
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="marketplace" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="marketplace">
                <BarChart4 className="w-4 h-4 mr-2" />
                Market Analysis Tools
              </TabsTrigger>
              <TabsTrigger value="ai-analyzer">
                <Scan className="w-4 h-4 mr-2" />
                AI Gemstone Analyzer
              </TabsTrigger>
            </TabsList>
            
            {/* Marketplace Analysis Tools */}
            <TabsContent value="marketplace" className="space-y-6">
              <Tabs value={marketTab} onValueChange={setMarketTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="analyzer">
                    <Search className="w-4 h-4 mr-2" />
                    Market Analyzer
                  </TabsTrigger>
                  <TabsTrigger value="roi">
                    <BarChart className="w-4 h-4 mr-2" />
                    ROI Calculator
                  </TabsTrigger>
                  <TabsTrigger value="deals">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Deal Analyzer
                  </TabsTrigger>
                </TabsList>
                
                {/* Market Analyzer Tab */}
                <TabsContent value="analyzer" className="space-y-6 pt-6">
                  <LuxuryCard>
                    <LuxuryCardHeader>
                      <LuxuryCardTitle>
                        <div className="flex items-center">
                          <FileSearch className="w-5 h-5 mr-2 text-primary" />
                          AI Marketplace Analyzer
                        </div>
                      </LuxuryCardTitle>
                      <p className="text-sm text-muted-foreground">
                        Scan eBay, Etsy, and other marketplaces for similar sold items
                      </p>
                    </LuxuryCardHeader>
                    
                    <LuxuryCardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="gemType">Gemstone Type*</Label>
                            <Input 
                              id="gemType" 
                              placeholder="e.g. Sapphire, Ruby, Emerald" 
                              value={gemType}
                              onChange={(e) => setGemType(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="caratWeight">Carat Weight*</Label>
                            <Input 
                              id="caratWeight" 
                              placeholder="e.g. 1.25" 
                              type="number"
                              step="0.01"
                              min="0.01"
                              value={caratWeight}
                              onChange={(e) => setCaratWeight(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="gemQuality">Quality Description*</Label>
                            <Input 
                              id="gemQuality" 
                              placeholder="e.g. VS clarity, vivid blue, unheated" 
                              value={gemQuality}
                              onChange={(e) => setGemQuality(e.target.value)}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="gemOrigin">Origin (if known)</Label>
                            <Input 
                              id="gemOrigin" 
                              placeholder="e.g. Ceylon, Burma, Colombia" 
                              value={gemOrigin}
                              onChange={(e) => setGemOrigin(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="estimatedValue">Estimated Value ($)</Label>
                            <Input 
                              id="estimatedValue" 
                              placeholder="e.g. 2500" 
                              type="number"
                              value={estimatedValue}
                              onChange={(e) => setEstimatedValue(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="mb-2 block">Include Platforms</Label>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="include-ebay" 
                                  checked={includeEbay}
                                  onCheckedChange={setIncludeEbay}
                                />
                                <Label htmlFor="include-ebay">eBay</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="include-etsy" 
                                  checked={includeEtsy}
                                  onCheckedChange={setIncludeEtsy}
                                />
                                <Label htmlFor="include-etsy">Etsy</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="include-rubylane"
                                  checked={includeRubyLane}
                                  onCheckedChange={setIncludeRubyLane}
                                />
                                <Label htmlFor="include-rubylane">Ruby Lane</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="include-1stdibs"
                                  checked={include1stDibs}
                                  onCheckedChange={setInclude1stDibs}
                                />
                                <Label htmlFor="include-1stdibs">1stDibs</Label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </LuxuryCardContent>
                    
                    <LuxuryCardFooter className="flex justify-between">
                      <Button 
                        variant="outline"
                        onClick={handleResetForms}
                        disabled={isAnalyzing}
                      >
                        Reset
                      </Button>
                      <Button
                        onClick={handleRunMarketAnalysis}
                        disabled={isAnalyzing}
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Search className="mr-2 h-4 w-4" />
                            Run Market Analysis
                          </>
                        )}
                      </Button>
                    </LuxuryCardFooter>
                  </LuxuryCard>
                  
                  {/* Market Analysis Results */}
                  {analysisResults && (
                    <LuxuryCard variant="premium">
                      <LuxuryCardHeader>
                        <LuxuryCardTitle>
                          <div className="flex items-center">
                            <BarChart4 className="w-5 h-5 mr-2 text-primary" />
                            Market Analysis Results
                          </div>
                        </LuxuryCardTitle>
                        <p className="text-sm text-muted-foreground">
                          {gemType} {caratWeight}ct, {gemQuality} {gemOrigin ? `from ${gemOrigin}` : ''}
                        </p>
                      </LuxuryCardHeader>
                      
                      <LuxuryCardContent>
                        <div className="space-y-6">
                          {/* Summary Cards */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Best Platform</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="flex justify-between items-center">
                                  <div>
                                    <p className="text-2xl font-semibold">{
                                      analysisResults.sort((a, b) => b.potentialProfit - a.potentialProfit)[0].platform
                                    }</p>
                                    <p className="text-xs text-muted-foreground">Highest potential profit</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-xl font-semibold text-primary">${
                                      analysisResults.sort((a, b) => b.potentialProfit - a.potentialProfit)[0].potentialProfit.toLocaleString()
                                    }</p>
                                    <p className="text-xs text-muted-foreground">Est. net profit</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Price Range</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <p className="text-sm">Lowest</p>
                                    <p className="text-sm font-medium">${
                                      Math.min(...analysisResults.map(r => r.lowestPrice)).toLocaleString()
                                    }</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="text-sm">Average</p>
                                    <p className="text-sm font-medium">${
                                      Math.round(
                                        analysisResults.reduce((sum, r) => sum + r.averagePrice, 0) / analysisResults.length
                                      ).toLocaleString()
                                    }</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="text-sm">Highest</p>
                                    <p className="text-sm font-medium">${
                                      Math.max(...analysisResults.map(r => r.highestPrice)).toLocaleString()
                                    }</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Recommended Price</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-1">
                                  <p className="text-2xl font-semibold text-primary">${
                                    analysisResults.sort((a, b) => b.confidence - a.confidence)[0].recommendedPrice.toLocaleString()
                                  }</p>
                                  <div className="flex justify-between items-center">
                                    <p className="text-xs text-muted-foreground">Confidence level</p>
                                    <Badge variant="outline" className="text-xs">{
                                      analysisResults.sort((a, b) => b.confidence - a.confidence)[0].confidence
                                    }%</Badge>
                                  </div>
                                  <Progress 
                                    value={analysisResults.sort((a, b) => b.confidence - a.confidence)[0].confidence} 
                                    className="h-1 mt-1" 
                                  />
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {/* Platform Comparison Table */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3">Platform Comparison</h3>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Platform</TableHead>
                                    <TableHead>Avg. Price</TableHead>
                                    <TableHead>Recommended Price</TableHead>
                                    <TableHead>Fees</TableHead>
                                    <TableHead>Potential Profit</TableHead>
                                    <TableHead>Competition</TableHead>
                                    <TableHead>Time to Sell</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {analysisResults.map((result, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-medium">
                                        <div className="flex items-center">
                                          {result.recommendedPlatform && (
                                            <Badge variant="premium" className="mr-2 h-1.5 w-1.5 rounded-full" />
                                          )}
                                          {result.platform}
                                        </div>
                                      </TableCell>
                                      <TableCell>${result.averagePrice.toLocaleString()}</TableCell>
                                      <TableCell>${result.recommendedPrice.toLocaleString()}</TableCell>
                                      <TableCell>~${result.fees.estimatedTotalFees.toLocaleString()}</TableCell>
                                      <TableCell>
                                        <div className="font-medium text-primary">
                                          ${result.potentialProfit.toLocaleString()}
                                        </div>
                                      </TableCell>
                                      <TableCell>
                                        <Badge variant={
                                          result.competitionLevel === 'Low' ? 'outline' :
                                          result.competitionLevel === 'Medium' ? 'secondary' : 'default'
                                        }>
                                          {result.competitionLevel}
                                        </Badge>
                                      </TableCell>
                                      <TableCell>{result.avgTimeToSell} days</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                          
                          {/* View Full Analysis Button */}
                          <div className="text-center">
                            <Button 
                              variant="outline" 
                              onClick={() => setShowFullAnalysisResults(!showFullAnalysisResults)}
                              className="border-primary/30 hover:border-primary/60"
                            >
                              {showFullAnalysisResults ? "Hide" : "View"} Detailed Analysis
                              {showFullAnalysisResults ? (
                                <ArrowUp className="ml-2 h-4 w-4" />
                              ) : (
                                <ArrowDown className="ml-2 h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </LuxuryCardContent>
                    </LuxuryCard>
                  )}
                </TabsContent>
                
                {/* ROI Calculator Tab */}
                <TabsContent value="roi" className="space-y-6 pt-6">
                  <LuxuryCard>
                    <LuxuryCardHeader>
                      <LuxuryCardTitle>
                        <div className="flex items-center">
                          <Percent className="w-5 h-5 mr-2 text-primary" />
                          ROI Profit Calculator
                        </div>
                      </LuxuryCardTitle>
                      <p className="text-sm text-muted-foreground">
                        Calculate your potential return on investment
                      </p>
                    </LuxuryCardHeader>
                    
                    <LuxuryCardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column - Gem Info */}
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="roi-gemType">Gemstone Type*</Label>
                            <Input 
                              id="roi-gemType" 
                              placeholder="e.g. Sapphire, Ruby, Emerald" 
                              value={gemType}
                              onChange={(e) => setGemType(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="roi-caratWeight">Carat Weight*</Label>
                            <Input 
                              id="roi-caratWeight" 
                              placeholder="e.g. 1.25" 
                              type="number"
                              step="0.01"
                              min="0.01"
                              value={caratWeight}
                              onChange={(e) => setCaratWeight(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="roi-gemQuality">Quality Description*</Label>
                            <Input 
                              id="roi-gemQuality" 
                              placeholder="e.g. VS clarity, vivid blue, unheated" 
                              value={gemQuality}
                              onChange={(e) => setGemQuality(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="roi-gemOrigin">Origin (if known)</Label>
                            <Input 
                              id="roi-gemOrigin" 
                              placeholder="e.g. Ceylon, Burma, Colombia" 
                              value={gemOrigin}
                              onChange={(e) => setGemOrigin(e.target.value)}
                            />
                          </div>
                        </div>
                        
                        {/* Right Column - Cost Info */}
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="roi-purchasePrice">Purchase Price ($)*</Label>
                            <Input 
                              id="roi-purchasePrice" 
                              placeholder="e.g. 1800" 
                              type="number"
                              step="0.01"
                              min="0.01"
                              value={purchasePrice}
                              onChange={(e) => setPurchasePrice(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="roi-shippingCost">Shipping Costs ($)</Label>
                            <Input 
                              id="roi-shippingCost" 
                              placeholder="e.g. 35" 
                              type="number"
                              step="0.01"
                              min="0"
                              value={shippingCost}
                              onChange={(e) => setShippingCost(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="roi-additionalCosts">Additional Costs ($)</Label>
                            <Input 
                              id="roi-additionalCosts" 
                              placeholder="e.g. 15" 
                              type="number"
                              step="0.01"
                              min="0"
                              value={additionalCosts}
                              onChange={(e) => setAdditionalCosts(e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">
                              Packaging, photography, processing, etc.
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="mb-2 block">Include Platforms</Label>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="roi-include-ebay" 
                                  checked={includeEbay}
                                  onCheckedChange={setIncludeEbay}
                                />
                                <Label htmlFor="roi-include-ebay">eBay</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="roi-include-etsy" 
                                  checked={includeEtsy}
                                  onCheckedChange={setIncludeEtsy}
                                />
                                <Label htmlFor="roi-include-etsy">Etsy</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="roi-include-rubylane"
                                  checked={includeRubyLane}
                                  onCheckedChange={setIncludeRubyLane}
                                />
                                <Label htmlFor="roi-include-rubylane">Ruby Lane</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch 
                                  id="roi-include-1stdibs"
                                  checked={include1stDibs}
                                  onCheckedChange={setInclude1stDibs}
                                />
                                <Label htmlFor="roi-include-1stdibs">1stDibs</Label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </LuxuryCardContent>
                    
                    <LuxuryCardFooter className="flex justify-between">
                      <Button 
                        variant="outline"
                        onClick={handleResetForms}
                        disabled={isAnalyzing}
                      >
                        Reset
                      </Button>
                      <Button
                        onClick={handleCalculateROI}
                        disabled={isAnalyzing}
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Calculating...
                          </>
                        ) : (
                          <>
                            <BarChart className="mr-2 h-4 w-4" />
                            Calculate ROI
                          </>
                        )}
                      </Button>
                    </LuxuryCardFooter>
                  </LuxuryCard>
                  
                  {/* ROI Results */}
                  {roiResults && (
                    <LuxuryCard variant="premium">
                      <LuxuryCardHeader>
                        <LuxuryCardTitle>
                          <div className="flex items-center">
                            <DollarSign className="w-5 h-5 mr-2 text-primary" />
                            ROI Analysis Results
                          </div>
                        </LuxuryCardTitle>
                        <p className="text-sm text-muted-foreground">
                          Based on your purchase price of ${Number(purchasePrice).toLocaleString()} for a {gemType} {caratWeight}ct
                        </p>
                      </LuxuryCardHeader>
                      
                      <LuxuryCardContent>
                        <div className="space-y-6">
                          {/* Summary Cards */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Best Platform</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="flex justify-between items-center">
                                  <div>
                                    <p className="text-2xl font-semibold">{
                                      roiResults.sort((a, b) => b.roi - a.roi)[0].platform
                                    }</p>
                                    <p className="text-xs text-muted-foreground">Highest ROI platform</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-xl font-semibold text-primary">{
                                      roiResults.sort((a, b) => b.roi - a.roi)[0].roi.toFixed(1)
                                    }%</p>
                                    <p className="text-xs text-muted-foreground">Return on investment</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Highest Profit</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  <p className="text-2xl font-semibold">${
                                    roiResults.sort((a, b) => b.netProfit - a.netProfit)[0].netProfit.toFixed(2)
                                  }</p>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>Platform</span>
                                    <span className="font-medium">{
                                      roiResults.sort((a, b) => b.netProfit - a.netProfit)[0].platform
                                    }</span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>Sale Price</span>
                                    <span className="font-medium">${
                                      roiResults.sort((a, b) => b.netProfit - a.netProfit)[0].expectedSalePrice
                                    }</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-muted/50 border-primary/20">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-muted-foreground">Fastest Sale</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2">
                                  <p className="text-2xl font-semibold">{
                                    roiResults.sort((a, b) => a.timeToSell - b.timeToSell)[0].timeToSell.toFixed(1)
                                  } days</p>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>Platform</span>
                                    <span className="font-medium">{
                                      roiResults.sort((a, b) => a.timeToSell - b.timeToSell)[0].platform
                                    }</span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>ROI</span>
                                    <span className="font-medium">{
                                      roiResults.sort((a, b) => a.timeToSell - b.timeToSell)[0].roi.toFixed(1)
                                    }%</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {/* Platform Comparison Table */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3">Platform ROI Comparison</h3>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Platform</TableHead>
                                    <TableHead>Sale Price</TableHead>
                                    <TableHead>Total Fees</TableHead>
                                    <TableHead>Net Profit</TableHead>
                                    <TableHead>ROI</TableHead>
                                    <TableHead>Time to Sell</TableHead>
                                    <TableHead>Score</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {roiResults.map((result, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-medium">
                                        {result.platform}
                                      </TableCell>
                                      <TableCell>${result.expectedSalePrice.toLocaleString()}</TableCell>
                                      <TableCell>${result.fees.totalFees.toFixed(2)}</TableCell>
                                      <TableCell>
                                        <div className="font-medium text-primary">
                                          ${result.netProfit.toFixed(2)}
                                        </div>
                                      </TableCell>
                                      <TableCell>
                                        <Badge variant={
                                          result.roi > 30 ? 'premium' :
                                          result.roi > 15 ? 'secondary' : 'default'
                                        }>
                                          {result.roi.toFixed(1)}%
                                        </Badge>
                                      </TableCell>
                                      <TableCell>{result.timeToSell.toFixed(1)} days</TableCell>
                                      <TableCell>
                                        <div className="flex items-center">
                                          <Progress 
                                            value={result.recommendationScore} 
                                            className="h-2 w-12 mr-2" 
                                          />
                                          <span>{result.recommendationScore}</span>
                                        </div>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                          
                          {/* Detailed Fee Breakdown */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3">Fee Breakdown</h3>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Platform</TableHead>
                                    <TableHead>Listing Fee</TableHead>
                                    <TableHead>Final Value</TableHead>
                                    <TableHead>Payment Processing</TableHead>
                                    <TableHead>Shipping</TableHead>
                                    <TableHead>Other</TableHead>
                                    <TableHead>Total Fees</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {roiResults.map((result, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-medium">
                                        {result.platform}
                                      </TableCell>
                                      <TableCell>${result.fees.listingFee.toFixed(2)}</TableCell>
                                      <TableCell>${result.fees.finalValueFee.toFixed(2)}</TableCell>
                                      <TableCell>${result.fees.paymentProcessingFee.toFixed(2)}</TableCell>
                                      <TableCell>${result.fees.shippingFee.toFixed(2)}</TableCell>
                                      <TableCell>${result.fees.otherFees.toFixed(2)}</TableCell>
                                      <TableCell className="font-medium">${result.fees.totalFees.toFixed(2)}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </div>
                      </LuxuryCardContent>
                    </LuxuryCard>
                  )}
                </TabsContent>
                
                {/* Deal Analyzer Tab */}
                <TabsContent value="deals" className="space-y-6 pt-6">
                  <LuxuryCard>
                    <LuxuryCardHeader>
                      <LuxuryCardTitle>
                        <div className="flex items-center">
                          <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                          Deal Analyzer
                        </div>
                      </LuxuryCardTitle>
                      <p className="text-sm text-muted-foreground">
                        Evaluate purchase opportunities and potential profitability
                      </p>
                    </LuxuryCardHeader>
                    
                    <LuxuryCardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="deal-gemType">Gemstone Type*</Label>
                            <Input 
                              id="deal-gemType" 
                              placeholder="e.g. Ceylon Sapphire, Burma Ruby" 
                              value={dealGemType}
                              onChange={(e) => setDealGemType(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="deal-caratWeight">Carat Weight*</Label>
                            <Input 
                              id="deal-caratWeight" 
                              placeholder="e.g. 1.25" 
                              type="number"
                              step="0.01"
                              min="0.01"
                              value={dealCaratWeight}
                              onChange={(e) => setDealCaratWeight(e.target.value)}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="deal-quality">Quality Description*</Label>
                            <Input 
                              id="deal-quality" 
                              placeholder="e.g. Unheated, VS clarity, vivid blue" 
                              value={dealQuality}
                              onChange={(e) => setDealQuality(e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="deal-askingPrice">Asking Price ($)*</Label>
                            <Input 
                              id="deal-askingPrice" 
                              placeholder="e.g. 2200" 
                              type="number"
                              step="0.01"
                              min="0.01"
                              value={dealAskingPrice}
                              onChange={(e) => setDealAskingPrice(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </LuxuryCardContent>
                    
                    <LuxuryCardFooter className="flex justify-between">
                      <Button 
                        variant="outline"
                        onClick={handleResetForms}
                        disabled={isAnalyzing}
                      >
                        Reset
                      </Button>
                      <Button
                        onClick={handleRunDealAnalysis}
                        disabled={isAnalyzing}
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <TrendingUp className="mr-2 h-4 w-4" />
                            Analyze Deal
                          </>
                        )}
                      </Button>
                    </LuxuryCardFooter>
                  </LuxuryCard>
                  
                  {/* Deal Analysis Results */}
                  {dealAnalysisResult && (
                    <LuxuryCard variant="premium">
                      <LuxuryCardHeader>
                        <LuxuryCardTitle>
                          <div className="flex items-center">
                            <ArrowBigUpDash className="w-5 h-5 mr-2 text-primary" />
                            Deal Analysis Results
                          </div>
                        </LuxuryCardTitle>
                        <p className="text-sm text-muted-foreground">
                          {dealAnalysisResult.gemType} {dealAnalysisResult.caratWeight}ct, {dealAnalysisResult.quality}
                        </p>
                      </LuxuryCardHeader>
                      
                      <LuxuryCardContent>
                        <div className="space-y-6">
                          {/* Deal Rating Card */}
                          <div className="relative overflow-hidden">
                            <Card className={`
                              ${dealAnalysisResult.dealRating === 'Excellent' ? 'border-primary bg-primary/5' : 
                                dealAnalysisResult.dealRating === 'Good' ? 'border-blue-400 bg-blue-500/5' :
                                dealAnalysisResult.dealRating === 'Fair' ? 'border-yellow-400 bg-yellow-500/5' :
                                dealAnalysisResult.dealRating === 'Poor' ? 'border-orange-400 bg-orange-500/5' :
                                'border-red-400 bg-red-500/5'
                              }
                            `}>
                              <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                  <span>Deal Rating</span>
                                  <Badge className={`
                                    ${dealAnalysisResult.dealRating === 'Excellent' ? 'bg-primary' : 
                                      dealAnalysisResult.dealRating === 'Good' ? 'bg-blue-500' :
                                      dealAnalysisResult.dealRating === 'Fair' ? 'bg-yellow-500' :
                                      dealAnalysisResult.dealRating === 'Poor' ? 'bg-orange-500' :
                                      'bg-red-500'
                                    }
                                  `}>
                                    {dealAnalysisResult.dealRating}
                                  </Badge>
                                </CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Asking Price</span>
                                      <span className="font-medium">${dealAnalysisResult.askingPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Market Value</span>
                                      <span className="font-medium">${dealAnalysisResult.estimatedMarketValue.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Discount</span>
                                      <span className="font-medium text-emerald-500">
                                        ${dealAnalysisResult.priceDifference.toLocaleString()} ({dealAnalysisResult.percentageDifference.toFixed(1)}%)
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Confidence</span>
                                      <div className="flex items-center">
                                        <Progress 
                                          value={dealAnalysisResult.confidenceScore} 
                                          className="h-2 w-24 mr-2" 
                                        />
                                        <span>{dealAnalysisResult.confidenceScore}%</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Potential Resale</span>
                                      <span className="font-medium">${dealAnalysisResult.potentialResaleValue.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Potential ROI</span>
                                      <span className="font-medium text-primary">{dealAnalysisResult.potentialROI}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-muted-foreground">Similar Listings</span>
                                      <span className="font-medium">{dealAnalysisResult.similarDeals.length}</span>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            {dealAnalysisResult.dealRating === 'Excellent' && (
                              <div className="absolute -top-4 -right-4 h-24 w-24 bg-primary/60 opacity-10 rounded-full blur-xl"></div>
                            )}
                          </div>
                          
                          {/* Recommendation */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3">Analysis & Recommendation</h3>
                            <Card className="bg-muted/30">
                              <CardContent className="pt-6">
                                <p className="text-muted-foreground">
                                  {dealAnalysisResult.recommendation}
                                </p>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {/* Similar Listings */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3">Similar Market Listings</h3>
                            <div className="space-y-3">
                              {dealAnalysisResult.similarDeals.map((deal, index) => (
                                <div key={index} className="flex justify-between items-center p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                                  <div className="flex items-center">
                                    <div className={`h-2 w-2 rounded-full ${deal.sold ? 'bg-emerald-500' : 'bg-blue-500'} mr-3`} />
                                    <div>
                                      <p className="text-sm font-medium">{deal.platform}</p>
                                      <p className="text-xs text-muted-foreground">{deal.sold ? 'Sold on ' : 'Listed'} {deal.date}</p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-medium">${deal.price.toLocaleString()}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {deal.price > dealAnalysisResult.askingPrice 
                                        ? `${((deal.price - dealAnalysisResult.askingPrice) / dealAnalysisResult.askingPrice * 100).toFixed(1)}% higher` 
                                        : `${((dealAnalysisResult.askingPrice - deal.price) / dealAnalysisResult.askingPrice * 100).toFixed(1)}% lower`
                                      }
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </LuxuryCardContent>
                      
                      <LuxuryCardFooter>
                        <p className="text-xs text-muted-foreground w-full text-center">
                          Based on real-time market data and recent transactions as of May 19, 2025.
                          <br />Analysis is for informational purposes only and not a guarantee of investment performance.
                        </p>
                      </LuxuryCardFooter>
                    </LuxuryCard>
                  )}
                </TabsContent>
              </Tabs>
            </TabsContent>
            
            {/* AI Gemstone Analyzer Tab */}
            <TabsContent value="ai-analyzer" className="space-y-6">
              <LuxuryCard>
                <LuxuryCardHeader>
                  <LuxuryCardTitle>
                    <div className="flex items-center">
                      <Scan className="w-5 h-5 mr-2 text-primary" />
                      AI Gemstone Analyzer
                    </div>
                  </LuxuryCardTitle>
                  <p className="text-sm text-muted-foreground">
                    Upload gemstone photos for automatic analysis and grading
                  </p>
                </LuxuryCardHeader>
                
                <LuxuryCardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="aspect-video border-2 border-dashed border-muted rounded-md flex flex-col items-center justify-center text-muted-foreground">
                        <ImagePlus className="h-10 w-10 mb-2" />
                        <p className="text-sm">Drag and drop gemstone photos here</p>
                        <p className="text-xs">or</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          Select Files
                        </Button>
                        <p className="text-xs mt-2">
                          Upload 2-4 images from different angles (max 5MB each)
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2">
                        <div className="aspect-square border border-primary/30 rounded-md overflow-hidden">
                          <img 
                            src="https://www.gemsociety.org/wp-content/uploads/2013/09/Blue-Sapphire.jpg" 
                            alt="Sample Sapphire" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="aspect-square bg-muted/30 border border-dashed rounded-md flex items-center justify-center text-xs text-muted-foreground">
                          + Add Photo
                        </div>
                        <div className="aspect-square bg-muted/30 border border-dashed rounded-md flex items-center justify-center text-xs text-muted-foreground">
                          + Add Photo
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="ai-gemType">Gemstone Type (Optional)</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select or let AI detect" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sapphire">Sapphire</SelectItem>
                            <SelectItem value="ruby">Ruby</SelectItem>
                            <SelectItem value="emerald">Emerald</SelectItem>
                            <SelectItem value="diamond">Diamond</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          If known, specifying type increases accuracy
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h3 className="text-md font-medium">Analysis Options</h3>
                        <p className="text-sm text-muted-foreground">Select which aspects to analyze</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch id="analyze-color" defaultChecked />
                            <Label htmlFor="analyze-color">Color Grade</Label>
                          </div>
                          <Badge variant="outline" className="text-xs">Premium</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch id="analyze-clarity" defaultChecked />
                            <Label htmlFor="analyze-clarity">Clarity Estimation</Label>
                          </div>
                          <Badge variant="outline" className="text-xs">Premium</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch id="analyze-origin" defaultChecked />
                            <Label htmlFor="analyze-origin">Origin Probability</Label>
                          </div>
                          <Badge variant="outline" className="text-xs">Premium</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch id="analyze-treatment" defaultChecked />
                            <Label htmlFor="analyze-treatment">Treatment Detection</Label>
                          </div>
                          <Badge variant="outline" className="text-xs">Premium</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch id="analyze-value" defaultChecked />
                            <Label htmlFor="analyze-value">Value Estimation</Label>
                          </div>
                          <Badge variant="outline" className="text-xs">Premium</Badge>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="rounded-md bg-muted/40 p-3 text-xs">
                        <p className="font-medium mb-2">Important Disclaimer:</p>
                        <p className="text-muted-foreground">
                          AI analysis provides preliminary assessments only and is not a substitute for professional 
                          gemological laboratory certification. Results should be verified by qualified gemologists. 
                          All estimates are approximate with varying degrees of confidence.
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch id="accept-disclaimer" />
                        <Label htmlFor="accept-disclaimer" className="text-xs">
                          I understand and accept the disclaimer
                        </Label>
                      </div>
                    </div>
                  </div>
                </LuxuryCardContent>
                
                <LuxuryCardFooter className="flex justify-between">
                  <p className="text-xs text-muted-foreground">
                    {currentMembership?.id === 'large-store' ? 'Unlimited scans available' : 
                      currentMembership?.id === 'medium-store' ? '25 scans remaining this month' : 
                      currentMembership?.id === 'small-store' ? '10 scans remaining this month' : 
                      'Upgrade for AI analysis'}
                  </p>
                  <Button
                    onClick={handleAnalyzeGemstone}
                    disabled={isAnalyzingImage}
                  >
                    {isAnalyzingImage ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Scan className="mr-2 h-4 w-4" />
                        Analyze Gemstone
                      </>
                    )}
                  </Button>
                </LuxuryCardFooter>
              </LuxuryCard>
              
              {/* AI Analysis Results */}
              {colorAnalysisResult && (
                <LuxuryCard variant="premium">
                  <LuxuryCardHeader>
                    <LuxuryCardTitle>
                      <div className="flex items-center">
                        <Sparkles className="w-5 h-5 mr-2 text-primary" />
                        AI Analysis Results
                      </div>
                    </LuxuryCardTitle>
                    <p className="text-sm text-muted-foreground">
                      Analysis based on 1 uploaded image
                    </p>
                  </LuxuryCardHeader>
                  
                  <LuxuryCardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-1">
                        <div className="aspect-square rounded-md overflow-hidden mb-3">
                          <img 
                            src="https://www.gemsociety.org/wp-content/uploads/2013/09/Blue-Sapphire.jpg" 
                            alt="Sample Sapphire" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Card className="bg-muted/30">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm flex items-center">
                              <Diamond className="h-4 w-4 mr-2 text-primary" />
                              Identified As
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex justify-between items-center">
                              <p className="text-sm text-muted-foreground">Type</p>
                              <p className="font-medium">Sapphire</p>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <p className="text-sm text-muted-foreground">Confidence</p>
                              <p className="font-medium">98%</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <div className="md:col-span-2 space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Card className="bg-muted/30">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm flex items-center">
                                <EyeIcon className="h-4 w-4 mr-2 text-primary" />
                                Color Grade
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="font-medium text-lg">{colorAnalysisResult.colorGrade}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Intense blue with high saturation, typical of fine Ceylon sapphires
                              </p>
                            </CardContent>
                          </Card>
                          
                          <Card className="bg-muted/30">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm flex items-center">
                                <StarIcon className="h-4 w-4 mr-2 text-primary" />
                                Clarity
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="font-medium text-lg">{colorAnalysisResult.clarity}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Minor inclusions visible under magnification, eye-clean appearance
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <Card className="bg-muted/30">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm flex items-center">
                                <MapPin className="h-4 w-4 mr-2 text-primary" />
                                Estimated Origin
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="font-medium text-lg">{colorAnalysisResult.estimatedOrigin}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Color and inclusion patterns consistent with Ceylon sapphires
                              </p>
                            </CardContent>
                          </Card>
                          
                          <Card className="bg-muted/30">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm flex items-center">
                                <FileSearch className="h-4 w-4 mr-2 text-primary" />
                                Treatment
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="font-medium text-lg">{colorAnalysisResult.treatmentDetection}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Natural color zoning and inclusion patterns suggest unheated material
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                        
                        <Card className="bg-muted/30">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm">
                              Analysis & Recommendations
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              {colorAnalysisResult.recommendations}
                            </p>
                          </CardContent>
                        </Card>
                        
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-muted-foreground">Analysis Confidence</p>
                            <Badge variant="outline" className="text-xs">{colorAnalysisResult.confidence}%</Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <ShoppingBag className="mr-2 h-3 w-3" />
                              Compare to Market
                            </Button>
                            <Button variant="outline" size="sm">
                              Export PDF
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </LuxuryCardContent>
                  
                  <LuxuryCardFooter>
                    <p className="text-xs text-muted-foreground w-full text-center">
                      This analysis is preliminary and for informational purposes only. For investment or certification 
                      purposes, please consult with a professional gemological laboratory.
                    </p>
                  </LuxuryCardFooter>
                </LuxuryCard>
              )}
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Right Sidebar Membership */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-muted/50 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BriefcaseBusiness className="h-5 w-5 mr-2 text-primary" />
                Current Membership
              </CardTitle>
              <CardDescription>
                {currentMembership?.name || "Free Tier"} Plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <p className="text-sm">Monthly Fee</p>
                  <p className="font-medium">${currentMembership?.price || 0}/mo</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm">Listing Fee</p>
                  <p className="font-medium">${currentMembership?.listingFee || 0}/item</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm">Transaction Fee</p>
                  <p className="font-medium">{currentMembership?.transactionFee || "7.5%"}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm">Maximum Items</p>
                  <p className="font-medium">{currentMembership?.maxItems || 5}</p>
                </div>
                
                <Separator className="my-2" />
                
                <div className="flex justify-between items-center">
                  <p className="text-sm">Next Billing Date</p>
                  <p className="font-medium">June 19, 2025</p>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full mt-4"
                onClick={() => setShowMarketplaceUpgradeDialog(true)}
              >
                <SparkleIcon className="h-4 w-4 mr-2" />
                Upgrade Membership
              </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-muted/50 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CalendarDays className="h-5 w-5 mr-2 text-primary" />
                Usage Summary
              </CardTitle>
              <CardDescription>
                Current billing period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm">Market Analysis</p>
                    <p className="text-sm">{
                      currentMembership?.id === 'large-store' ? 'Unlimited' : '18/50'
                    }</p>
                  </div>
                  <Progress 
                    value={currentMembership?.id === 'large-store' ? 100 : 36} 
                    className="h-2" 
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm">AI Gem Analysis</p>
                    <p className="text-sm">{
                      currentMembership?.id === 'large-store' ? 'Unlimited' : 
                      currentMembership?.id === 'medium-store' ? '14/25' : 
                      currentMembership?.id === 'small-store' ? '8/10' : '0/0'
                    }</p>
                  </div>
                  <Progress 
                    value={
                      currentMembership?.id === 'large-store' ? 100 : 
                      currentMembership?.id === 'medium-store' ? 56 : 
                      currentMembership?.id === 'small-store' ? 80 : 0
                    } 
                    className="h-2" 
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm">Deal Analysis</p>
                    <p className="text-sm">{
                      currentMembership?.id === 'large-store' || currentMembership?.id === 'medium-store' 
                        ? 'Unlimited' 
                        : '0/0'
                    }</p>
                  </div>
                  <Progress 
                    value={
                      currentMembership?.id === 'large-store' || currentMembership?.id === 'medium-store'
                        ? 100
                        : 0
                    } 
                    className="h-2" 
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm">Listings</p>
                    <p className="text-sm">{
                      currentMembership?.id === 'large-store' ? '38/∞' : 
                      currentMembership?.id === 'medium-store' ? '29/50' : 
                      currentMembership?.id === 'small-store' ? '21/25' : '3/5'
                    }</p>
                  </div>
                  <Progress 
                    value={
                      currentMembership?.id === 'large-store' ? 30 : 
                      currentMembership?.id === 'medium-store' ? 58 : 
                      currentMembership?.id === 'small-store' ? 84 : 60
                    } 
                    className="h-2" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Featured Upgrade Option */}
          <LuxuryCard variant="premium" className="overflow-hidden relative">
            <div className="absolute -top-12 -right-12 h-40 w-40 bg-primary/30 opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -left-12 h-40 w-40 bg-primary/30 opacity-10 rounded-full blur-3xl"></div>
            
            <LuxuryCardHeader>
              <LuxuryCardTitle>
                <div className="flex items-center">
                  <Star className="h-5 w-5 mr-2 text-primary" />
                  Recommended Upgrade
                </div>
              </LuxuryCardTitle>
            </LuxuryCardHeader>
            
            <LuxuryCardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Medium Store</h3>
                  <Badge variant="premium" className="bg-primary/80 text-primary-foreground">$5/mo</Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-start">
                    <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <p className="text-sm">AI Market Analyzer with Standard Accuracy</p>
                  </div>
                  <div className="flex items-start">
                    <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <p className="text-sm">Deal Finder with Standard Alerts</p>
                  </div>
                  <div className="flex items-start">
                    <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <p className="text-sm">50 Listing Capacity</p>
                  </div>
                  <div className="flex items-start">
                    <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <p className="text-sm">Lower 2% Transaction Fee</p>
                  </div>
                </div>
              </div>
            </LuxuryCardContent>
            
            <LuxuryCardFooter>
              <Button 
                className="w-full"
                onClick={() => handleUpgradeMembership('medium-store')}
              >
                <SparkleIcon className="h-4 w-4 mr-2" />
                Upgrade Now
              </Button>
            </LuxuryCardFooter>
          </LuxuryCard>
        </div>
      </div>
      
      {/* Membership Upgrade Dialog */}
      <Dialog open={showMarketplaceUpgradeDialog} onOpenChange={setShowMarketplaceUpgradeDialog}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle className="text-gradient-primary text-2xl">
              Upgrade Your Membership
            </DialogTitle>
            <DialogDescription>
              Choose the plan that best fits your business needs
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
            {membershipPlans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`overflow-hidden ${plan.id === 'large-store' ? 'border-primary' : ''}`}
              >
                {plan.id === 'large-store' && (
                  <div className="bg-primary text-primary-foreground text-center py-1 text-xs font-medium">
                    MOST POPULAR
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>
                    <span className="text-2xl font-bold">${plan.price}</span>/month
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Listing Fee</span>
                      <span className="font-medium">${plan.listingFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Transaction Fee</span>
                      <span className="font-medium">{plan.transactionFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Maximum Items</span>
                      <span className="font-medium">{plan.maxItems}</span>
                    </div>
                  </div>
                  
                  <Separator className="my-2" />
                  
                  <div className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start text-sm">
                        <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary shrink-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full ${
                      plan.id === activeMembership 
                        ? 'bg-muted text-muted-foreground hover:bg-muted cursor-default'
                        : plan.id === 'large-store'
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : ''
                    }`}
                    onClick={() => handleUpgradeMembership(plan.id)}
                    disabled={plan.id === activeMembership}
                  >
                    {plan.id === activeMembership ? 'Current Plan' : 'Select'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              All plans include unlimited free gemstone inventory entries.
              <br />You can change or cancel your plan at any time.
            </p>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* AI Analyzer Upgrade Dialog */}
      <Dialog open={showAIAnalyzerUpgradeDialog} onOpenChange={setShowAIAnalyzerUpgradeDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl">
              <div className="flex items-center text-primary">
                <Sparkles className="h-5 w-5 mr-2" />
                AI Analysis Required
              </div>
            </DialogTitle>
            <DialogDescription>
              Upgrade your membership to access AI gemstone analysis
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <LuxuryCard variant="premium">
              <LuxuryCardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Diamond className="h-6 w-6 mr-3 text-primary" />
                    <div>
                      <h3 className="font-medium">AI Gemstone Analyzer</h3>
                      <p className="text-sm text-muted-foreground">Automatic analysis of color, clarity, origin & more</p>
                    </div>
                  </div>
                  
                  <div className="pl-9 space-y-2">
                    <div className="flex items-start">
                      <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                      <p className="text-sm">GIA color grade matching technology</p>
                    </div>
                    <div className="flex items-start">
                      <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                      <p className="text-sm">Inclusion detection & clarity estimation</p>
                    </div>
                    <div className="flex items-start">
                      <div className="h-5 w-5 flex items-center justify-center mr-2 text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                      <p className="text-sm">Treatment detection & origin probability</p>
                    </div>
                  </div>
                </div>
              </LuxuryCardContent>
            </LuxuryCard>
            
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline"
                className="border-primary/50 text-primary hover:bg-primary/10"
                onClick={() => handleUpgradeMembership('small-store')}
              >
                Small Store
                <span className="ml-2 opacity-70">$3/mo</span>
              </Button>
              <Button 
                onClick={() => handleUpgradeMembership('medium-store')}
              >
                Medium Store
                <span className="ml-2 opacity-70">$5/mo</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}