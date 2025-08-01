/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Gem, ChartLine, Store, IdCard, Headset, Coins, Lock } from 'lucide-react';
import Gem3DViewer from '@/components/ui/gem-3d-viewer';
import { useWallet } from '@/hooks/use-wallet';

const Home: React.FC = () => {
  const { address, connect } = useWallet();

  const features = [
    {
      icon: <IdCard className="text-primary text-xl" />,
      title: "NFT Certification",
      description: "Send your gemstones to our lab for 3D scanning and receive a unique NFT certificate of authenticity."
    },
    {
      icon: <Store className="text-accent text-xl" />,
      title: "Digital Marketplace",
      description: "Buy, sell, and trade NFT-backed gemstones in our marketplace with real gemstone value backing."
    },
    {
      icon: <ChartLine className="text-primary text-xl" />,
      title: "Live Price Charts",
      description: "Access real-time gemstone market data and price movements for informed trading decisions."
    },
    {
      icon: <Headset className="text-accent text-xl" />,
      title: "Metaverse Gallery",
      description: "Showcase your gemstone collection in our virtual metaverse space and interact with other collectors."
    },
    {
      icon: <Coins className="text-primary text-xl" />,
      title: "CRGV Stablecoin",
      description: "Use our USD-backed stablecoin for transactions with reduced fees and added platform benefits."
    },
    {
      icon: <Lock className="text-accent text-xl" />,
      title: "Staking Program",
      description: "Stake CRGV tokens to earn rewards and provide liquidity to the gemstone marketplace."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-background opacity-90 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                <span className="text-accent">Digital</span> Gemstone <span className="text-primary">Revolution</span>
              </h1>
              <p className="mt-4 text-lg text-foreground/80 max-w-lg">
                Certify, trade, and showcase your precious gemstones in the metaverse. Get accurate valuations backed by blockchain technology and 3D scanning.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 font-heading font-bold">
                  <Link href="/marketplace">Explore Marketplace</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent/10 px-6 py-3 font-heading font-semibold">
                  <Link href="/certification">Certify Your Gems</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-primary">
                    <Gem size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-primary">
                    <Gem size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-primary">
                    <Gem size={18} />
                  </div>
                </div>
                <p className="ml-4 text-foreground/80"><span className="text-primary font-semibold">5,000+</span> traders in our community</p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-secondary p-6 rounded-lg shadow-lg">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                  <Gem3DViewer 
                    gemstoneType="Sapphire" 
                    color="#3689ff" 
                    size="lg"
                    showInfo={true}
                    caratWeight={3.2}
                    gradeColor="AAA"
                    clarity="VS1"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-background/80 backdrop-blur-sm rounded-lg p-3 border border-primary/30">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-foreground font-heading">Certified Blue Sapphire</h3>
                          <p className="text-foreground/80 text-sm">3.2 Carat • AAA Grade</p>
                        </div>
                        <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                          4.55 ETH
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-between">
                  <Button variant="outline" size="sm" className="flex items-center bg-secondary hover:bg-muted">
                    <Headset className="mr-2 text-accent" size={16} /> View in VR
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center bg-secondary hover:bg-muted">
                    <IdCard className="mr-2 text-primary" size={16} /> Certification
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-foreground">The Ultimate <span className="text-primary">Gemstone</span> Ecosystem</h2>
            <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Bringing the future of gemstone trading and certification to the blockchain</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-secondary p-6 rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-foreground/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 opacity-20 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Join the <span className="text-primary">Gemstone</span> Revolution
            </h2>
            <p className="mt-4 text-lg text-foreground/80">
              Start your journey in the world's first blockchain-powered gemstone certification and trading platform with metaverse integration.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-heading font-bold text-lg"
                onClick={connect}
                disabled={!!address}
              >
                {address ? `Connected: ${address.substring(0, 6)}...` : 'Connect Wallet'}
              </Button>
              <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent/10 px-8 py-4 font-heading font-semibold text-lg">
                <Link href="/marketplace">Explore Marketplace</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center">
              <span className="text-foreground/80">Already have an account?</span>
              <Link href="#"><a className="ml-2 text-primary hover:underline">Sign In</a></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
