import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Shield, Database, Zap, Package } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Gemstone } from "@shared/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Vault() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: vaultGemstones, isLoading } = useQuery<Gemstone[]>({
    queryKey: ["/api/users", user?.id, "gemstones", { vault: true }],
    enabled: !!user,
    queryFn: async () => {
      const response = await fetch(`/api/users/${user!.id}/gemstones?vault=true`);
      return response.json();
    },
  });

  const redeemMutation = useMutation({
    mutationFn: async (gemstoneId: number) => {
      return apiRequest("POST", `/api/gemstones/${gemstoneId}/redeem`, {});
    },
    onSuccess: () => {
      toast({
        title: "Redemption initiated",
        description: "Your gemstone will be prepared for pickup within 24-48 hours",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user?.id, "gemstones"] });
    },
    onError: (error: any) => {
      toast({
        title: "Redemption failed",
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
            <p className="text-gray-600 mb-8">Please login to view your vault holdings.</p>
            <Button onClick={() => window.location.href = "/login"}>
              Login to Continue
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gray-900 text-white rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-4">Secure Vault Storage</h1>
          <p className="text-xl text-gray-300 mb-8">
            Your physical gemstones are stored in our state-of-the-art security facility
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Bank-Grade Security</h3>
              <p className="text-gray-300">24/7 monitoring with biometric access controls</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Full Insurance</h3>
              <p className="text-gray-300">Comprehensive coverage for all stored gemstones</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Instant Redemption</h3>
              <p className="text-gray-300">Burn your NFT to receive your physical gemstone</p>
            </div>
          </div>
        </div>

        {/* Vault Holdings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="w-6 h-6 mr-2" />
              Your Vault Holdings
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-lg p-4">
                    <div className="space-y-3">
                      <div className="h-5 bg-gray-200 rounded shimmer"></div>
                      <div className="h-4 bg-gray-200 rounded shimmer"></div>
                      <div className="h-4 bg-gray-200 rounded shimmer"></div>
                      <div className="h-8 bg-gray-200 rounded shimmer"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : vaultGemstones && vaultGemstones.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {vaultGemstones.map((gemstone) => (
                  <div key={gemstone.id} className="bg-gray-50 rounded-lg p-4 border">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{gemstone.name}</h4>
                      <Badge className="bg-green-100 text-green-800">Secured</Badge>
                    </div>
                    
                    <div className="mb-4">
                      <img
                        src={gemstone.imageUrl}
                        alt={gemstone.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                    </div>
                    
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <div>
                        Storage Date: <span className="text-gray-900">{new Date(gemstone.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div>
                        Vault ID: <span className="text-gray-900">{gemstone.vaultId}</span>
                      </div>
                      <div>
                        NFT Token: <span className="text-primary">{gemstone.nftTokenId}</span>
                      </div>
                      <div>
                        Estimated Value: <span className="text-gray-900">{gemstone.priceEth} ETH</span>
                      </div>
                    </div>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="destructive" 
                          className="w-full"
                          disabled={redeemMutation.isPending}
                        >
                          {redeemMutation.isPending ? "Processing..." : "Redeem Gemstone"}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Confirm Redemption</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. Your NFT will be burned and the physical gemstone 
                            will be prepared for pickup. You will receive pickup instructions via email.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => redeemMutation.mutate(gemstone.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Confirm Redemption
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No gemstones in vault</h3>
                <p className="text-gray-600 mb-6">
                  Verify your gemstones to get them securely stored in our vault facility
                </p>
                <Button onClick={() => window.location.href = "/verify"}>
                  Verify a Gemstone
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Security Information */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Vault Security Features</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <ul className="space-y-2 text-blue-800">
              <li>• 24/7 armed security personnel</li>
              <li>• Biometric access controls</li>
              <li>• Climate-controlled environment</li>
              <li>• Individual safety deposit boxes</li>
            </ul>
            <ul className="space-y-2 text-blue-800">
              <li>• Full insurance coverage</li>
              <li>• Blockchain proof of storage</li>
              <li>• Regular third-party audits</li>
              <li>• Emergency protocol procedures</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
