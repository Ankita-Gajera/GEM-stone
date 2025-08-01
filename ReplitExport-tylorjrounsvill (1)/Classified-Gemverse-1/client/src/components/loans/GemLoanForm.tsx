/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useWallet } from '@/hooks/use-wallet';
import { useToast } from '@/hooks/use-toast';
import { formatCrypto, formatPrice } from '@/lib/utils';
import { GemstoneItem } from '@/data/mockGemstones';
import { apiRequest } from '@/lib/queryClient';

interface GemLoanFormProps {
  onLoanCreated?: (loanAmount: number, gemstoneId: number, duration: number) => void;
}

function GemLoanForm({ onLoanCreated }: GemLoanFormProps) {
  const { toast } = useToast();
  const { userId } = useWallet();
  const [userGemstones, setUserGemstones] = useState<GemstoneItem[]>([]);
  const [selectedGemstone, setSelectedGemstone] = useState<GemstoneItem | null>(null);
  const [loanToValueRatio, setLoanToValueRatio] = useState(50); // Default at 50%
  const [loanAmount, setLoanAmount] = useState<string>('');
  const [duration, setDuration] = useState<30 | 90 | 180>(90);
  const [isLoading, setIsLoading] = useState(false);
  const [maxLoanAmount, setMaxLoanAmount] = useState(0);

  // Fetch user's gemstones
  useEffect(() => {
    const fetchUserGemstones = async () => {
      if (!userId) return;
      
      try {
        const response = await apiRequest('GET', `/api/gemstones?ownerId=${userId}`);
        const gemstones = await response.json();
        // Filter to only include gemstones that are not already used as collateral
        const availableGemstones = gemstones.filter((g: GemstoneItem) => !g.inLoan);
        setUserGemstones(availableGemstones);
      } catch (error) {
        console.error('Failed to fetch user gemstones:', error);
        toast({
          title: 'Failed to Load',
          description: 'Could not load your gemstones. Please try again.',
          variant: 'destructive',
        });
      }
    };

    fetchUserGemstones();
  }, [userId, toast]);

  // Calculate max loan amount when gemstone or LTV changes
  useEffect(() => {
    if (selectedGemstone) {
      const ltv = loanToValueRatio / 100;
      const max = selectedGemstone.price * ltv;
      setMaxLoanAmount(max);
      setLoanAmount(max.toFixed(2));
    } else {
      setMaxLoanAmount(0);
      setLoanAmount('');
    }
  }, [selectedGemstone, loanToValueRatio]);

  const handleGemstoneSelect = (gemstoneId: string) => {
    const gemstone = userGemstones.find(g => g.id.toString() === gemstoneId);
    setSelectedGemstone(gemstone || null);
  };

  const handleLoanAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numValue = parseFloat(value);
    
    if (value === '' || isNaN(numValue)) {
      setLoanAmount('');
      return;
    }
    
    if (numValue > maxLoanAmount) {
      setLoanAmount(maxLoanAmount.toFixed(2));
    } else {
      setLoanAmount(value);
    }
  };

  const handleLTVChange = (value: number[]) => {
    setLoanToValueRatio(value[0]);
  };

  const handleDurationSelect = (days: 30 | 90 | 180) => {
    setDuration(days);
  };

  const getInterestRate = () => {
    // Higher LTV = higher interest rate
    const baseRate = 8; // Base annual interest rate
    const ltvPremium = (loanToValueRatio - 50) * 0.2; // 0.2% increase per 1% LTV over 50%
    
    // Shorter duration = higher APR
    const durationFactor = duration === 30 ? 1.2 : 
                          duration === 90 ? 1.0 : 0.8;
    
    return (baseRate + Math.max(0, ltvPremium)) * durationFactor;
  };

  const getTotalRepayment = () => {
    if (!loanAmount) return 0;
    
    const principal = parseFloat(loanAmount);
    const apr = getInterestRate() / 100;
    const years = duration / 365;
    
    // Simple interest: P × (1 + r × t)
    return principal * (1 + apr * years);
  };

  const handleRequestLoan = async () => {
    if (!selectedGemstone || !loanAmount || parseFloat(loanAmount) <= 0) {
      toast({
        title: 'Invalid Loan Details',
        description: 'Please select a gemstone and enter a valid loan amount.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      // In a real app, this would call the API
      if (userId) {
        const response = await apiRequest('POST', '/api/loans', {
          userId,
          gemstoneId: selectedGemstone.id,
          amount: parseFloat(loanAmount),
          duration,
          interestRate: getInterestRate(),
          loanToValueRatio,
          totalRepayment: getTotalRepayment()
        });
        
        const data = await response.json();
        
        toast({
          title: 'Loan Approved',
          description: `You've received ${formatCrypto(parseFloat(loanAmount))} CRGV using your ${selectedGemstone.name} as collateral.`,
        });
        
        // Call the onLoanCreated callback if provided
        if (onLoanCreated) {
          onLoanCreated(parseFloat(loanAmount), selectedGemstone.id, duration);
        }
        
        // Reset form
        setSelectedGemstone(null);
        setLoanToValueRatio(50);
        setLoanAmount('');
      } else {
        throw new Error('User not logged in');
      }
    } catch (error) {
      console.error('Loan request failed:', error);
      toast({
        title: 'Loan Request Failed',
        description: 'There was an error processing your loan request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-secondary p-6 rounded-lg">
      <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Instant Gemstone Loans</h3>
      
      <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <h4 className="text-md font-semibold text-primary mb-2">How Gemstone Loans Work</h4>
        <p className="text-sm text-foreground/80 mb-2">
          Use your gemstone NFTs as collateral to get instant loans. The loan amount is based on your gemstone's value and the loan-to-value ratio you select.
        </p>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">Select Gemstone</div>
            <div className="text-primary">Secure Collateral</div>
          </div>
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">Set LTV & Term</div>
            <div className="text-primary">Instant Approval</div>
          </div>
          <div className="bg-secondary/70 p-2 rounded-md text-center">
            <div className="font-medium mb-1">Repay</div>
            <div className="text-primary">Get NFT Back</div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div className="space-y-2">
          <Label className="text-foreground/80 text-sm">Select Gemstone NFT</Label>
          <Select onValueChange={handleGemstoneSelect}>
            <SelectTrigger className="w-full bg-muted border-secondary">
              <SelectValue placeholder="Choose a gemstone as collateral" />
            </SelectTrigger>
            <SelectContent>
              {userGemstones.length === 0 ? (
                <SelectItem value="none" disabled>No available gemstones</SelectItem>
              ) : (
                userGemstones.map((gem) => (
                  <SelectItem key={gem.id} value={gem.id.toString()}>
                    <div className="flex items-center">
                      <div className="w-6 h-6 rounded-md bg-primary/20 mr-2 overflow-hidden">
                        {gem.imageUrl && (
                          <img src={gem.imageUrl} alt={gem.name} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <span>{gem.name} - {formatPrice(gem.price)}</span>
                    </div>
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        {selectedGemstone && (
          <>
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-foreground/80">Gemstone Value</span>
                <span className="text-foreground font-semibold">{formatPrice(selectedGemstone.price)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-foreground/80">Type</span>
                <span className="text-foreground">{selectedGemstone.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/80">Certification</span>
                <span className="text-foreground">{selectedGemstone.certification}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between mb-1">
                <Label className="text-foreground/80 text-sm">Loan-to-Value Ratio: {loanToValueRatio}%</Label>
                <span className="text-xs text-primary">{loanToValueRatio < 60 ? 'Safe' : loanToValueRatio < 75 ? 'Medium' : 'High Risk'}</span>
              </div>
              <Slider
                defaultValue={[50]}
                max={85}
                min={30}
                step={5}
                value={[loanToValueRatio]}
                onValueChange={handleLTVChange}
                className="my-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>30%</span>
                <span>60%</span>
                <span>85%</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground/80 text-sm">Loan Amount (CRGV)</Label>
              <div className="relative">
                <Input
                  type="text"
                  value={loanAmount}
                  onChange={handleLoanAmountChange}
                  className="w-full bg-muted border-secondary focus:border-primary text-foreground font-mono pr-16"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-foreground/80">
                  CRGV
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Max: {formatCrypto(maxLoanAmount)} CRGV</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground/80 text-sm">Loan Duration</Label>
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
                <span className="text-foreground/80">Interest Rate (APR)</span>
                <span className="text-primary font-semibold">{getInterestRate().toFixed(2)}%</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-foreground/80">Loan Amount</span>
                <span className="text-foreground">{formatCrypto(parseFloat(loanAmount || '0'))} CRGV</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-foreground/80">Total Repayment</span>
                <span className="text-foreground">{formatCrypto(getTotalRepayment())} CRGV</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/80">Due Date</span>
                <span className="text-foreground">{new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-4">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={handleRequestLoan}
                disabled={isLoading || !loanAmount || parseFloat(loanAmount) <= 0}
              >
                {isLoading ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></span>
                    Processing...
                  </>
                ) : (
                  'Get Instant Loan'
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Your gemstone will be locked as collateral until loan repayment
              </p>
            </div>
          </>
        )}

        {!selectedGemstone && userGemstones.length > 0 && (
          <div className="text-center text-muted-foreground py-6">
            Select a gemstone to continue
          </div>
        )}

        {userGemstones.length === 0 && (
          <div className="text-center text-muted-foreground py-6">
            You don't have any gemstones available to use as collateral.
            <Button variant="link" className="block mx-auto mt-2">
              Visit Marketplace
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export default GemLoanForm;