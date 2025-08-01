import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/use-wallet";
import { Loader2 } from "lucide-react";

interface WalletModalProps {
  open: boolean;
  onClose: () => void;
}

export function WalletModal({ open, onClose }: WalletModalProps) {
  const { connect, isConnecting } = useWallet();

  const walletOptions = [
    {
      name: "MetaMask",
      id: "metamask",
      icon: "M",
      color: "bg-orange-500",
    },
    {
      name: "WalletConnect",
      id: "walletconnect",
      icon: "W",
      color: "bg-blue-500",
    },
    {
      name: "Coinbase Wallet",
      id: "coinbase",
      icon: "C",
      color: "bg-blue-600",
    },
  ];

  const handleConnect = async (walletType: string) => {
    try {
      await connect(walletType);
      onClose();
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          {walletOptions.map((wallet) => (
            <Button
              key={wallet.id}
              variant="outline"
              className="w-full flex items-center justify-between p-4 h-auto"
              onClick={() => handleConnect(wallet.id)}
              disabled={isConnecting}
            >
              <div className="flex items-center">
                <div className={`w-8 h-8 ${wallet.color} rounded-lg flex items-center justify-center`}>
                  <span className="text-white font-bold text-sm">{wallet.icon}</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">{wallet.name}</span>
              </div>
              {isConnecting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </Button>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-6 text-center">
          By connecting a wallet, you agree to our Terms of Service and Privacy Policy
        </p>
      </DialogContent>
    </Dialog>
  );
}
