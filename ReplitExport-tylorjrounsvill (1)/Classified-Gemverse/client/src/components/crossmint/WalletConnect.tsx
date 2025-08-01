/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  ExternalLink,
  Copy,
  Gem
} from 'lucide-react';
import crossmintService from '@/services/crossmint';

interface WalletConnectProps {
  onConnect?: (address: string) => void;
  onDisconnect?: () => void;
}

export default function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [userNFTs, setUserNFTs] = useState<any[]>([]);
  const [isLoadingNFTs, setIsLoadingNFTs] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (walletAddress) {
      loadUserNFTs();
    }
  }, [walletAddress]);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const connection = await crossmintService.connectWallet();
      if (connection) {
        setWalletAddress(connection.address);
        onConnect?.(connection.address);
      } else {
        setError('Failed to connect wallet. Please try again.');
      }
    } catch (err) {
      setError('Wallet connection failed. Please ensure you have a compatible wallet installed.');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setWalletAddress(null);
    setUserNFTs([]);
    setError(null);
    onDisconnect?.();
  };

  const loadUserNFTs = async () => {
    if (!walletAddress) return;

    setIsLoadingNFTs(true);
    try {
      const nfts = await crossmintService.getUserNFTs(walletAddress);
      setUserNFTs(nfts);
    } catch (err) {
      console.error('Failed to load user NFTs:', err);
    } finally {
      setIsLoadingNFTs(false);
    }
  };

  const copyAddress = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
    }
  };

  if (!walletAddress) {
    return (
      <Card className="bg-secondary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Connect Wallet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Connect your wallet to access NFT features, mint gemstone tokens, and manage your digital collection.
          </p>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-600">{error}</span>
              </div>
            </div>
          )}

          <Button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full bg-gradient-to-r from-primary to-blue-600"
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

          <div className="text-xs text-muted-foreground space-y-2">
            <p><strong>Supported wallets:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>MetaMask</li>
              <li>WalletConnect</li>
              <li>Coinbase Wallet</li>
              <li>Crossmint Email Wallet</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-secondary">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Wallet Connected
          </div>
          <Button variant="outline" size="sm" onClick={handleDisconnect}>
            Disconnect
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">Wallet Address</p>
              <p className="text-xs text-green-600 font-mono">
                {walletAddress.slice(0, 8)}...{walletAddress.slice(-8)}
              </p>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={copyAddress}>
                <Copy className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="sm">
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-foreground">Your NFT Collection</h4>
            <Badge variant="outline">{userNFTs.length} NFTs</Badge>
          </div>

          {isLoadingNFTs ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : userNFTs.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {userNFTs.slice(0, 4).map((nft, index) => (
                <div key={index} className="p-3 bg-muted rounded-lg">
                  <div className="aspect-square bg-primary/10 rounded mb-2 flex items-center justify-center">
                    {nft.image ? (
                      <img
                        src={nft.image}
                        alt={nft.name}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <Gem className="h-8 w-8 text-primary" />
                    )}
                  </div>
                  <p className="text-xs font-medium text-foreground truncate">
                    {nft.name || `NFT #${nft.tokenId}`}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {nft.collection?.name || 'Unknown Collection'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Gem className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No NFTs found</p>
              <p className="text-xs text-muted-foreground">
                Start by minting your first gemstone NFT!
              </p>
            </div>
          )}

          {userNFTs.length > 4 && (
            <Button variant="outline" size="sm" className="w-full mt-3">
              View All NFTs ({userNFTs.length})
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}