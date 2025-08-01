import { useState, useEffect, useCallback } from 'react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface WalletState {
  address: string | null;
  balance: number;
  stakedBalance: number;
  userId: number | null;
  isConnecting: boolean;
}

export function useWallet() {
  const { toast } = useToast();
  const [state, setState] = useState<WalletState>({
    address: null,
    balance: 0,
    stakedBalance: 0,
    userId: null,
    isConnecting: false
  });
  
  // Check for stored wallet on mount
  useEffect(() => {
    const storedWallet = localStorage.getItem('wallet');
    if (storedWallet) {
      try {
        const parsed = JSON.parse(storedWallet);
        setState(prev => ({
          ...prev,
          address: parsed.address,
          balance: parsed.balance,
          stakedBalance: parsed.stakedBalance,
          userId: parsed.userId
        }));
      } catch (error) {
        console.error('Failed to parse stored wallet data');
        localStorage.removeItem('wallet');
      }
    }
  }, []);
  
  // Connect wallet function
  const connect = useCallback(async () => {
    if (state.isConnecting) return;
    
    setState(prev => ({ ...prev, isConnecting: true }));
    
    try {
      // Generate a mock wallet address
      const address = '0x' + Array(40).fill(0).map(() => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      
      // Connect to backend
      const response = await apiRequest('POST', '/api/wallet/connect', { walletAddress: address });
      const userData = await response.json();
      
      // Update state
      setState({
        address,
        balance: parseFloat(userData.balance),
        stakedBalance: parseFloat(userData.stakedBalance),
        userId: userData.id,
        isConnecting: false
      });
      
      // Store in localStorage
      localStorage.setItem('wallet', JSON.stringify({
        address,
        balance: parseFloat(userData.balance),
        stakedBalance: parseFloat(userData.stakedBalance),
        userId: userData.id
      }));
      
      toast({
        title: 'Wallet Connected',
        description: `Successfully connected to wallet ${address.substring(0, 6)}...${address.substring(address.length - 4)}`,
      });
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setState(prev => ({ ...prev, isConnecting: false }));
      
      toast({
        title: 'Connection Failed',
        description: 'Could not connect to wallet. Please try again.',
        variant: 'destructive',
      });
    }
  }, [state.isConnecting, toast]);
  
  // Disconnect wallet function
  const disconnect = useCallback(() => {
    setState({
      address: null,
      balance: 0,
      stakedBalance: 0,
      userId: null,
      isConnecting: false
    });
    localStorage.removeItem('wallet');
    
    toast({
      title: 'Wallet Disconnected',
      description: 'Your wallet has been disconnected.',
    });
  }, [toast]);
  
  // Add funds for testing
  const addFunds = useCallback(async (amount: number) => {
    if (!state.userId) return;
    
    try {
      // This would be a real API call in production
      // For demo we'll just update the state
      setState(prev => ({
        ...prev,
        balance: prev.balance + amount
      }));
      
      // Update localStorage
      const storedWallet = localStorage.getItem('wallet');
      if (storedWallet) {
        const parsed = JSON.parse(storedWallet);
        localStorage.setItem('wallet', JSON.stringify({
          ...parsed,
          balance: parsed.balance + amount
        }));
      }
      
      toast({
        title: 'Funds Added',
        description: `${amount} CRGV added to your wallet.`,
      });
    } catch (error) {
      console.error('Failed to add funds:', error);
      
      toast({
        title: 'Transaction Failed',
        description: 'Could not add funds to your wallet.',
        variant: 'destructive',
      });
    }
  }, [state.userId, toast]);
  
  return {
    ...state,
    connect,
    disconnect,
    addFunds
  };
}
