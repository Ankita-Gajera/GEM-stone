/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ShoppingBag, BarChart4, TrendingUp, Search, FileSearch, Upload, Sparkles, DollarSign } from 'lucide-react';
import MarketplaceFilters from '@/components/marketplace/MarketplaceFilters';
import GemCard from '@/components/gemstone/GemCard';
import ListGemForm from '@/components/marketplace/ListGemForm';
import { PremiumBadge } from "@/components/ui/badge-premium";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardTitle, LuxuryCardContent, LuxuryCardFooter } from "@/components/ui/luxury-card";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { useToast } from '@/hooks/use-toast';
import { useWallet } from '@/hooks/use-wallet';
import { useLocation } from 'wouter';
import { gemstones, GemstoneItem } from '@/data/mockGemstones';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import Gem3DViewer from '@/components/ui/gem-3d-viewer';

interface FilterState {
  type: string;
  grade: string;
  caratRange: string;
  sort: string;
}

function Marketplace() {
  const { toast } = useToast();
  const { balance, addFunds } = useWallet();
  const [filteredGemstones, setFilteredGemstones] = useState<GemstoneItem[]>(gemstones);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    type: 'all',
    grade: 'all',
    caratRange: 'all',
    sort: 'latest'
  });
  const [selectedGem, setSelectedGem] = useState<GemstoneItem | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showBuyDialog, setShowBuyDialog] = useState(false);
  const [showSellDialog, setShowSellDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [_, navigate] = useLocation();
  
  // Pro Tools state
  const [analysisImage, setAnalysisImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Handle search
  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  // Apply filters
  useEffect(() => {
    let results = [...gemstones];

    // Apply search
    if (searchTerm) {
      results = results.filter(gem => 
        gem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gem.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gem.tokenId.includes(searchTerm)
      );
    }

    // Apply type filter
    if (filters.type !== 'all') {
      results = results.filter(gem => 
        gem.type.toLowerCase() === filters.type.toLowerCase()
      );
    }

    // Apply grade filter
    if (filters.grade !== 'all') {
      results = results.filter(gem => 
        gem.gradeColor.includes(filters.grade)
      );
    }

    // Apply carat range filter
    if (filters.caratRange !== 'all') {
      switch (filters.caratRange) {
        case 'lt1':
          results = results.filter(gem => gem.caratWeight < 1);
          break;
        case '1-3':
          results = results.filter(gem => gem.caratWeight >= 1 && gem.caratWeight <= 3);
          break;
        case '3-5':
          results = results.filter(gem => gem.caratWeight > 3 && gem.caratWeight <= 5);
          break;
        case 'gt5':
          results = results.filter(gem => gem.caratWeight > 5);
          break;
      }
    }

    // Apply sorting
    if (filters.sort !== 'latest') {
      switch (filters.sort) {
        case 'price-asc':
          results = results.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          results = results.sort((a, b) => b.price - a.price);
          break;
        case 'popular':
          results = results.sort((a, b) => parseInt(a.tokenId) - parseInt(b.tokenId));
          break;
      }
    }

    setFilteredGemstones(results);
  }, [searchTerm, filters]);

  // Handle view gemstone
  const handleViewGem = (gem: GemstoneItem) => {
    setSelectedGem(gem);
    setShowViewDialog(true);
  };

  // Handle buy gemstone
  const handleBuyClick = (gem: GemstoneItem) => {
    setSelectedGem(gem);
    setShowBuyDialog(true);
  };

  // Execute purchase
  const handlePurchase = async () => {
    if (!selectedGem) return;

    if (balance < selectedGem.price) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough CRGV tokens to complete this purchase.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // In a real app, this would be an API call to create a transaction
      // For the demo, we'll simulate a delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Close dialog
      setShowBuyDialog(false);
      
      // Show success message
      toast({
        title: "Purchase Successful",
        description: `You have successfully purchased ${selectedGem.name} for ${selectedGem.price} CRGV.`,
      });

      // Update the listed status (in a real app, this would happen via API)
      const updatedGemstones = gemstones.map(g => 
        g.id === selectedGem.id ? { ...g, listed: false } : g
      );
      
      // Update filtered gemstones
      setFilteredGemstones(prev => prev.filter(g => g.id !== selectedGem.id));
    } catch (error) {
      toast({
        title: "Purchase Failed",
        description: "There was an error processing your purchase. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h1 className="text-3xl font-bold mb-4 sm:mb-0">Gem Marketplace</h1>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => navigate('/jewelry-designer')}
            >
              Jewelry Designer
            </Button>
            <Button 
              variant="outline"
              onClick={() => navigate('/stores')}
            >
              Metaverse Stores
            </Button>
            <Button onClick={() => setShowSellDialog(true)}>
              Sell Gemstone
            </Button>
          </div>
        </div>
        <MarketplaceFilters onSearch={handleSearch} onFilterChange={handleFilterChange} />

        {/* Marketplace Items Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGemstones.length > 0 ? (
            filteredGemstones.map(gemstone => (
              <GemCard 
                key={gemstone.id} 
                gemstone={gemstone}
                onBuy={() => handleBuyClick(gemstone)}
                onView={() => handleViewGem(gemstone)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">No gemstones found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search criteria</p>
            </div>
          )}
        </div>

        {/* Load More Button */}
        {filteredGemstones.length > 0 && (
          <div className="mt-10 text-center">
            <Button 
              variant="outline" 
              className="border-primary/30 hover:border-primary"
            >
              <span>Load More Gemstones</span>
              <ChevronDown className="ml-2 h-4 w-4 text-primary" />
            </Button>
          </div>
        )}

        {/* View Dialog */}
        <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-heading">{selectedGem?.name}</DialogTitle>
              <DialogDescription>
                {selectedGem?.description}
              </DialogDescription>
            </DialogHeader>
            
            <div className="mt-4">
              <Gem3DViewer 
                gemstoneType={selectedGem?.type || "Diamond"} 
                color={selectedGem?.type === "Sapphire" ? "#3689ff" : 
                       selectedGem?.type === "Ruby" ? "#e21818" :
                       selectedGem?.type === "Emerald" ? "#50c878" : "#ffffff"}
                size="lg" 
                showInfo={true}
                caratWeight={selectedGem?.caratWeight}
                gradeColor={selectedGem?.gradeColor}
                clarity={selectedGem?.clarity}
              />
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="text-foreground">{selectedGem?.type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Certificate</p>
                <p className="text-foreground">{selectedGem?.certification}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Token ID</p>
                <p className="text-foreground">#{selectedGem?.tokenId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-primary font-semibold">{selectedGem?.price} CRGV</p>
              </div>
            </div>
            
            <DialogFooter className="flex flex-col sm:flex-row gap-2 mt-4">
              <Button 
                className="flex-1" 
                variant="outline"
                onClick={() => setShowViewDialog(false)}
              >
                Close
              </Button>
              <Button 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => {
                  setShowViewDialog(false);
                  setShowBuyDialog(true);
                }}
              >
                Buy Now
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Buy Dialog */}
        <Dialog open={showBuyDialog} onOpenChange={setShowBuyDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-heading">Confirm Purchase</DialogTitle>
              <DialogDescription>
                You are about to purchase this gemstone NFT
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex items-center gap-4 py-4">
              <div className="w-20 h-20 overflow-hidden rounded-md">
                <img 
                  src={selectedGem?.imageUrl} 
                  alt={selectedGem?.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-heading text-foreground">{selectedGem?.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedGem?.caratWeight} Carat • {selectedGem?.gradeColor} Grade
                </p>
                <p className="text-primary font-semibold mt-1">{selectedGem?.price} CRGV</p>
              </div>
            </div>
            
            <div className="bg-muted p-3 rounded-md">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Your Balance</span>
                <span className="text-foreground">{balance} CRGV</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Purchase Price</span>
                <span className="text-primary">{selectedGem?.price} CRGV</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border">
                <span className="text-muted-foreground">Remaining Balance</span>
                <span className="text-foreground">{balance - (selectedGem?.price || 0)} CRGV</span>
              </div>
            </div>
            
            {balance < (selectedGem?.price || 0) && (
              <div className="text-center">
                <p className="text-destructive text-sm">Insufficient balance</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => addFunds(50)}
                >
                  Add 50 CRGV (Demo)
                </Button>
              </div>
            )}
            
            <DialogFooter className="flex flex-col sm:flex-row gap-2 mt-4">
              <Button 
                className="flex-1" 
                variant="outline"
                onClick={() => setShowBuyDialog(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handlePurchase}
                disabled={isLoading || balance < (selectedGem?.price || 0)}
              >
                {isLoading ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></span>
                    Processing...
                  </>
                ) : (
                  'Confirm Purchase'
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Sell Gemstone Dialog */}
        <Dialog open={showSellDialog} onOpenChange={setShowSellDialog}>
          <DialogContent className="sm:max-w-[900px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-heading">List Your Gemstone as NFT</DialogTitle>
              <DialogDescription>
                Fill out the form below to list your certified gemstone on the marketplace.
              </DialogDescription>
            </DialogHeader>
            
            <div className="my-4">
              <ListGemForm 
                onSuccess={(newGemstone) => {
                  setShowSellDialog(false);
                  // Add the new gemstone to the list and display it
                  setFilteredGemstones(prev => [newGemstone, ...prev]);
                  
                  toast({
                    title: "Gemstone Listed Successfully",
                    description: "Your gemstone has been added to the marketplace.",
                  });
                }} 
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default Marketplace;
