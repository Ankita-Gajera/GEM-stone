import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { GemstoneCard } from "@/components/gemstone/gemstone-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Search } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Gemstone } from "@shared/schema";

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: gemstones, isLoading } = useQuery<Gemstone[]>({
    queryKey: ["/api/gemstones", { listed: true }],
    queryFn: async () => {
      const response = await fetch("/api/gemstones?listed=true");
      return response.json();
    },
  });

  const purchaseMutation = useMutation({
    mutationFn: async (gemstone: Gemstone) => {
      if (!user) throw new Error("Must be logged in to purchase");
      
      return apiRequest("POST", "/api/transactions", {
        gemstoneId: gemstone.id,
        buyerId: user.id,
        sellerId: gemstone.ownerId,
        priceEth: gemstone.priceEth,
      });
    },
    onSuccess: () => {
      toast({
        title: "Purchase initiated",
        description: "Your transaction is being processed on the blockchain",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/gemstones"] });
    },
    onError: (error: any) => {
      toast({
        title: "Purchase failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const filteredGemstones = gemstones?.filter((gemstone) => {
    const matchesSearch = gemstone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gemstone.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || gemstone.type === selectedCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const categories = ["all", "diamond", "ruby", "emerald", "sapphire"];

  const handlePurchase = (gemstone: Gemstone) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to purchase gemstones",
        variant: "destructive",
      });
      return;
    }
    
    if (gemstone.ownerId === user.id) {
      toast({
        title: "Cannot purchase",
        description: "You cannot purchase your own gemstone",
        variant: "destructive",
      });
      return;
    }

    purchaseMutation.mutate(gemstone);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gemstone Marketplace</h1>
            <p className="text-gray-600">Discover authenticated gemstones available for purchase</p>
          </div>

          {/* Search and Filters */}
          <div className="mt-6 lg:mt-0 flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search gemstones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            {isLoading ? "Loading..." : `Showing ${filteredGemstones.length} gemstones`}
          </p>
        </div>

        {/* Gemstone Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="h-48 bg-gray-200 rounded-t-xl shimmer"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-5 bg-gray-200 rounded shimmer"></div>
                    <div className="h-4 bg-gray-200 rounded shimmer"></div>
                    <div className="h-8 bg-gray-200 rounded shimmer"></div>
                  </div>
                </div>
              ))
            : filteredGemstones.map((gemstone) => (
                <GemstoneCard
                  key={gemstone.id}
                  gemstone={gemstone}
                  onPurchase={handlePurchase}
                />
              ))}
        </div>

        {/* Empty State */}
        {!isLoading && filteredGemstones.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No gemstones found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
            <Button variant="outline" onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {!isLoading && filteredGemstones.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline">Load More Gemstones</Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
