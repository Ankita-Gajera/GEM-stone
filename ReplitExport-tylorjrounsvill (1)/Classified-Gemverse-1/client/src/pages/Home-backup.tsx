/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ProfessionalCard, FeatureCard, StatsCard } from '@/components/ui/professional-card';
import { EnhancedNavigation, QuickAction } from '@/components/ui/enhanced-navigation';
import { 
  Gem, 
  TrendingUp, 
  Shield, 
  BookOpen, 
  Palette, 
  BarChart3,
  Coins,
  Database,
  Eye,
  Sparkles,
  ChartLine, 
  Store, 
  IdCard, 
  Headset, 
  Lock 
} from 'lucide-react';
import Gem3DViewer from '@/components/ui/gem-3d-viewer';
import { useWallet } from '@/hooks/use-wallet';

const Home: React.FC = () => {
  const { address, connect } = useWallet();

  const marketStats = [
    { title: 'Total Volume', value: '$2.4M', change: 12.5, trend: 'up' as const },
    { title: 'Active Listings', value: '1,247', change: -3.2, trend: 'down' as const },
    { title: 'Certified Gems', value: '8,932', change: 8.7, trend: 'up' as const },
    { title: 'Daily Trades', value: '156', change: 15.3, trend: 'up' as const }
  ];

  const navigationGroups = [
    {
      title: 'Trading & Markets',
      description: 'Explore, trade, and analyze gemstone markets',
      icon: <TrendingUp className="h-6 w-6" />,
      links: [
        {
          href: '/marketplace',
          label: 'Marketplace',
          description: 'Buy and sell certified gemstones',
          badge: 'Hot'
        },
        {
          href: '/charts',
          label: 'Analytics & Pricing',
          description: 'Advanced gemstone value calculator and market analysis',
          isNew: true
        },
        {
          href: '/staking-loans',
          label: 'Staking & Loans',
          description: 'Earn yield or get loans using your gemstones as collateral'
        }
      ]
    },
    {
      title: 'Tools & Services',
      description: 'Professional gemstone management tools',
      icon: <Database className="h-6 w-6" />,
      links: [
        {
          href: '/inventory',
          label: 'Inventory Manager',
          description: 'Organize and track your gemstone collection'
        },
        {
          href: '/certification',
          label: 'Certification',
          description: 'Get professional gemstone certification and NFT minting'
        }
      ]
    },
    {
      title: 'Learning & Growth',
      description: 'Expand your gemstone knowledge',
      icon: <BookOpen className="h-6 w-6" />,
      links: [
        {
          href: '/courses',
          label: 'Academy',
          description: 'Learn about gemstones, trading, and blockchain technology'
        }
      ]
    }
  ];

  const quickActions = [
    {
      title: 'Quick Valuation',
      description: 'Get instant gemstone value estimates using our advanced AI-powered calculator',
      icon: <Palette className="h-6 w-6" />,
      href: '/charts',
      variant: 'primary' as const
    },
    {
      title: 'Certify Gemstone',
      description: 'Start the certification process for your physical gemstones',
      icon: <Shield className="h-6 w-6" />,
      href: '/certification',
      variant: 'secondary' as const
    },
    {
      title: 'Browse Marketplace',
      description: 'Discover rare and certified gemstones from around the world',
      icon: <Eye className="h-6 w-6" />,
      href: '/marketplace'
    }
  ];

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
      title: "Advanced Analytics",
      description: "Real-time market data with enhanced color analysis and realistic pricing models."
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
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-tight">
                  Professional <span className="text-primary">Gemstone</span>
                  <br />
                  <span className="text-accent">Trading Platform</span>
                </h1>
                <p className="text-xl text-foreground/80 max-w-2xl leading-relaxed">
                  Advanced valuation tools, certified marketplace, and professional inventory management for gemstone dealers and collectors worldwide.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold">
                  <Link href="/charts">Advanced Calculator</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-4 text-lg font-semibold">
                  <Link href="/marketplace">Browse Marketplace</Link>
                </Button>
              </div>

              {/* Market Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {marketStats.map((stat, index) => (
                  <StatsCard
                    key={index}
                    title={stat.title}
                    value={stat.value}
                    change={stat.change}
                    trend={stat.trend}
                    icon={<TrendingUp className="h-5 w-5" />}
                    className="text-center"
                  />
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-lg mx-auto">
                <Gem3DViewer 
                  modelUrl="https://cdn.example.com/models/diamond.glb"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Get Started in Minutes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional tools designed for gemstone professionals and serious collectors
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <QuickAction
                key={index}
                title={action.title}
                description={action.description}
                icon={action.icon}
                href={action.href}
                variant={action.variant}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Navigation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Professional Tools & Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive platform for all your gemstone business needs
            </p>
          </div>
          
          <EnhancedNavigation navGroups={navigationGroups} />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Platform Features
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Connect Wallet CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ProfessionalCard 
            title="Ready to Start Trading?"
            subtitle="Connect your wallet to access professional gemstone trading features"
            icon={<Sparkles className="h-8 w-8" />}
            badge="Secure"
            className="max-w-4xl mx-auto text-center"
          >
            <div className="space-y-6">
              {!address ? (
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Access advanced valuation tools, certified marketplace, and professional inventory management
                  </p>
                  <Button 
                    onClick={connect} 
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
                  >
                    <Lock className="mr-2 h-5 w-5" />
                    Connect Wallet
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-foreground font-medium">
                    Wallet Connected: {address.substring(0, 6)}...{address.substring(address.length - 4)}
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Link href="/marketplace">Start Trading</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <Link href="/inventory">Manage Inventory</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </ProfessionalCard>
        </div>
      </section>
    </div>
  );
};

export default Home;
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
