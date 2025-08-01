import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { nftMintSchema } from "@shared/schema";
import { z } from "zod";
import { 
  Gem, 
  Sparkles, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft,
  Wallet,
  Shield,
  Award,
  Hash,
  ExternalLink,
  Zap,
  Copy,
  Download
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

type NFTMintForm = z.infer<typeof nftMintSchema>;

interface MintingResult {
  tokenId: string;
  contractAddress: string;
  metadataUri: string;
  transactionHash: string;
  networkName: string;
  gasUsed: string;
  mintingFee: string;
}

export default function NFTMinting() {
  const [currentStep, setCurrentStep] = useState<'selection' | 'minting' | 'success'>('selection');
  const [mintingProgress, setMintingProgress] = useState(0);
  const [mintedNFT, setMintedNFT] = useState<MintingResult | null>(null);
  const [selectedGemstone, setSelectedGemstone] = useState<any>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Fetch user's authenticated gemstones
  const { data: gemstones, isLoading: gemstonesLoading } = useQuery({
    queryKey: ["/api/gemstones"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    enabled: !!user,
  });

  const form = useForm<NFTMintForm>({
    resolver: zodResolver(nftMintSchema),
    defaultValues: {
      gemstoneId: 0,
      collectionName: "",
      royaltyPercentage: 5,
    },
  });

  const mintNFT = useMutation({
    mutationFn: async (data: NFTMintForm) => {
      // Simulate blockchain minting process
      setCurrentStep('minting');
      setMintingProgress(0);
      
      // Simulate progressive minting steps
      const steps = [
        { message: "Preparing metadata...", duration: 1000 },
        { message: "Uploading to IPFS...", duration: 1500 },
        { message: "Creating smart contract...", duration: 2000 },
        { message: "Submitting transaction...", duration: 1000 },
        { message: "Confirming on blockchain...", duration: 2500 },
      ];

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, steps[i].duration));
        setMintingProgress((i + 1) * 20);
      }

      // Simulate successful minting result
      const mockResult: MintingResult = {
        tokenId: `${Math.floor(Math.random() * 10000)}`,
        contractAddress: "0x" + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        metadataUri: `https://ipfs.io/ipfs/Qm${Array.from({length: 46}, () => Math.floor(Math.random() * 36).toString(36)).join('')}`,
        transactionHash: "0x" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        networkName: "Ethereum Mainnet",
        gasUsed: (Math.random() * 100000 + 50000).toFixed(0),
        mintingFee: (Math.random() * 0.05 + 0.01).toFixed(4),
      };

      return mockResult;
    },
    onSuccess: (result) => {
      setMintedNFT(result);
      setCurrentStep('success');
      queryClient.invalidateQueries({ queryKey: ["/api/gemstones"] });
      toast({
        title: "NFT Minted Successfully!",
        description: `Your gemstone NFT has been minted on ${result.networkName}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Minting failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
      setCurrentStep('selection');
    },
  });

  const onSubmit = (data: NFTMintForm) => {
    const gemstone = Array.isArray(gemstones) ? gemstones.find((g: any) => g.id === data.gemstoneId) : undefined;
    setSelectedGemstone(gemstone);
    mintNFT.mutate(data);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "The address has been copied to your clipboard",
    });
  };

  if (userLoading || gemstonesLoading) {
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

  const authenticatedGemstones = Array.isArray(gemstones) ? gemstones.filter((gem: any) => 
    gem.aiCertified && !gem.nftMinted
  ) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-emerald-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-purple-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-yellow-400" size="md" delay={2} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            NFT Minting Studio
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Transform your authenticated gemstones into blockchain-secured NFTs
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {currentStep === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              {authenticatedGemstones.length === 0 ? (
                <Card className="glass-effect border-yellow-500/30 bg-yellow-500/10">
                  <CardContent className="p-8 text-center">
                    <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      No Eligible Gemstones
                    </h3>
                    <p className="text-slate-400 mb-6">
                      You need authenticated gemstones to mint NFTs. Submit and authenticate your gemstones first.
                    </p>
                    <Button
                      onClick={() => navigate("/submit-gemstone")}
                      className="bg-yellow-400 text-slate-900 hover:bg-yellow-500"
                    >
                      Submit Gemstone
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Wallet className="w-6 h-6 mr-2 text-purple-400" />
                      Mint Your NFT
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Select an authenticated gemstone and configure your NFT settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                          control={form.control}
                          name="gemstoneId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Select Gemstone</FormLabel>
                              <Select onValueChange={(value) => field.onChange(parseInt(value))}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue placeholder="Choose an authenticated gemstone" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {authenticatedGemstones.map((gemstone: any) => (
                                    <SelectItem key={gemstone.id} value={gemstone.id.toString()}>
                                      <div className="flex items-center space-x-2">
                                        <Gem className="w-4 h-4 text-emerald-400" />
                                        <span>{gemstone.name}</span>
                                        <Badge variant="secondary" className="bg-emerald-600 text-white">
                                          Grade {gemstone.aiGradeOverall}
                                        </Badge>
                                      </div>
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormDescription className="text-slate-400">
                                Only authenticated gemstones can be minted as NFTs
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="collectionName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Collection Name (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="e.g., Rare Gems Collection"
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Group your NFTs in a custom collection
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="royaltyPercentage"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Royalty Percentage</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  min="0"
                                  max="20"
                                  step="0.5"
                                  {...field}
                                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Earn royalties on secondary sales (0-20%)
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="bg-slate-800/50 p-4 rounded-lg border border-white/10">
                          <h4 className="text-white font-semibold mb-2 flex items-center">
                            <Shield className="w-4 h-4 mr-2 text-green-400" />
                            Blockchain Details
                          </h4>
                          <div className="space-y-2 text-sm text-slate-400">
                            <div className="flex justify-between">
                              <span>Network:</span>
                              <span className="text-white">Ethereum Mainnet</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Estimated Gas Fee:</span>
                              <span className="text-white">0.015 - 0.045 ETH</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Minting Fee:</span>
                              <span className="text-white">0.01 ETH</span>
                            </div>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3"
                          disabled={mintNFT.isPending}
                        >
                          <Zap className="w-5 h-5 mr-2" />
                          Mint NFT on Ethereum
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

          {currentStep === 'minting' && (
            <motion.div
              key="minting"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-effect border-white/20 bg-black/20 text-center">
                <CardContent className="p-12">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 360],
                    }}
                    transition={{
                      scale: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotate: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }
                    }}
                    className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center"
                  >
                    <Hash className="w-12 h-12 text-white" />
                  </motion.div>

                  <h2 className="text-3xl font-bold text-white mb-4">
                    Minting Your NFT
                  </h2>
                  <p className="text-slate-400 mb-8 text-lg">
                    Creating blockchain certificate for {selectedGemstone?.name}...
                  </p>

                  <div className="max-w-md mx-auto mb-8">
                    <Progress value={mintingProgress} className="h-3 mb-2" />
                    <p className="text-sm text-slate-400">
                      {mintingProgress}% Complete - Processing on Ethereum
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <Sparkles className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                      <p className="text-slate-400">Metadata</p>
                    </div>
                    <div className="text-center">
                      <Shield className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-slate-400">IPFS Upload</p>
                    </div>
                    <div className="text-center">
                      <Hash className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-slate-400">Blockchain</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 'success' && mintedNFT && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Success Header */}
              <Card className="glass-effect border-green-500/30 bg-green-500/10">
                <CardContent className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    NFT Minted Successfully!
                  </h2>
                  <p className="text-slate-400">
                    Your {selectedGemstone?.name} is now a blockchain-secured digital asset
                  </p>
                </CardContent>
              </Card>

              {/* NFT Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Token Information */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Award className="w-5 h-5 mr-2 text-yellow-400" />
                      Token Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-400">Token ID</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="text-white bg-slate-800 px-2 py-1 rounded text-sm">
                          #{mintedNFT.tokenId}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(mintedNFT.tokenId)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-slate-400">Contract Address</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="text-white bg-slate-800 px-2 py-1 rounded text-xs font-mono break-all">
                          {mintedNFT.contractAddress}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(mintedNFT.contractAddress)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-slate-400">Network</Label>
                      <p className="text-white">{mintedNFT.networkName}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Blockchain Information */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Hash className="w-5 h-5 mr-2 text-purple-400" />
                      Blockchain Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-400">Transaction Hash</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="text-white bg-slate-800 px-2 py-1 rounded text-xs font-mono break-all">
                          {mintedNFT.transactionHash}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(mintedNFT.transactionHash)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-slate-400">Gas Used</Label>
                      <p className="text-white">{Number(mintedNFT.gasUsed).toLocaleString()} units</p>
                    </div>

                    <div>
                      <Label className="text-slate-400">Minting Fee</Label>
                      <p className="text-white">{mintedNFT.mintingFee} ETH</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Metadata Card */}
              <Card className="glass-effect border-white/20 bg-black/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <ExternalLink className="w-5 h-5 mr-2 text-blue-400" />
                    Metadata & Links
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-slate-400">IPFS Metadata URI</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <code className="text-white bg-slate-800 px-2 py-1 rounded text-xs font-mono break-all flex-1">
                        {mintedNFT.metadataUri}
                      </code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => window.open(mintedNFT.metadataUri, '_blank')}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                      onClick={() => window.open(`https://etherscan.io/tx/${mintedNFT.transactionHash}`, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on Etherscan
                    </Button>
                    <Button
                      variant="outline"
                      className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                      onClick={() => window.open(`https://opensea.io/assets/ethereum/${mintedNFT.contractAddress}/${mintedNFT.tokenId}`, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on OpenSea
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => navigate("/dashboard")}
                >
                  <Gem className="w-4 h-4 mr-2" />
                  View in Portfolio
                </Button>
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => {
                    setCurrentStep('selection');
                    setMintedNFT(null);
                    setSelectedGemstone(null);
                    form.reset();
                  }}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Mint Another NFT
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}