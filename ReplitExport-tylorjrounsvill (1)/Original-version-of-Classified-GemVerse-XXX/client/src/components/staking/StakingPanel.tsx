/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useWallet } from '@/hooks/use-wallet';
import { useToast } from '@/hooks/use-toast';
import { formatCrypto } from '@/lib/utils';
import { apiRequest } from '@/lib/queryClient';

interface StakingPanelProps {
  onStake?: (amount: number, duration: number) => void;
}

function StakingPanel({ onStake }: StakingPanelProps) {
  const { toast } = useToast();
  const { balance, userId } = useWallet();
  const [amount, setAmount] = useState('');
  const [duration, setDuration] = useState<30 | 90 | 180>(90);
  const [isStaking, setIsStaking] = useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
  };

  const handleMaxClick = () => {
    setAmount(balance.toString());
  };

  const handleDurationSelect = (days: 30 | 90 | 180) => {
    setDuration(days);
  };

  const getAPY = () => {
    switch (duration) {
      case 30:
        return 8;
      case 90:
        return 12;
      case 180:
        return 18;
      default:
        return 12;
    }
  };

  const handleStake = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid amount to stake.',
        variant: 'destructive',
      });
      return;
    }

    if (parseFloat(amount) > balance) {
      toast({
        title: 'Insufficient Balance',
        description: 'You do not have enough CRGV tokens to stake this amount.',
        variant: 'destructive',
      });
      return;
    }

    setIsStaking(true);

    try {
      // In a real app, this would call the API
      if (userId) {
        const response = await apiRequest('POST', '/api/staking', {
          userId,
          amount: parseFloat(amount),
          duration,
          apy: getAPY()
        });
        
        const data = await response.json();
        
        toast({
          title: 'Staking Successful',
          description: `You have staked ${formatCrypto(parseFloat(amount))} CRGV for ${duration} days.`,
        });
      } else {
        throw new Error('User not logged in');
      }

      // Call the onStake callback if provided
      if (onStake) {
        onStake(parseFloat(amount), duration);
      }

      // Reset form
      setAmount('');
    } catch (error) {
      console.error('Staking failed:', error);
      toast({
        title: 'Staking Failed',
        description: 'There was an error processing your staking request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsStaking(false);
    }
  };

  return (
    <Card className="bg-secondary p-6 rounded-lg">
      <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Stake Your CRGV Tokens</h3>
      
      <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <h4 className="text-md font-semibold text-primary mb-2">How Staking Works</h4>
        <p className="text-sm text-foreground/80 mb-2">
          Your staked tokens provide liquidity for gemstone-backed loans. When gemstone owners borrow against their NFTs, 
          the interest they pay is distributed to stakers as rewards.
        </p>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">You Stake</div>
            <div className="text-primary">Earn APY</div>
          </div>
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">Pool Funds</div>
            <div className="text-primary">Finance Loans</div>
          </div>
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">Loan Interest</div>
            <div className="text-primary">Your Rewards</div>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-6">
        <div className="space-y-2">
          <Label className="text-foreground/80 text-sm">Amount to Stake</Label>
          <div className="relative">
            <Input
              type="text"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              className="w-full bg-muted border-secondary focus:border-primary text-foreground font-mono pr-16"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-foreground/80">
              CRGV
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Available: {formatCrypto(balance)} CRGV</span>
            <Button 
              variant="link" 
              className="text-primary p-0 h-auto"
              onClick={handleMaxClick}
            >
              MAX
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-foreground/80 text-sm">Staking Period</Label>
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant={duration === 30 ? "default" : "outline"}
              className={duration === 30 ? "bg-primary/20 text-primary border border-primary" : "bg-muted border-secondary"}
              onClick={() => handleDurationSelect(30)}
            >
              30 Days
            </Button>
            <Button
              variant={duration === 90 ? "default" : "outline"}
              className={duration === 90 ? "bg-primary/20 text-primary border border-primary" : "bg-muted border-secondary"}
              onClick={() => handleDurationSelect(90)}
            >
              90 Days
            </Button>
            <Button
              variant={duration === 180 ? "default" : "outline"}
              className={duration === 180 ? "bg-primary/20 text-primary border border-primary" : "bg-muted border-secondary"}
              onClick={() => handleDurationSelect(180)}
            >
              180 Days
            </Button>
          </div>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <div className="flex justify-between mb-2">
            <span className="text-foreground/80">Estimated APY</span>
            <span className="text-primary font-semibold">{getAPY()}%</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-foreground/80">Lock Period</span>
            <span className="text-foreground">{duration} Days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/80">Early Withdrawal Fee</span>
            <span className="text-destructive">5%</span>
          </div>
        </div>

        <div className="pt-4">
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={handleStake}
            disabled={isStaking || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
          >
            {isStaking ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></span>
                Staking...
              </>
            ) : (
              'Stake Now'
            )}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            You'll receive stCRGV tokens representing your staked position
          </p>
        </div>
      </div>
    </Card>
  );
}

export default StakingPanel;
