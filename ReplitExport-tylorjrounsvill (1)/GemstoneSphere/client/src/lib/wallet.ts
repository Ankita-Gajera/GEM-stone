export interface WalletInfo {
  address: string;
  balance: string;
  chainId: number;
  isConnected: boolean;
}

export interface WalletProvider {
  name: string;
  id: string;
  icon: string;
  color: string;
  isInstalled: () => boolean;
  connect: () => Promise<WalletInfo>;
  disconnect: () => Promise<void>;
  getBalance: (address: string) => Promise<string>;
  switchNetwork: (chainId: number) => Promise<void>;
}

export class MetaMaskWallet implements WalletProvider {
  name = "MetaMask";
  id = "metamask";
  icon = "M";
  color = "bg-orange-500";

  isInstalled(): boolean {
    return typeof window !== "undefined" && !!window.ethereum?.isMetaMask;
  }

  async connect(): Promise<WalletInfo> {
    if (!this.isInstalled()) {
      throw new Error("MetaMask is not installed");
    }

    try {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock wallet connection for demo
      const mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
      const mockBalance = (Math.random() * 10).toFixed(4);
      
      return {
        address: mockAddress,
        balance: mockBalance,
        chainId: 1, // Ethereum mainnet
        isConnected: true,
      };
    } catch (error) {
      throw new Error("Failed to connect to MetaMask");
    }
  }

  async disconnect(): Promise<void> {
    // MetaMask doesn't have a programmatic disconnect method
    // User needs to manually disconnect from the extension
  }

  async getBalance(address: string): Promise<string> {
    // Mock balance retrieval
    return (Math.random() * 10).toFixed(4);
  }

  async switchNetwork(chainId: number): Promise<void> {
    // Mock network switching
    console.log(`Switching to network ${chainId}`);
  }
}

export class WalletConnectWallet implements WalletProvider {
  name = "WalletConnect";
  id = "walletconnect";
  icon = "W";
  color = "bg-blue-500";

  isInstalled(): boolean {
    return true; // WalletConnect doesn't require installation
  }

  async connect(): Promise<WalletInfo> {
    try {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock wallet connection for demo
      const mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
      const mockBalance = (Math.random() * 10).toFixed(4);
      
      return {
        address: mockAddress,
        balance: mockBalance,
        chainId: 1,
        isConnected: true,
      };
    } catch (error) {
      throw new Error("Failed to connect via WalletConnect");
    }
  }

  async disconnect(): Promise<void> {
    // Mock disconnect
  }

  async getBalance(address: string): Promise<string> {
    return (Math.random() * 10).toFixed(4);
  }

  async switchNetwork(chainId: number): Promise<void> {
    console.log(`Switching to network ${chainId}`);
  }
}

export class CoinbaseWallet implements WalletProvider {
  name = "Coinbase Wallet";
  id = "coinbase";
  icon = "C";
  color = "bg-blue-600";

  isInstalled(): boolean {
    return typeof window !== "undefined" && !!window.ethereum?.isCoinbaseWallet;
  }

  async connect(): Promise<WalletInfo> {
    try {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      // Mock wallet connection for demo
      const mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
      const mockBalance = (Math.random() * 10).toFixed(4);
      
      return {
        address: mockAddress,
        balance: mockBalance,
        chainId: 1,
        isConnected: true,
      };
    } catch (error) {
      throw new Error("Failed to connect to Coinbase Wallet");
    }
  }

  async disconnect(): Promise<void> {
    // Mock disconnect
  }

  async getBalance(address: string): Promise<string> {
    return (Math.random() * 10).toFixed(4);
  }

  async switchNetwork(chainId: number): Promise<void> {
    console.log(`Switching to network ${chainId}`);
  }
}

export class WalletService {
  private static instance: WalletService;
  private providers: Map<string, WalletProvider> = new Map();
  private currentWallet: WalletProvider | null = null;
  private walletInfo: WalletInfo | null = null;

  private constructor() {
    this.initializeProviders();
  }

  static getInstance(): WalletService {
    if (!WalletService.instance) {
      WalletService.instance = new WalletService();
    }
    return WalletService.instance;
  }

  private initializeProviders() {
    const providers = [
      new MetaMaskWallet(),
      new WalletConnectWallet(),
      new CoinbaseWallet(),
    ];

    providers.forEach(provider => {
      this.providers.set(provider.id, provider);
    });
  }

  getAvailableWallets(): WalletProvider[] {
    return Array.from(this.providers.values());
  }

  getWallet(id: string): WalletProvider | undefined {
    return this.providers.get(id);
  }

  async connectWallet(walletId: string): Promise<WalletInfo> {
    const provider = this.providers.get(walletId);
    if (!provider) {
      throw new Error(`Wallet provider ${walletId} not found`);
    }

    try {
      const walletInfo = await provider.connect();
      this.currentWallet = provider;
      this.walletInfo = walletInfo;
      return walletInfo;
    } catch (error) {
      throw error;
    }
  }

  async disconnectWallet(): Promise<void> {
    if (this.currentWallet) {
      await this.currentWallet.disconnect();
      this.currentWallet = null;
      this.walletInfo = null;
    }
  }

  getCurrentWallet(): WalletProvider | null {
    return this.currentWallet;
  }

  getWalletInfo(): WalletInfo | null {
    return this.walletInfo;
  }

  isConnected(): boolean {
    return !!this.walletInfo?.isConnected;
  }

  async getBalance(): Promise<string | null> {
    if (!this.currentWallet || !this.walletInfo) {
      return null;
    }

    try {
      return await this.currentWallet.getBalance(this.walletInfo.address);
    } catch (error) {
      console.error("Failed to get wallet balance:", error);
      return null;
    }
  }

  async switchNetwork(chainId: number): Promise<void> {
    if (!this.currentWallet) {
      throw new Error("No wallet connected");
    }

    try {
      await this.currentWallet.switchNetwork(chainId);
      if (this.walletInfo) {
        this.walletInfo.chainId = chainId;
      }
    } catch (error) {
      throw new Error("Failed to switch network");
    }
  }

  formatAddress(address: string): string {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  formatBalance(balance: string, decimals: number = 4): string {
    const num = parseFloat(balance);
    return `${num.toFixed(decimals)} ETH`;
  }
}

export const walletService = WalletService.getInstance();

// Types for window ethereum object (for TypeScript)
declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      isCoinbaseWallet?: boolean;
      request?: (args: { method: string; params?: any[] }) => Promise<any>;
      on?: (event: string, handler: (data: any) => void) => void;
      removeListener?: (event: string, handler: (data: any) => void) => void;
    };
  }
}
