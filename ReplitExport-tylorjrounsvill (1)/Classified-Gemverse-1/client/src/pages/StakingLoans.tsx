/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Award,
  Gem,
  Plus,
  Wallet,
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface StakingPosition {
  id: number;
  amount: number;
  apr: number;
  duration: number;
  startDate: Date;
  endDate: Date;
  earned: number;
  status: 'active' | 'completed' | 'pending';
}

interface LoanPosition {
  id: number;
  userId: number;
  gemstoneId: number;
  amount: number;
  interestRate: number;
  duration: number;
  startDate: Date;
  dueDate: Date;
  totalRepayment: number;
  status: 'active' | 'repaid' | 'defaulted';
  gemstone: {
    name: string;
    type: string;
    imageUrl: string;
    certification: string;
  };
}

// Mock data
const stakingPositions: StakingPosition[] = [
  {
    id: 1,
    amount: 5000,
    apr: 12.5,
    duration: 90,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-04-15'),
    earned: 156.25,
    status: 'active'
  },
  {
    id: 2,
    amount: 10000,
    apr: 15.0,
    duration: 180,
    startDate: new Date('2023-12-01'),
    endDate: new Date('2024-05-29'),
    earned: 742.50,
    status: 'active'
  }
];

const loanPositions: LoanPosition[] = [
  {
    id: 1,
    userId: 1,
    gemstoneId: 1,
    amount: 15000,
    interestRate: 8.5,
    duration: 90,
    startDate: new Date('2024-01-10'),
    dueDate: new Date('2024-04-10'),
    totalRepayment: 15318.75,
    status: 'active',
    gemstone: {
      name: 'Blue Sapphire',
      type: 'Sapphire',
      imageUrl: '/api/placeholder/100/100',
      certification: 'GIA Certified'
    }
  }
];

