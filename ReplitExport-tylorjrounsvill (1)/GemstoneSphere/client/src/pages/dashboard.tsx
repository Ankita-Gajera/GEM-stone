import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { GemstoneCard } from "@/components/gemstone/gemstone-card";
import { StatsCard } from "@/components/ui/stats-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { DollarSign, Package, TrendingUp, Users, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Gemstone, Transaction, VerificationRequest } from "@shared/schema";

export default function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: userGemstones, isLoading: gemstonesLoading } = useQuery<Gemstone[]>({
    queryKey: ["/api/users", user?.id, "gemstones"],
    enabled: !!user,
    queryFn: async () => {
      const response = await fetch(`/api/users/${user!.id}/gemstones`);
      return response.json();
    },
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/users", user?.id, "transactions"],
    enabled: !!user,
    queryFn: async () => {
      const response = await fetch(`/api/users/${user!.id}/transactions`);
      return response.json();
    },
  });

  const { data: verificationRequests, isLoading: verificationsLoading } = useQuery<VerificationRequest[]>({
    queryKey: ["/api/users", user?.id, "verifications"],
    enabled: !!user,
    queryFn: async () => {
      const response = await fetch(`/api/users/${user!.id}/verifications`);
      return response.json();
    },
  });

  const listForSaleMutation = useMutation({
    mutationFn: async (gemstoneId: number) => {
      return apiRequest("PATCH", `/api/gemstones/${gemstoneId}`, { isListed: true });
    },
    onSuccess: () => {
      toast({
        title: "Listed for sale",
        description: "Your gemstone is now available in the marketplace",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user?.id, "gemstones"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to list",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Access Denied</h1>
            <p className="text-gray-600 mb-8">Please login to view your dashboard.</p>
            <Button onClick={() => window.location.href = "/login"}>
              Login to Continue
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const ownedNFTs = userGemstones?.filter(g => g.nftTokenId) || [];
  const activeListings = userGemstones?.filter(g => g.isListed) || [];
  const vaultItems = userGemstones?.filter(g => g.isInVault) || [];
  const portfolioValue = ownedNFTs.reduce((sum, g) => sum + parseFloat(g.priceEth), 0);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Portfolio Value"
            value={`${portfolioValue.toFixed(1)} ETH`}
            icon={<DollarSign className="w-6 h-6 text-white" />}
            iconColor="bg-emerald-500"
          />
          <StatsCard
            title="Owned NFTs"
            value={ownedNFTs.length}
            icon={<Package className="w-6 h-6 text-white" />}
            iconColor="bg-blue-500"
          />
          <StatsCard
            title="Active Listings"
            value={activeListings.length}
            icon={<TrendingUp className="w-6 h-6 text-white" />}
            iconColor="bg-purple-500"
          />
          <StatsCard
            title="Vault Items"
            value={vaultItems.length}
            icon={<Users className="w-6 h-6 text-white" />}
            iconColor="bg-orange-500"
          />
        </div>

        {/* Dashboard Tabs */}
        <Card>
          <Tabs defaultValue="nfts" className="w-full">
            <CardHeader>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="nfts">My NFTs</TabsTrigger>
                <TabsTrigger value="listings">Active Listings</TabsTrigger>
                <TabsTrigger value="transactions">Transaction History</TabsTrigger>
                <TabsTrigger value="verifications">Verification Status</TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent>
              <TabsContent value="nfts" className="space-y-4">
                {gemstonesLoading ? (
                  <div className="grid md:grid-cols-3 gap-6">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="h-48 bg-gray-200 shimmer"></div>
                        <div className="p-4 space-y-3">
                          <div className="h-5 bg-gray-200 rounded shimmer"></div>
                          <div className="h-4 bg-gray-200 rounded shimmer"></div>
                          <div className="h-8 bg-gray-200 rounded shimmer"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : ownedNFTs.length > 0 ? (
                  <div className="grid md:grid-cols-3 gap-6">
                    {ownedNFTs.map((gemstone) => (
                      <GemstoneCard
                        key={gemstone.id}
                        gemstone={gemstone}
                        onListForSale={!gemstone.isListed ? () => listForSaleMutation.mutate(gemstone.id) : undefined}
                        showActions={!gemstone.isListed}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No NFTs owned</h3>
                    <p className="text-gray-600 mb-6">Purchase gemstone NFTs from the marketplace or verify your own gemstones</p>
                    <div className="flex gap-4 justify-center">
                      <Button onClick={() => window.location.href = "/marketplace"}>
                        Browse Marketplace
                      </Button>
                      <Button variant="outline" onClick={() => window.location.href = "/verify"}>
                        Verify Gemstone
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="listings" className="space-y-4">
                {gemstonesLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="h-20 bg-gray-200 rounded shimmer"></div>
                    ))}
                  </div>
                ) : activeListings.length > 0 ? (
                  <div className="space-y-4">
                    {activeListings.map((gemstone) => (
                      <div key={gemstone.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <img
                            src={gemstone.imageUrl}
                            alt={gemstone.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="font-semibold">{gemstone.name}</h4>
                            <p className="text-sm text-gray-600">{gemstone.description}</p>
                            <Badge variant="secondary" className="mt-1">Listed</Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">{gemstone.priceEth} ETH</p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => listForSaleMutation.mutate(gemstone.id)}
                          >
                            Remove Listing
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No active listings</h3>
                    <p className="text-gray-600">List your gemstone NFTs for sale in the marketplace</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="transactions" className="space-y-4">
                {transactionsLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="h-16 bg-gray-200 rounded shimmer"></div>
                    ))}
                  </div>
                ) : transactions && transactions.length > 0 ? (
                  <div className="space-y-4">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">
                            {transaction.buyerId === user.id ? "Purchase" : "Sale"}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                          {transaction.transactionHash && (
                            <p className="text-xs text-gray-500 font-mono">
                              {transaction.transactionHash}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{transaction.priceEth} ETH</p>
                          <Badge
                            variant={transaction.status === "completed" ? "default" : "secondary"}
                          >
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions</h3>
                    <p className="text-gray-600">Your transaction history will appear here</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="verifications" className="space-y-4">
                {verificationsLoading ? (
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="h-20 bg-gray-200 rounded shimmer"></div>
                    ))}
                  </div>
                ) : verificationRequests && verificationRequests.length > 0 ? (
                  <div className="space-y-4">
                    {verificationRequests.map((request) => (
                      <div key={request.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold capitalize">
                            {request.gemstoneType} - {request.estimatedCarats} carats
                          </h4>
                          <div className="flex items-center">
                            {getStatusIcon(request.status)}
                            <span className="ml-2 text-sm capitalize">{request.status}</span>
                          </div>
                        </div>
                        {request.aiScore && (
                          <p className="text-sm text-gray-600 mb-2">
                            AI Confidence Score: <span className="font-medium text-primary">{request.aiScore}%</span>
                          </p>
                        )}
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-500">
                            {new Date(request.createdAt).toLocaleDateString()}
                          </p>
                          {request.status === "completed" && request.resultGemstoneId && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.location.href = "/vault"}
                            >
                              View in Vault
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No verification requests</h3>
                    <p className="text-gray-600 mb-6">Submit your gemstones for AI verification</p>
                    <Button onClick={() => window.location.href = "/verify"}>
                      Start Verification
                    </Button>
                  </div>
                )}
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
