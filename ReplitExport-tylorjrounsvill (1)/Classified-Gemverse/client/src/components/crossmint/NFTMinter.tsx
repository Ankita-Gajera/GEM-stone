/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Zap, 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  Gem,
  Shield
} from 'lucide-react';
import crossmintService from '@/services/crossmint';

interface NFTMinterProps {
  gemstone: any;
  onMintSuccess?: (tokenId: string) => void;
  onMintError?: (error: string) => void;
}

export default function NFTMinter({ gemstone, onMintSuccess, onMintError }: NFTMinterProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [mintedTokenId, setMintedTokenId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConnectWallet = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const connection = await crossmintService.connectWallet();
      if (connection) {
        setWalletAddress(connection.address);
      } else {
        setError('Failed to connect wallet. Please try again.');
      }
    } catch (err) {
      setError('Wallet connection failed. Please ensure you have a compatible wallet installed.');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleMintNFT = async () => {
    if (!walletAddress) {
      setError('Please connect your wallet first.');
      return;
    }

    setIsMinting(true);
    setError(null);

    try {
      const metadata = crossmintService.createGemstoneMetadata(gemstone);
      
      const tokenId = await crossmintService.mintGemstoneNFT({
        recipient: walletAddress,
        metadata
      });

      if (tokenId) {
        setMintedTokenId(tokenId);
        onMintSuccess?.(tokenId);
      } else {
        throw new Error('Failed to mint NFT');
      }
    } catch (err) {
      const errorMessage = 'NFT minting failed. Please try again or contact support.';
      setError(errorMessage);
      onMintError?.(errorMessage);
    } finally {
      setIsMinting(false);
    }
  };

  if (mintedTokenId) {
    return (
      <Card className="bg-secondary border-green-200">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
            <h3 className="text-lg font-semibold text-foreground">NFT Minted Successfully!</h3>
            <p className="text-sm text-muted-foreground">
              Your gemstone has been tokenized as an NFT with ID: {mintedTokenId}
            </p>
            <Badge className="bg-green-100 text-green-800">
              Blockchain Verified
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-secondary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Mint as NFT
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={gemstone.imageUrl}
              alt={gemstone.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <h4 className="font-semibold text-foreground">{gemstone.name}</h4>
              <p className="text-sm text-muted-foreground">
                {gemstone.caratWeight} ct {gemstone.type}
              </p>
              <Badge variant="outline">{gemstone.certification}</Badge>
            </div>
          </div>
          
          <div className="space-y-2 text-xs text-muted-foreground">
            <p><strong>What you'll get:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Blockchain certificate of authenticity</li>
              <li>Immutable ownership record</li>
              <li>Global transferability</li>
              <li>Smart contract protection</li>
            </ul>
          </div>
        </div>

        {error && (
          <Alert className="border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-600">{error}</AlertDescription>
          </Alert>
        )}

        {!walletAddress ? (
          <div className="space-y-3">
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">Admin Access Required</span>
              </div>
              <p className="text-xs text-red-600 mt-1">
                NFT minting is restricted to authorized administrators only.
              </p>
            </div>
            <Button
              onClick={handleConnectWallet}
              disabled={isConnecting}
              className="w-full"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="h-4 w-4 mr-2" />
                  Connect Wallet
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Wallet Connected</span>
              </div>
              <p className="text-xs text-green-600 mt-1">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </p>
            </div>

            <Button
              onClick={handleMintNFT}
              disabled={isMinting}
              className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90"
            >
              {isMinting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Minting NFT...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Mint NFT
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Gas fees will be handled automatically by Crossmint
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}