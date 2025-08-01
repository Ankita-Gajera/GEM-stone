import React from 'react';
import StakingPanel from '@/components/staking/StakingPanel';
import StakingStats from '@/components/staking/StakingStats';
import { useWallet } from '@/hooks/use-wallet';
import { useToast } from '@/hooks/use-toast';

function Staking() {
  const { toast } = useToast();
  const { userId, connect, balance } = useWallet();

  const handleStake = (amount: number, duration: number) => {
    // This would normally call an API endpoint to process the staking
    // For this demo, we're just showing a toast notification
    toast({
      title: "Staking Processed",
      description: `You've staked ${amount} CRGV for ${duration} days.`,
    });
  };

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-foreground">CRGV <span className="text-accent">Staking</span> Program</h2>
          <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Earn rewards while providing liquidity to the Classified Rare GemVerse ecosystem</p>
        </div>

        {!userId ? (
          <div className="max-w-md mx-auto text-center bg-secondary p-8 rounded-lg">
            <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Connect Your Wallet</h3>
            <p className="text-foreground/80 mb-6">
              You need to connect your wallet to access the staking features.
            </p>
            <button 
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold"
              onClick={connect}
            >
              Connect Wallet
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Staking Panel */}
            <StakingPanel onStake={handleStake} />

            {/* Staking Stats */}
            <StakingStats />
          </div>
        )}

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-secondary p-6 rounded-lg">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">Community-Powered</h3>
            <p className="text-foreground/80">
              Our staking program is designed to benefit the entire GemVerse community. By staking, you help maintain liquidity in our marketplace.
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-lg">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">Flexible Durations</h3>
            <p className="text-foreground/80">
              Choose the staking period that works best for you. Longer durations offer higher APY rates, rewarding your commitment.
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-lg">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">Competitive Returns</h3>
            <p className="text-foreground/80">
              Our staking program offers some of the most competitive APY rates in the crypto space, ranging from 8% to 18%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Staking;
