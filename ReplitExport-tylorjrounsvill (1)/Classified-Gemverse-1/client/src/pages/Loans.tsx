/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import GemLoanForm from '@/components/loans/GemLoanForm';
import CertificationLoanForm, { CertificationLoanApplication } from '@/components/loans/CertificationLoanForm';
import { useWallet } from '@/hooks/use-wallet';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { formatCrypto, formatDate } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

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

function Loans() {
  const { toast } = useToast();
  const { userId, balance } = useWallet();
  const [activeLoans, setActiveLoans] = useState<LoanPosition[]>([]);
  const [historicalLoans, setHistoricalLoans] = useState<LoanPosition[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRepaying, setIsRepaying] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (userId) {
      fetchLoans();
    }
  }, [userId]);

  const fetchLoans = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    try {
      const response = await apiRequest('GET', `/api/loans?userId=${userId}`);
      const loans = await response.json();
      
      // Split into active and historical loans
      const active = loans.filter((loan: LoanPosition) => loan.status === 'active');
      const historical = loans.filter((loan: LoanPosition) => loan.status !== 'active');
      
      setActiveLoans(active);
      setHistoricalLoans(historical);
    } catch (error) {
      console.error('Failed to fetch loans:', error);
      toast({
        title: 'Error',
        description: 'Failed to load your loans. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoanCreated = () => {
    fetchLoans();
  };

  const handleRepay = async (loanId: number) => {
    if (!userId) return;
    
    setIsRepaying({...isRepaying, [loanId]: true});
    
    try {
      const loan = activeLoans.find(l => l.id === loanId);
      if (!loan) return;
      
      if (balance < loan.totalRepayment) {
        toast({
          title: 'Insufficient Balance',
          description: 'You do not have enough CRGV tokens to repay this loan.',
          variant: 'destructive',
        });
        return;
      }
      
      const response = await apiRequest('POST', `/api/loans/${loanId}/repay`, {
        userId
      });
      
      toast({
        title: 'Loan Repaid',
        description: 'Your loan has been successfully repaid and your gemstone NFT has been unlocked.',
      });
      
      fetchLoans();
    } catch (error) {
      console.error('Failed to repay loan:', error);
      toast({
        title: 'Repayment Failed',
        description: 'There was an error processing your repayment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsRepaying({...isRepaying, [loanId]: false});
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-primary/20 text-primary border border-primary/30';
      case 'repaid':
        return 'bg-green-500/20 text-green-500 border border-green-500/30';
      case 'defaulted':
        return 'bg-destructive/20 text-destructive border border-destructive/30';
      default:
        return 'bg-secondary text-muted-foreground';
    }
  };

  const getLoanCard = (loan: LoanPosition) => (
    <Card key={loan.id} className="mb-4 bg-secondary">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-md bg-primary/20 mr-3 overflow-hidden">
              {loan.gemstone.imageUrl && (
                <img src={loan.gemstone.imageUrl} alt={loan.gemstone.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div>
              <h4 className="text-foreground font-medium">{loan.gemstone.name}</h4>
              <p className="text-xs text-muted-foreground">{loan.gemstone.type} - {loan.gemstone.certification}</p>
            </div>
          </div>
          <Badge className={getStatusBadgeColor(loan.status)}>
            {loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
          <div>
            <p className="text-xs text-muted-foreground">Loan Amount</p>
            <p className="text-sm text-foreground">{formatCrypto(loan.amount)} CRGV</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Repayment Amount</p>
            <p className="text-sm text-foreground">{formatCrypto(loan.totalRepayment)} CRGV</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Interest Rate</p>
            <p className="text-sm text-foreground">{loan.interestRate.toFixed(2)}% APR</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="text-sm text-foreground">{loan.duration} Days</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Start Date</p>
            <p className="text-sm text-foreground">{formatDate(new Date(loan.startDate))}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Due Date</p>
            <p className="text-sm text-foreground">{formatDate(new Date(loan.dueDate))}</p>
          </div>
        </div>
        
        {loan.status === 'active' && (
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => handleRepay(loan.id)}
            disabled={isRepaying[loan.id] || balance < loan.totalRepayment}
          >
            {isRepaying[loan.id] ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></span>
                Processing...
              </>
            ) : (
              `Repay ${formatCrypto(loan.totalRepayment)} CRGV`
            )}
          </Button>
        )}
        
        {loan.status === 'repaid' && (
          <div className="text-center text-xs text-green-500 py-2">
            Repaid on {formatDate(new Date(loan.dueDate))}
          </div>
        )}
        
        {loan.status === 'defaulted' && (
          <div className="text-center text-xs text-destructive py-2">
            Defaulted - Gemstone NFT liquidated
          </div>
        )}
      </CardContent>
    </Card>
  );

  const [loanType, setLoanType] = useState<'cash' | 'certification'>('cash');

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Gemstone-Backed Loans</h1>
      
      <Tabs value={loanType} onValueChange={(value) => setLoanType(value as 'cash' | 'certification')} className="mb-8">
        <TabsList className="w-full max-w-md mx-auto">
          <TabsTrigger value="cash" className="flex-1">Cash Loans</TabsTrigger>
          <TabsTrigger value="certification" className="flex-1">Certification Program</TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          {loanType === 'cash' && (
            <div className="bg-muted/30 border border-primary/10 rounded-lg p-4 mb-6">
              <h3 className="font-medium mb-2">Gemstone-Backed Cash Loans</h3>
              <p className="text-sm text-muted-foreground">
                Use your gemstone NFTs as collateral to get instant loans. Lock your gemstone NFT and receive CRGV tokens immediately.
                Repay your loan with interest to unlock your NFT, or risk having your collateral liquidated if you default.
              </p>
            </div>
          )}
          
          {loanType === 'certification' && (
            <div className="bg-muted/30 border border-primary/10 rounded-lg p-4 mb-6">
              <h3 className="font-medium mb-2">Free Certification Program</h3>
              <p className="text-sm text-muted-foreground">
                Send us your physical gemstone for professional certification at no upfront cost. In exchange, we create an NFT 
                and you agree to share a percentage of the NFT's value. Once your revenue share obligation is paid, you can exchange 
                the NFT for your physical gemstone or trade it freely in the marketplace.
              </p>
            </div>
          )}
        </div>
      </Tabs>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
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
        
        <div className="lg:col-span-2">
          <Card className="bg-secondary">
            <CardContent className="p-6">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Your Loans</h3>
              
              <Tabs defaultValue="active">
                <TabsList className="w-full mb-4">
                  <TabsTrigger value="active" className="flex-1">Active Loans</TabsTrigger>
                  <TabsTrigger value="history" className="flex-1">Loan History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="active" className="mt-0">
                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                      <p className="text-muted-foreground mt-2">Loading your loans...</p>
                    </div>
                  ) : activeLoans.length > 0 ? (
                    <div className="space-y-4">
                      {activeLoans.map(loan => getLoanCard(loan))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">You don't have any active loans.</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="history" className="mt-0">
                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                      <p className="text-muted-foreground mt-2">Loading your loan history...</p>
                    </div>
                  ) : historicalLoans.length > 0 ? (
                    <div className="space-y-4">
                      {historicalLoans.map(loan => getLoanCard(loan))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">You don't have any loan history.</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Loans;