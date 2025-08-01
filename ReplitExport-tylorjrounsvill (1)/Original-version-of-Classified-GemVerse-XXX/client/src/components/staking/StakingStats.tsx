/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { InfoIcon } from 'lucide-react';
import { formatCrypto, formatDate, addDays } from '@/lib/utils';
import { useWallet } from '@/hooks/use-wallet';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface StakingPosition {
  amount: number;
  duration: number;
  apy: number;
  startDate: Date;
  endDate: Date;
  claimedRewards: number;
}

function StakingStats() {
  const { toast } = useToast();
  const { userId } = useWallet();
  const [stakingData, setStakingData] = useState<{
    positions: StakingPosition[];
    totalStaked: number;
    earnedRewards: number;
    lockUntil: Date | null;
    currentApy: number;
  }>({
    positions: [],
    totalStaked: 150,
    earnedRewards: 3.25,
    lockUntil: addDays(new Date(), 90),
    currentApy: 12
  });
  
  const [platformStats, setPlatformStats] = useState({
    totalValueLocked: 2450000,
    stakingParticipation: 4320,
    tlvPercentage: 65,
    participationPercentage: 42
  });
  
  useEffect(() => {
    // In a real app, this would fetch the user's staking positions
    const fetchStakingData = async () => {
      if (userId) {
        try {
          const response = await fetch(`/api/staking?userId=${userId}`);
          // Mocked for the demo
          const positions = [{
            amount: 150,
            duration: 90,
            apy: 12,
            startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
            endDate: addDays(new Date(), 75), // 75 days from now
            claimedRewards: 0
          }];
          
          // Calculate total staked and rewards
          let totalStaked = 0;
          let latestEndDate: Date | null = null;
          
          positions.forEach(pos => {
            totalStaked += pos.amount;
            
            // Find the latest end date
            if (!latestEndDate || pos.endDate > latestEndDate) {
              latestEndDate = pos.endDate;
            }
          });
          
          // Calculate current rewards based on APY and time passed
          const earnedRewards = positions.reduce((total, pos) => {
            const daysPassed = (Date.now() - pos.startDate.getTime()) / (24 * 60 * 60 * 1000);
            const daysTotal = (pos.endDate.getTime() - pos.startDate.getTime()) / (24 * 60 * 60 * 1000);
            const rewardsRate = pos.apy / 100 / 365; // Daily rate
            const rewards = pos.amount * rewardsRate * daysPassed;
            return total + rewards;
          }, 0);
          
          setStakingData({
            positions,
            totalStaked,
            earnedRewards: parseFloat(earnedRewards.toFixed(2)),
            lockUntil: latestEndDate,
            currentApy: positions.length > 0 ? positions[0].apy : 0
          });
        } catch (error) {
          console.error("Failed to fetch staking data:", error);
        }
      }
    };
    
    fetchStakingData();
  }, [userId]);
  
  const handleClaimRewards = async () => {
    if (!userId || stakingData.earnedRewards <= 0) return;
    
    try {
      // This would be a real API call in production
      await apiRequest('POST', `/api/staking/${userId}/claim`, {
        amount: stakingData.earnedRewards
      });
      
      toast({
        title: 'Rewards Claimed',
        description: `${formatCrypto(stakingData.earnedRewards)} CRGV has been added to your wallet.`,
      });
      
      // Update the staking data
      setStakingData(prev => ({
        ...prev,
        earnedRewards: 0
      }));
    } catch (error) {
      toast({
        title: 'Claim Failed',
        description: 'Failed to claim rewards. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const handleUnstake = async () => {
    if (!userId || stakingData.totalStaked <= 0) return;
    
    try {
      // This would be a real API call in production
      await apiRequest('POST', `/api/staking/${userId}/unstake`, {});
      
      const now = new Date();
      const isEarly = stakingData.lockUntil ? now < stakingData.lockUntil : false;
      const penalty = isEarly ? 0.05 : 0;
      const amountReceived = stakingData.totalStaked * (1 - penalty);
      
      toast({
        title: isEarly ? 'Early Unstaking' : 'Unstaking Complete',
        description: `${formatCrypto(amountReceived)} CRGV has been added to your wallet.${isEarly ? ' Early withdrawal fee applied.' : ''}`,
      });
      
      // Update the staking data
      setStakingData({
        positions: [],
        totalStaked: 0,
        earnedRewards: 0,
        lockUntil: null,
        currentApy: 0
      });
    } catch (error) {
      toast({
        title: 'Unstake Failed',
        description: 'Failed to unstake your position. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-secondary p-6 rounded-lg">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Your Staking Overview</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-muted-foreground text-sm">Currently Staked</p>
            <p className="text-foreground text-xl font-semibold mt-1">{formatCrypto(stakingData.totalStaked)} CRGV</p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-muted-foreground text-sm">Earned Rewards</p>
            <p className="text-primary text-xl font-semibold mt-1">{formatCrypto(stakingData.earnedRewards)} CRGV</p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-muted-foreground text-sm">Locked Until</p>
            <p className="text-foreground text-xl font-semibold mt-1">
              {stakingData.lockUntil ? formatDate(stakingData.lockUntil) : 'N/A'}
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-muted-foreground text-sm">Current APY</p>
            <p className="text-accent text-xl font-semibold mt-1">{stakingData.currentApy}%</p>
          </div>
        </div>

        <div className="mt-4 flex">
          <Button
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary/10 mr-2"
            onClick={handleClaimRewards}
            disabled={stakingData.earnedRewards <= 0}
          >
            Claim Rewards
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-accent text-accent hover:bg-accent/10 ml-2"
            onClick={handleUnstake}
            disabled={stakingData.totalStaked <= 0}
          >
            Unstake
          </Button>
        </div>
      </Card>

      <Card className="bg-secondary p-6 rounded-lg">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Platform Statistics</h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-foreground/80">Total Value Locked</span>
              <span className="text-foreground">{formatCrypto(platformStats.totalValueLocked)} CRGV</span>
            </div>
            <Progress value={platformStats.tlvPercentage} className="h-2 bg-muted" indicatorClassName="bg-primary" />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-foreground/80">Staking Participation</span>
              <span className="text-foreground">{platformStats.stakingParticipation.toLocaleString()} Users</span>
            </div>
            <Progress value={platformStats.participationPercentage} className="h-2 bg-muted" indicatorClassName="bg-accent" />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mt-1 shrink-0">
                <InfoIcon className="text-primary h-5 w-5" />
              </div>
              <div className="ml-3">
                <p className="text-foreground/80 text-sm">
                  Staking your CRGV tokens not only earns rewards but also gives you discounted certification fees and early access to exclusive gem drops.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default StakingStats;
