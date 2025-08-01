/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

interface CrossmintConfig {
  apiKey: string;
  environment: 'staging' | 'production';
}

interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
  external_url?: string;
}

interface MintNFTParams {
  recipient: string;
  metadata: NFTMetadata;
  contractAddress?: string;
}

interface WalletConnection {
  address: string;
  chain: string;
  connected: boolean;
}

class CrossmintService {
  private config: CrossmintConfig;
  private baseUrl: string;

  constructor() {
    this.config = {
      apiKey: import.meta.env.VITE_CROSSMINT_API_KEY || '',
      environment: 'production'
    };
    
    this.baseUrl = this.config.environment === 'production' 
      ? 'https://www.crossmint.com/api'
      : 'https://staging.crossmint.com/api';
  }

  // Initialize Crossmint SDK
  async initialize(): Promise<boolean> {
    try {
      // Load Crossmint SDK if not already loaded
      if (!window.CrossmintSDK) {
        await this.loadSDK();
      }
      return true;
    } catch (error) {
      console.error('Failed to initialize Crossmint:', error);
      return false;
    }
  }

  // Load Crossmint SDK dynamically
  private async loadSDK(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.crossmint.com/assets/crossmint/embed/index.js';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Crossmint SDK'));
      document.head.appendChild(script);
    });
  }

  // Connect wallet using Crossmint
  async connectWallet(): Promise<WalletConnection | null> {
    try {
      await this.initialize();
      
      const crossmint = new window.CrossmintSDK({
        clientId: this.config.apiKey,
        environment: this.config.environment
      });

      const wallet = await crossmint.wallet.connect();
      
      return {
        address: wallet.address,
        chain: wallet.chain || 'ethereum',
        connected: true
      };
    } catch (error) {
      console.error('Wallet connection failed:', error);
      return null;
    }
  }

  // Check if user is admin (owner only)
  private isAdmin(userAddress: string): boolean {
    // Add your admin wallet address here
    const adminAddresses = [
      '0x742d35Cc6634C0532925a3b8D2B9B4F6a4b4f4f5', // Replace with your actual admin address
      // Add more admin addresses if needed
    ];
    return adminAddresses.includes(userAddress.toLowerCase());
  }

  // Mint NFT for gemstone (Admin only)
  async mintGemstoneNFT(params: MintNFTParams): Promise<string | null> {
    // Check if user is admin
    if (!this.isAdmin(params.recipient)) {
      throw new Error('Only authorized administrators can mint NFTs');
    }

    try {
      const response = await fetch(`${this.baseUrl}/2022-06-09/collections/mint`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY': this.config.apiKey,
        },
        body: JSON.stringify({
          recipient: params.recipient,
          metadata: params.metadata,
          contractAddress: params.contractAddress,
        }),
      });

      if (!response.ok) {
        throw new Error(`Minting failed: ${response.statusText}`);
      }

      const result = await response.json();
      return result.tokenId || result.id;
    } catch (error) {
      console.error('NFT minting failed:', error);
      return null;
    }
  }

  // Create gemstone NFT metadata
  createGemstoneMetadata(gemstone: any): NFTMetadata {
    return {
      name: `${gemstone.name} - AI-Certified Gemstone NFT`,
      description: `A ${gemstone.caratWeight} carat ${gemstone.type} with ${gemstone.clarity} clarity and ${gemstone.gradeColor} color grade. Authenticated by advanced AI-trained gemologist software with superior inclusion analysis and grading precision.`,
      image: gemstone.imageUrl,
      attributes: [
        { trait_type: 'Gemstone Type', value: gemstone.type },
        { trait_type: 'Carat Weight', value: gemstone.caratWeight },
        { trait_type: 'Color Grade', value: gemstone.gradeColor },
        { trait_type: 'Clarity', value: gemstone.clarity },
        { trait_type: 'Certification', value: gemstone.certification },
        { trait_type: 'Certificate ID', value: gemstone.certificationId || 'N/A' },
        { trait_type: 'Estimated Value', value: `$${gemstone.price}` },
      ],
      external_url: `${window.location.origin}/marketplace?gem=${gemstone.id}`
    };
  }

  // Get NFT details
  async getNFTDetails(tokenId: string, contractAddress: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/2022-06-09/collections/${contractAddress}/nfts/${tokenId}`, {
        headers: {
          'X-API-KEY': this.config.apiKey,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch NFT: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get NFT details:', error);
      return null;
    }
  }

  // Create payment intent for gemstone purchase
  async createPaymentIntent(amount: number, currency: string = 'USD'): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/2022-06-09/payments/intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY': this.config.apiKey,
        },
        body: JSON.stringify({
          amount: Math.round(amount * 100), // Convert to cents
          currency: currency.toLowerCase(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Payment intent creation failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Payment intent creation failed:', error);
      return null;
    }
  }

  // Get user's NFT collection
  async getUserNFTs(walletAddress: string): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/2022-06-09/wallets/${walletAddress}/nfts`, {
        headers: {
          'X-API-KEY': this.config.apiKey,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch user NFTs: ${response.statusText}`);
      }

      const result = await response.json();
      return result.nfts || [];
    } catch (error) {
      console.error('Failed to get user NFTs:', error);
      return [];
    }
  }
}

// Global window interface for Crossmint SDK
declare global {
  interface Window {
    CrossmintSDK: any;
  }
}

// Export singleton instance
export const crossmintService = new CrossmintService();
export default crossmintService;