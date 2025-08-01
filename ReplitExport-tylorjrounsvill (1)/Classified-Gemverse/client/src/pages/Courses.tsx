/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  GraduationCap, 
  Gem, 
  TrendingUp, 
  Coins, 
  Shield, 
  Clock, 
  Star,
  CheckCircle,
  Play,
  BookOpen,
  Award,
  Users
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  modules: Module[];
  completed: boolean;
  progress: number;
  students: number;
  rating: number;
  category: 'gemstone' | 'trading' | 'crypto' | 'nft';
}

interface Module {
  id: string;
  title: string;
  duration: string;
  content: string[];
  completed: boolean;
}

const courses: Course[] = [
  {
    id: 'gemstone-basics',
    title: 'Gemstone Fundamentals',
    description: 'Master the essential 4Cs and learn to evaluate gemstone quality like a professional.',
    duration: '2 hours',
    difficulty: 'Beginner',
    completed: false,
    progress: 0,
    students: 1247,
    rating: 4.8,
    category: 'gemstone',
    modules: [
      {
        id: 'color-grading',
        title: 'Color Grading & Evaluation',
        duration: '25 min',
        completed: false,
        content: [
          'Understanding color theory in gemstones',
          'Hue, tone, and saturation principles',
          'Color grading scales (GIA standards)',
          'How color affects value',
          'Regional preferences and market trends',
          'Color enhancement treatments'
        ]
      },
      {
        id: 'clarity-assessment',
        title: 'Clarity & Inclusions',
        duration: '30 min',
        completed: false,
        content: [
          'Types of inclusions and their origins',
          'Clarity grading scales',
          'Using loupes and microscopes',
          'Eye-clean vs. magnified clarity',
          'How inclusions affect durability',
          'Positive inclusions (asterism, chatoyancy)'
        ]
      },
      {
        id: 'cut-quality',
        title: 'Cut Quality & Proportions',
        duration: '20 min',
        completed: false,
        content: [
          'Faceting patterns and their effects',
          'Brilliance, fire, and scintillation',
          'Proportion guidelines',
          'Cut quality grading',
          'Custom cuts vs. standard shapes',
          'Impact on light performance'
        ]
      },
      {
        id: 'carat-weight',
        title: 'Carat Weight & Size',
        duration: '15 min',
        completed: false,
        content: [
          'Understanding carat measurements',
          'Price per carat vs. total price',
          'Size appearance factors',
          'Rarity and size premiums',
          'Spread and depth considerations',
          'Commercial size categories'
        ]
      },
      {
        id: 'rarity-factors',
        title: 'Rarity & Market Value',
        duration: '20 min',
        completed: false,
        content: [
          'Geographic rarity and origin premiums',
          'Phenomenal gems (color-change, asterism)',
          'Treatment rarity considerations',
          'Market demand cycles',
          'Investment potential assessment',
          'Certification and provenance'
        ]
      }
    ]
  },
  {
    id: 'diamond-mastery',
    title: 'Diamond Expertise',
    description: 'Complete guide to diamond grading, from colorless to fancy colors.',
    duration: '1.5 hours',
    difficulty: 'Intermediate',
    completed: false,
    progress: 0,
    students: 892,
    rating: 4.9,
    category: 'gemstone',
    modules: [
      {
        id: 'diamond-4cs',
        title: 'The Diamond 4Cs',
        duration: '30 min',
        completed: false,
        content: [
          'GIA color scale D-Z',
          'Clarity characteristics and plotting',
          'Cut grades and light performance',
          'Carat weight premiums',
          'Certification requirements',
          'Price factors and calculations'
        ]
      },
      {
        id: 'fancy-colors',
        title: 'Fancy Color Diamonds',
        duration: '25 min',
        completed: false,
        content: [
          'Color origin in diamonds',
          'Fancy color grading terminology',
          'Rarity hierarchy of colors',
          'Treatment detection',
          'Investment considerations',
          'Famous colored diamonds'
        ]
      },
      {
        id: 'diamond-treatments',
        title: 'Treatments & Synthetics',
        duration: '20 min',
        completed: false,
        content: [
          'HPHT and irradiation treatments',
          'Fracture filling and laser drilling',
          'CVD and HPHT synthetics',
          'Detection methods',
          'Disclosure requirements',
          'Market impact and pricing'
        ]
      },
      {
        id: 'diamond-cutting',
        title: 'Diamond Cutting & Shapes',
        duration: '15 min',
        completed: false,
        content: [
          'Round brilliant optimization',
          'Fancy shape considerations',
          'Cut quality assessment tools',
          'Light performance metrics',
          'Proportion guidelines',
          'Modern cutting innovations'
        ]
      }
    ]
  },
  {
    id: 'colored-stones',
    title: 'Colored Gemstone Mastery',
    description: 'Deep dive into sapphires, rubies, emeralds, and rare colored stones.',
    duration: '3 hours',
    difficulty: 'Advanced',
    completed: false,
    progress: 0,
    students: 634,
    rating: 4.7,
    category: 'gemstone',
    modules: [
      {
        id: 'corundum-family',
        title: 'Ruby & Sapphire',
        duration: '45 min',
        completed: false,
        content: [
          'Corundum formation and properties',
          'Geographic origin identification',
          'Heat treatment and diffusion',
          'Star stones and phenomenal effects',
          'Kashmir, Burma, and Ceylon qualities',
          'Padparadscha sapphire evaluation'
        ]
      },
      {
        id: 'emerald-expertise',
        title: 'Emerald Evaluation',
        duration: '40 min',
        completed: false,
        content: [
          'Beryl family characteristics',
          'Colombian vs. other origins',
          'Jardin inclusions and clarity',
          'Oil and resin treatments',
          'Trapiche emerald phenomena',
          'Investment grade criteria'
        ]
      },
      {
        id: 'rare-stones',
        title: 'Rare & Exotic Gemstones',
        duration: '50 min',
        completed: false,
        content: [
          'Paraiba tourmaline identification',
          'Alexandrite color-change',
          'Padparadscha authentication',
          'Jadeite vs. nephrite',
          'Spinel recognition',
          'Investment potential assessment'
        ]
      },
      {
        id: 'treatment-detection',
        title: 'Treatment Identification',
        duration: '35 min',
        completed: false,
        content: [
          'Heat treatment indicators',
          'Fracture filling detection',
          'Diffusion treatment signs',
          'Glass filling identification',
          'Natural vs. treated pricing',
          'Laboratory testing methods'
        ]
      }
    ]
  },
  {
    id: 'buying-selling',
    title: 'Gemstone Trading Mastery',
    description: 'Professional strategies for buying, selling, and investing in gemstones.',
    duration: '2.5 hours',
    difficulty: 'Intermediate',
    completed: false,
    progress: 0,
    students: 1156,
    rating: 4.6,
    category: 'trading',
    modules: [
      {
        id: 'market-analysis',
        title: 'Market Analysis & Trends',
        duration: '30 min',
        completed: false,
        content: [
          'Global gemstone market overview',
          'Supply and demand factors',
          'Seasonal market patterns',
          'Geographic market preferences',
          'Economic impact on pricing',
          'Future market predictions'
        ]
      },
      {
        id: 'sourcing-strategies',
        title: 'Sourcing & Procurement',
        duration: '40 min',
        completed: false,
        content: [
          'Direct source relationships',
          'Trade show navigation',
          'Online marketplace evaluation',
          'Auction house strategies',
          'Wholesale vs. retail sourcing',
          'Quality verification processes'
        ]
      },
      {
        id: 'pricing-strategies',
        title: 'Pricing & Valuation',
        duration: '35 min',
        completed: false,
        content: [
          'Comparable sales analysis',
          'Cost-plus pricing models',
          'Market positioning strategies',
          'Certification premium calculation',
          'Treatment disclosure impact',
          'Regional pricing variations'
        ]
      },
      {
        id: 'sales-techniques',
        title: 'Sales & Customer Relations',
        duration: '30 min',
        completed: false,
        content: [
          'Customer education strategies',
          'Building trust and credibility',
          'Certification presentation',
          'Handling objections',
          'After-sales service',
          'Repeat customer development'
        ]
      },
      {
        id: 'investment-portfolio',
        title: 'Investment Portfolio Building',
        duration: '25 min',
        completed: false,
        content: [
          'Diversification strategies',
          'Risk assessment methods',
          'Liquidity considerations',
          'Storage and insurance',
          'Exit strategy planning',
          'Performance tracking'
        ]
      }
    ]
  },
  {
    id: 'crypto-basics',
    title: 'Cryptocurrency Fundamentals',
    description: 'Essential knowledge for understanding digital currencies and blockchain technology.',
    duration: '2 hours',
    difficulty: 'Beginner',
    completed: false,
    progress: 0,
    students: 2341,
    rating: 4.5,
    category: 'crypto',
    modules: [
      {
        id: 'crypto-introduction',
        title: 'What is Cryptocurrency?',
        duration: '25 min',
        completed: false,
        content: [
          'Digital currency basics',
          'Decentralization principles',
          'Peer-to-peer transactions',
          'Cryptographic security',
          'Difference from traditional money',
          'Key advantages and challenges'
        ]
      },
      {
        id: 'blockchain-basics',
        title: 'Blockchain Technology',
        duration: '30 min',
        completed: false,
        content: [
          'Distributed ledger concept',
          'Block structure and mining',
          'Consensus mechanisms',
          'Immutability and transparency',
          'Public vs. private blockchains',
          'Real-world applications'
        ]
      },
      {
        id: 'major-cryptocurrencies',
        title: 'Major Cryptocurrencies',
        duration: '25 min',
        completed: false,
        content: [
          'Bitcoin fundamentals',
          'Ethereum and smart contracts',
          'Altcoins and their purposes',
          'Stablecoins and their role',
          'Market capitalization ranking',
          'Use case differences'
        ]
      },
      {
        id: 'wallets-security',
        title: 'Wallets & Security',
        duration: '20 min',
        completed: false,
        content: [
          'Hot vs. cold wallets',
          'Private keys and seed phrases',
          'Multi-signature security',
          'Exchange security practices',
          'Common security threats',
          'Best practice recommendations'
        ]
      },
      {
        id: 'trading-basics',
        title: 'Trading & Exchanges',
        duration: '20 min',
        completed: false,
        content: [
          'Centralized vs. decentralized exchanges',
          'Order types and execution',
          'Trading pairs and liquidity',
          'Fees and cost considerations',
          'Regulatory compliance',
          'Risk management basics'
        ]
      }
    ]
  },
  {
    id: 'blockchain-advanced',
    title: 'Blockchain Technology Deep Dive',
    description: 'Advanced concepts in blockchain, DeFi, and smart contracts.',
    duration: '3 hours',
    difficulty: 'Advanced',
    completed: false,
    progress: 0,
    students: 987,
    rating: 4.7,
    category: 'crypto',
    modules: [
      {
        id: 'consensus-mechanisms',
        title: 'Consensus Mechanisms',
        duration: '40 min',
        completed: false,
        content: [
          'Proof of Work explained',
          'Proof of Stake systems',
          'Delegated Proof of Stake',
          'Other consensus algorithms',
          'Energy efficiency considerations',
          'Security trade-offs'
        ]
      },
      {
        id: 'smart-contracts',
        title: 'Smart Contracts',
        duration: '45 min',
        completed: false,
        content: [
          'Contract automation principles',
          'Ethereum Virtual Machine',
          'Solidity programming basics',
          'Contract deployment process',
          'Gas fees and optimization',
          'Security vulnerabilities'
        ]
      },
      {
        id: 'defi-ecosystem',
        title: 'Decentralized Finance (DeFi)',
        duration: '50 min',
        completed: false,
        content: [
          'DeFi protocol overview',
          'Automated Market Makers',
          'Yield farming strategies',
          'Liquidity provision',
          'Governance tokens',
          'Risk assessment in DeFi'
        ]
      },
      {
        id: 'layer2-scaling',
        title: 'Scaling Solutions',
        duration: '35 min',
        completed: false,
        content: [
          'Layer 2 scaling approaches',
          'Sidechains and state channels',
          'Rollup technologies',
          'Cross-chain bridges',
          'Interoperability solutions',
          'Future scaling roadmaps'
        ]
      }
    ]
  },
  {
    id: 'nft-fundamentals',
    title: 'NFT Basics & Digital Ownership',
    description: 'Understanding non-fungible tokens and their applications in digital assets.',
    duration: '1.5 hours',
    difficulty: 'Beginner',
    completed: false,
    progress: 0,
    students: 1823,
    rating: 4.4,
    category: 'nft',
    modules: [
      {
        id: 'nft-introduction',
        title: 'What are NFTs?',
        duration: '20 min',
        completed: false,
        content: [
          'Non-fungible token definition',
          'Digital ownership concept',
          'Difference from cryptocurrencies',
          'Blockchain verification',
          'Metadata and storage',
          'Common misconceptions'
        ]
      },
      {
        id: 'nft-standards',
        title: 'Technical Standards',
        duration: '25 min',
        completed: false,
        content: [
          'ERC-721 token standard',
          'ERC-1155 multi-token standard',
          'Metadata standards',
          'IPFS storage solutions',
          'Smart contract functionality',
          'Royalty mechanisms'
        ]
      },
      {
        id: 'nft-marketplaces',
        title: 'NFT Marketplaces',
        duration: '20 min',
        completed: false,
        content: [
          'OpenSea and major platforms',
          'Minting processes',
          'Listing and pricing strategies',
          'Marketplace fees structure',
          'Creator royalties',
          'Platform-specific features'
        ]
      },
      {
        id: 'nft-valuation',
        title: 'NFT Valuation',
        duration: '15 min',
        completed: false,
        content: [
          'Rarity scoring systems',
          'Community and utility value',
          'Artist reputation factors',
          'Historical sales analysis',
          'Floor price dynamics',
          'Speculation vs. utility'
        ]
      },
      {
        id: 'nft-future',
        title: 'Future Applications',
        duration: '10 min',
        completed: false,
        content: [
          'Gaming and virtual worlds',
          'Digital identity solutions',
          'Real estate tokenization',
          'Intellectual property rights',
          'Fractional ownership',
          'Integration with physical assets'
        ]
      }
    ]
  },
  {
    id: 'nft-creation',
    title: 'NFT Creation & Marketing',
    description: 'Learn to create, mint, and successfully market your own NFT collections.',
    duration: '2 hours',
    difficulty: 'Intermediate',
    completed: false,
    progress: 0,
    students: 756,
    rating: 4.3,
    category: 'nft',
    modules: [
      {
        id: 'digital-art-creation',
        title: 'Digital Art Creation',
        duration: '30 min',
        completed: false,
        content: [
          'Digital art tools and software',
          'Resolution and format guidelines',
          'Artistic style development',
          'Series vs. single pieces',
          'Rarity trait planning',
          'Quality standards'
        ]
      },
      {
        id: 'minting-process',
        title: 'Minting Your NFTs',
        duration: '25 min',
        completed: false,
        content: [
          'Wallet setup and funding',
          'Choosing the right blockchain',
          'Minting cost considerations',
          'Metadata optimization',
          'Batch minting strategies',
          'Gas fee optimization'
        ]
      },
      {
        id: 'community-building',
        title: 'Community Building',
        duration: '35 min',
        completed: false,
        content: [
          'Discord server setup',
          'Twitter marketing strategies',
          'Roadmap development',
          'Whitelist management',
          'Engagement tactics',
          'Influencer partnerships'
        ]
      },
      {
        id: 'launch-strategies',
        title: 'Launch Strategies',
        duration: '20 min',
        completed: false,
        content: [
          'Pre-launch marketing',
          'Pricing strategies',
          'Drop mechanics',
          'Reveal strategies',
          'Post-launch support',
          'Utility delivery'
        ]
      },
      {
        id: 'long-term-success',
        title: 'Long-term Success',
        duration: '10 min',
        completed: false,
        content: [
          'Roadmap execution',
          'Community maintenance',
          'Utility expansion',
          'Secondary market support',
          'Brand development',
          'Future project planning'
        ]
      }
    ]
  }
];

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Courses', icon: BookOpen },
    { id: 'gemstone', label: 'Gemstone Knowledge', icon: Gem },
    { id: 'trading', label: 'Trading & Business', icon: TrendingUp },
    { id: 'crypto', label: 'Cryptocurrency', icon: Coins },
    { id: 'nft', label: 'NFTs & Digital Assets', icon: Shield }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'gemstone': return Gem;
      case 'trading': return TrendingUp;
      case 'crypto': return Coins;
      case 'nft': return Shield;
      default: return BookOpen;
    }
  };

  if (selectedCourse && selectedModule) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedModule(null)}
              className="mb-6"
            >
              ← Back to Course
            </Button>
            
            <Card className="bg-secondary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-foreground">{selectedModule.title}</CardTitle>
                    <p className="text-muted-foreground mt-2">
                      {selectedCourse.title} • {selectedModule.duration}
                    </p>
                  </div>
                  {selectedModule.completed && (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="prose max-w-none">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Learning Objectives</h3>
                    <ul className="space-y-3">
                      {selectedModule.content.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex gap-3 pt-6 border-t">
                    <Button 
                      className="flex-1"
                      disabled={selectedModule.completed}
                    >
                      {selectedModule.completed ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Completed
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Module
                        </>
                      )}
                    </Button>
                    <Button variant="outline">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Resources
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedCourse(null)}
              className="mb-6"
            >
              ← Back to Courses
            </Button>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="bg-secondary">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-foreground">{selectedCourse.title}</CardTitle>
                        <p className="text-muted-foreground mt-2">{selectedCourse.description}</p>
                      </div>
                      <Badge className={getDifficultyColor(selectedCourse.difficulty)}>
                        {selectedCourse.difficulty}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {selectedCourse.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {selectedCourse.students.toLocaleString()} students
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {selectedCourse.rating}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">Course Progress</span>
                          <span className="text-sm text-muted-foreground">{selectedCourse.progress}%</span>
                        </div>
                        <Progress value={selectedCourse.progress} className="h-2" />
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">Course Modules</h3>
                        <div className="space-y-3">
                          {selectedCourse.modules.map((module, index) => (
                            <div 
                              key={module.id}
                              className="flex items-center justify-between p-4 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                              onClick={() => setSelectedModule(module)}
                            >
                              <div className="flex items-center gap-4">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                                  {index + 1}
                                </div>
                                <div>
                                  <h4 className="font-medium text-foreground">{module.title}</h4>
                                  <p className="text-sm text-muted-foreground">{module.duration}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {module.completed && (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                )}
                                <Play className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div>
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">Enroll Now</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Button className="w-full" size="lg">
                        <Play className="h-4 w-4 mr-2" />
                        Start Course
                      </Button>
                      <Button variant="outline" className="w-full">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      
                      <div className="pt-4 border-t space-y-3">
                        <h4 className="font-semibold text-foreground">What you'll learn:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {selectedCourse.modules.slice(0, 3).map((module, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span>{module.title}</span>
                            </li>
                          ))}
                          {selectedCourse.modules.length > 3 && (
                            <li className="text-xs text-muted-foreground">
                              +{selectedCourse.modules.length - 3} more modules
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Gemstone Academy</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master the art and science of gemstones, trading, and digital assets with our comprehensive course library.
            </p>
          </div>

          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
            <TabsList className="grid w-full grid-cols-5 bg-muted">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{category.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const CategoryIcon = getCategoryIcon(course.category);
              return (
                <Card 
                  key={course.id} 
                  className="bg-secondary cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedCourse(course)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <CategoryIcon className="h-5 w-5 text-primary" />
                        <Badge variant="outline" className="text-xs">
                          {course.category}
                        </Badge>
                      </div>
                      <Badge className={getDifficultyColor(course.difficulty)}>
                        {course.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg text-foreground">{course.title}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {course.rating}
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-foreground">Progress</span>
                          <span className="text-xs text-muted-foreground">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-1" />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-muted-foreground">
                          {course.students.toLocaleString()} students
                        </span>
                        <Button size="sm" variant="ghost">
                          <Play className="h-3 w-3 mr-1" />
                          Start
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-secondary p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Earn Certificates</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Complete courses to earn industry-recognized certificates and advance your gemstone expertise.
              </p>
              <Button>
                <GraduationCap className="h-4 w-4 mr-2" />
                View Certification Program
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}