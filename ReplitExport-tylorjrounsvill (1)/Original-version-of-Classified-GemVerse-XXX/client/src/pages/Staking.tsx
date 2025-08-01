/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StakingPanel from '@/components/staking/StakingPanel';
import StakingStats from '@/components/staking/StakingStats';
import GemLoanForm from '@/components/loans/GemLoanForm';
import CertificationLoanForm, { CertificationLoanApplication } from '@/components/loans/CertificationLoanForm';
import { useWallet } from '@/hooks/use-wallet';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { formatCrypto, formatDate } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Lock, CreditCard, FileText, Clock, DollarSign } from 'lucide-react';

// Define loan position interface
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

function Staking() {
  const { toast } = useToast();
  const { userId, connect, balance } = useWallet();
  const [loans, setLoans] = useState<LoanPosition[]>([]);
  const [loanType, setLoanType] = useState<'cash' | 'certification'>('cash');

  const handleStake = (amount: number, duration: number) => {
    toast({
      title: "Staking Processed",
      description: `You've staked ${amount} CRGV for ${duration} days.`,
    });
  };

  const handleLoanCreated = (loanData: any) => {
    toast({
      title: "Loan Request Submitted",
      description: "Your gemstone loan request has been submitted for review.",
    });
  };

  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Staking & Loans</h1>
          <p className="text-muted-foreground mt-1">
            Stake tokens to earn rewards or get loans against your gemstones
          </p>
        </div>
      </div>

      <Tabs defaultValue="staking" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="staking">
            <Lock className="w-4 h-4 mr-2" />
            Staking
          </TabsTrigger>
          <TabsTrigger value="loans">
            <CreditCard className="w-4 h-4 mr-2" />
            Loans
          </TabsTrigger>
        </TabsList>

        <TabsContent value="staking" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-heading font-bold text-foreground">CRGV <span className="text-accent">Staking</span> Program</h2>
            <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Earn rewards while providing liquidity to the Classified Rare GemVerse ecosystem</p>
          </div>

          {!userId ? (
            <div className="max-w-md mx-auto text-center bg-secondary p-8 rounded-lg">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Connect Your Wallet</h3>
              <p className="text-foreground/70 mb-6">Connect your wallet to start staking CRGV tokens and earning rewards</p>
              <button 
                onClick={connect}
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                Connect Wallet
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              <StakingStats />
              <StakingPanel onStake={handleStake} />
            </div>
          )}
        </TabsContent>

        <TabsContent value="loans" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Loan Options</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={loanType === 'cash' ? 'default' : 'outline'}
                          onClick={() => setLoanType('cash')}
                          className="justify-start"
                        >
                          <DollarSign className="h-4 w-4 mr-2" />
                          Cash Loan
                        </Button>
                        <Button
                          variant={loanType === 'certification' ? 'default' : 'outline'}
                          onClick={() => setLoanType('certification')}
                          className="justify-start"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          Certification
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">How it works:</h4>
                      {loanType === 'cash' ? (
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>• Use your certified gemstones as collateral</p>
                          <p>• Get up to 70% of gemstone value in CRGV</p>
                          <p>• Competitive interest rates starting at 8%</p>
                          <p>• Flexible repayment terms</p>
                        </div>
                      ) : (
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>• Send your loose gemstones for certification</p>
                          <p>• We cover certification costs upfront</p>
                          <p>• You receive 3D-scanned NFT upon completion</p>
                          <p>• Repay with a percentage of NFT value</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:col-span-3">
              {loanType === 'cash' ? (
                <GemLoanForm onLoanCreated={handleLoanCreated} />
              ) : (
                <CertificationLoanForm onSubmit={(application: CertificationLoanApplication) => {
                  toast({
                    title: "Application Submitted",
                    description: "Your certification loan application has been submitted. We'll review it shortly.",
                  });
                }} />
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Staking;