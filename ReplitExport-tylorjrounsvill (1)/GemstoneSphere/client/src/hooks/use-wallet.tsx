import { createContext, useContext, useState, ReactNode } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "./use-auth";

interface WalletContextType {
  walletAddress: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  connect: (walletType: string) => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [walletAddress, setWalletAddress] = useState<string | null>(user?.walletAddress || null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = async (walletType: string) => {
    setIsConnecting(true);
    try {
      // Simulate wallet connection based on type
      let mockAddress: string;
      
      switch (walletType) {
        case "metamask":
          mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
          break;
        case "walletconnect":
          mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
          break;
        case "coinbase":
          mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
          break;
        default:
          throw new Error("Unsupported wallet type");
      }

      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setWalletAddress(mockAddress);
      
      // Update user's wallet address if logged in
      if (user) {
        await apiRequest("PATCH", `/api/users/${user.id}/wallet`, { walletAddress: mockAddress });
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    setWalletAddress(null);
  };

  return (
    <WalletContext.Provider value={{
      walletAddress,
      isConnected: !!walletAddress,
      isConnecting,
      connect,
      disconnect,
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