export default function StakingLoans() {
  const [activeTab, setActiveTab] = useState('staking');
  const [stakingAmount, setStakingAmount] = useState('');
  const [stakingDuration, setStakingDuration] = useState('90');

  const totalStaked = stakingPositions.reduce((sum, pos) => sum + pos.amount, 0);
  const totalEarned = stakingPositions.reduce((sum, pos) => sum + pos.earned, 0);
  const avgAPR = stakingPositions.reduce((sum, pos) => sum + pos.apr, 0) / stakingPositions.length;

  const activeLoanAmount = loanPositions
    .filter(loan => loan.status === 'active')
    .reduce((sum, loan) => sum + loan.amount, 0);

  const getAPRForDuration = (days: number) => {
    if (days <= 30) return 8.5;
    if (days <= 90) return 12.5;
    if (days <= 180) return 15.0;
    return 18.5;
  };

  const calculateStakingReward = () => {
    const amount = parseFloat(stakingAmount) || 0;
    const days = parseInt(stakingDuration);
    const apr = getAPRForDuration(days);
    return (amount * (apr / 100) * (days / 365));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Staking & Loans Hub</h1>
            <p className="text-lg text-muted-foreground">
              Earn rewards by staking tokens or get liquidity using your gemstones as collateral
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Staked</p>
                    <p className="text-2xl font-bold text-foreground">${totalStaked.toLocaleString()}</p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Earned</p>
                    <p className="text-2xl font-bold text-green-600">${totalEarned.toLocaleString()}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Average APR</p>
                    <p className="text-2xl font-bold text-blue-600">{avgAPR.toFixed(1)}%</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Loans</p>
                    <p className="text-2xl font-bold text-orange-600">${activeLoanAmount.toLocaleString()}</p>
                  </div>
                  <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Gem className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted">
              <TabsTrigger value="staking" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Staking
              </TabsTrigger>
              <TabsTrigger value="loans" className="flex items-center gap-2">
                <Gem className="h-4 w-4" />
                Loans
              </TabsTrigger>
            </TabsList>

            <TabsContent value="staking" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Staking Calculator */}
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5" />
                      New Staking Position
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="amount">Amount (USD)</Label>
                      <Input
                        id="amount"
                        placeholder="Enter amount"
                        value={stakingAmount}
                        onChange={(e) => setStakingAmount(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="duration">Duration</Label>
                      <select
                        id="duration"
                        className="w-full p-2 rounded-md border bg-background"
                        value={stakingDuration}
                        onChange={(e) => setStakingDuration(e.target.value)}
                      >
                        <option value="30">30 Days (8.5% APR)</option>
                        <option value="90">90 Days (12.5% APR)</option>
                        <option value="180">180 Days (15.0% APR)</option>
                        <option value="365">365 Days (18.5% APR)</option>
                      </select>
                    </div>

                    {stakingAmount && (
                      <div className="p-4 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">Estimated Rewards</p>
                        <p className="text-xl font-bold text-green-600">
                          ${calculateStakingReward().toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          APR: {getAPRForDuration(parseInt(stakingDuration))}%
                        </p>
                      </div>
                    )}

                    <Button className="w-full">
                      <Wallet className="h-4 w-4 mr-2" />
                      Stake Tokens
                    </Button>
                  </CardContent>
                </Card>

                {/* Active Staking Positions */}
                <div className="lg:col-span-2">
                  <Card className="bg-secondary">
                    <CardHeader>
                      <CardTitle>Active Staking Positions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {stakingPositions.map((position) => {
                          const timeLeft = position.endDate.getTime() - new Date().getTime();
                          const daysLeft = Math.max(0, Math.ceil(timeLeft / (1000 * 60 * 60 * 24)));
                          const progress = Math.min(100, ((new Date().getTime() - position.startDate.getTime()) / (position.endDate.getTime() - position.startDate.getTime())) * 100);

                          return (
                            <div key={position.id} className="p-4 bg-muted rounded-lg">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                    <TrendingUp className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-foreground">
                                      ${position.amount.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {position.apr}% APR • {position.duration} days
                                    </p>
                                  </div>
                                </div>
                                <Badge variant={position.status === 'active' ? 'default' : 'secondary'}>
                                  {position.status}
                                </Badge>
                              </div>

                              <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Progress</span>
                                  <span>{daysLeft} days left</span>
                                </div>
                                <Progress value={progress} className="h-2" />
                              </div>

                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="text-sm text-muted-foreground">Earned</p>
                                  <p className="font-semibold text-green-600">
                                    ${position.earned.toFixed(2)}
                                  </p>
                                </div>
                                <Button variant="outline" size="sm">
                                  <ArrowUpRight className="h-4 w-4 mr-1" />
                                  Claim
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="loans" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Loan Application */}
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5" />
                      Apply for Loan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-semibold mb-2">Loan Terms</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Interest rates: 6.5% - 12% APR</li>
                        <li>• Loan-to-value: Up to 60%</li>
                        <li>• Duration: 30-365 days</li>
                        <li>• Collateral: Certified gemstones</li>
                      </ul>
                    </div>

                    <Button className="w-full">
                      <Gem className="h-4 w-4 mr-2" />
                      Start Application
                    </Button>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">
                        Requires gemstone certification and appraisal
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Active Loans */}
                <div className="lg:col-span-2">
                  <Card className="bg-secondary">
                    <CardHeader>
                      <CardTitle>Active Loans</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {loanPositions.map((loan) => {
                          const timeLeft = loan.dueDate.getTime() - new Date().getTime();
                          const daysLeft = Math.max(0, Math.ceil(timeLeft / (1000 * 60 * 60 * 24)));
                          const progress = Math.min(100, ((new Date().getTime() - loan.startDate.getTime()) / (loan.dueDate.getTime() - loan.startDate.getTime())) * 100);

                          return (
                            <div key={loan.id} className="p-4 bg-muted rounded-lg">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className="h-12 w-12 bg-primary/10 rounded-lg overflow-hidden">
                                    <img 
                                      src={loan.gemstone.imageUrl} 
                                      alt={loan.gemstone.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-foreground">
                                      {loan.gemstone.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      ${loan.amount.toLocaleString()} • {loan.interestRate}% APR
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {loan.gemstone.certification}
                                    </p>
                                  </div>
                                </div>
                                <Badge variant={loan.status === 'active' ? 'default' : 'secondary'}>
                                  {loan.status}
                                </Badge>
                              </div>

                              <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Time Remaining</span>
                                  <span className={daysLeft <= 7 ? 'text-red-600' : ''}>
                                    {daysLeft} days left
                                  </span>
                                </div>
                                <Progress value={progress} className="h-2" />
                              </div>

                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="text-sm text-muted-foreground">Total Repayment</p>
                                  <p className="font-semibold text-foreground">
                                    ${loan.totalRepayment.toFixed(2)}
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" size="sm">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    Extend
                                  </Button>
                                  <Button size="sm">
                                    <ArrowDownRight className="h-4 w-4 mr-1" />
                                    Repay
                                  </Button>
                                </div>
                              </div>

                              {daysLeft <= 7 && (
                                <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded flex items-center gap-2">
                                  <AlertCircle className="h-4 w-4 text-red-600" />
                                  <span className="text-sm text-red-700">
                                    Payment due soon. Avoid liquidation by repaying early.
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}