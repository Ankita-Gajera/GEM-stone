/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Gem, 
  Package, 
  Search, 
  Filter, 
  BarChart3,
  TrendingUp,
  DollarSign,
  Eye,
  Edit,
  Star,
  Tag,
  Calendar,
  Camera,
  FileText,
  Download,
  Upload,
  Settings
} from 'lucide-react';

interface PrivateGem {
  id: number;
  name: string;
  type: string;
  subType?: string;
  caratWeight: number;
  dimensions?: {
    length: number;
    width: number;
    depth: number;
  };
  certification: string;
  certNumber?: string;
  gradeColor: string;
  clarity: string;
  cut?: string;
  treatment?: string;
  origin?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  purchaseLocation?: string;
  insuranceValue?: number;
  appraisalValue?: number;
  notes?: string;
  images: string[];
  videos?: string[];
  documents?: string[];
  listed: boolean;
  favorite: boolean;
  tags: string[];
  customFields?: Record<string, string>;
  lastUpdated: string;
  marketValue?: number;
  priceChange?: number;
}

const privateGems: PrivateGem[] = [
  {
    id: 1,
    name: "Royal Blue Sapphire",
    type: "Sapphire",
    subType: "Blue Sapphire",
    caratWeight: 3.47,
    dimensions: { length: 9.2, width: 7.8, depth: 5.1 },
    certification: "GIA",
    certNumber: "GIA-2185749632",
    gradeColor: "Royal Blue",
    clarity: "VVS1",
    cut: "Oval",
    treatment: "Heat treated",
    origin: "Kashmir",
    purchaseDate: "2023-06-15",
    purchasePrice: 25000,
    purchaseLocation: "Bangkok Gem Fair",
    insuranceValue: 32000,
    appraisalValue: 30000,
    notes: "Exceptional color saturation with silk inclusions typical of Kashmir origin",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    videos: ["/videos/sapphire_video.mp4"],
    documents: ["GIA_Certificate.pdf", "Appraisal_Report.pdf"],
    listed: true,
    favorite: true,
    tags: ["Kashmir", "Investment Grade", "Royal Blue"],
    customFields: {
      "Fluorescence": "None",
      "Luster": "Excellent"
    },
    lastUpdated: "2024-01-15",
    marketValue: 31500,
    priceChange: 4.7
  },
  {
    id: 2,
    name: "Emerald Cut Diamond",
    type: "Diamond",
    caratWeight: 2.01,
    dimensions: { length: 8.5, width: 6.2, depth: 3.8 },
    certification: "GIA",
    certNumber: "GIA-5182639741",
    gradeColor: "F",
    clarity: "VS1",
    cut: "Emerald",
    treatment: "None",
    purchaseDate: "2023-12-03",
    purchasePrice: 18500,
    insuranceValue: 22000,
    appraisalValue: 20500,
    images: ["/api/placeholder/400/400"],
    listed: false,
    favorite: false,
    tags: ["Colorless", "Eye Clean"],
    lastUpdated: "2024-01-10",
    marketValue: 19750,
    priceChange: -2.1
  }
];

export default function InventoryTools() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedGem, setSelectedGem] = useState<PrivateGem | null>(null);

  const filteredGems = privateGems.filter(gem => {
    const matchesSearch = gem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gem.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || gem.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const totalValue = privateGems.reduce((sum, gem) => sum + (gem.marketValue || gem.appraisalValue || 0), 0);
  const totalGems = privateGems.length;
  const favoriteGems = privateGems.filter(gem => gem.favorite).length;
  const listedGems = privateGems.filter(gem => gem.listed).length;

  const handleViewGem = (gem: PrivateGem) => {
    setSelectedGem(gem);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Inventory & Pro Tools</h1>
            <p className="text-lg text-muted-foreground">
              Manage your private collection with professional analysis tools
            </p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                    <p className="text-2xl font-bold text-foreground">${totalValue.toLocaleString()}</p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Gems</p>
                    <p className="text-2xl font-bold text-foreground">{totalGems}</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Gem className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Listed</p>
                    <p className="text-2xl font-bold text-foreground">{listedGems}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Favorites</p>
                    <p className="text-2xl font-bold text-foreground">{favoriteGems}</p>
                  </div>
                  <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted">
              <TabsTrigger value="inventory" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Inventory
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="tools" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Pro Tools
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inventory" className="mt-6">
              <div className="space-y-6">
                {/* Search and Filter */}
                <Card className="bg-secondary">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search gemstones..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <select
                          className="px-3 py-2 rounded-md border bg-background"
                          value={filterType}
                          onChange={(e) => setFilterType(e.target.value)}
                        >
                          <option value="all">All Types</option>
                          <option value="diamond">Diamond</option>
                          <option value="sapphire">Sapphire</option>
                          <option value="ruby">Ruby</option>
                          <option value="emerald">Emerald</option>
                        </select>
                        <Button variant="outline">
                          <Filter className="h-4 w-4 mr-2" />
                          More Filters
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Gemstone Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredGems.map((gem) => (
                    <Card key={gem.id} className="bg-secondary hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="relative mb-4">
                          <img
                            src={gem.images[0]}
                            alt={gem.name}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          {gem.favorite && (
                            <Star className="absolute top-2 right-2 h-5 w-5 text-yellow-500 fill-current" />
                          )}
                          {gem.listed && (
                            <Badge className="absolute top-2 left-2 bg-green-600">Listed</Badge>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{gem.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {gem.caratWeight} ct {gem.type}
                            </p>
                          </div>

                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Color:</span>
                            <span className="text-foreground">{gem.gradeColor}</span>
                          </div>

                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Clarity:</span>
                            <span className="text-foreground">{gem.clarity}</span>
                          </div>

                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Market Value:</span>
                            <div className="text-right">
                              <span className="text-foreground font-semibold">
                                ${gem.marketValue?.toLocaleString() || 'N/A'}
                              </span>
                              {gem.priceChange && (
                                <span className={`text-xs block ${gem.priceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  {gem.priceChange > 0 ? '+' : ''}{gem.priceChange.toFixed(1)}%
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2 pt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1"
                              onClick={() => handleViewGem(gem)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle>Portfolio Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Total Investment</span>
                        <span className="font-semibold">$43,500</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Current Value</span>
                        <span className="font-semibold text-green-600">$51,250</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Unrealized Gain</span>
                        <span className="font-semibold text-green-600">+$7,750 (17.8%)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle>Collection Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Sapphires</span>
                        <span>50% ($25,625)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Diamonds</span>
                        <span>38% ($19,475)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Others</span>
                        <span>12% ($6,150)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tools" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Market Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Analyze market trends and pricing for your collection
                    </p>
                    <Button className="w-full">Run Analysis</Button>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Reports
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Generate detailed reports for insurance and tax purposes
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Insurance Report
                      </Button>
                      <Button variant="outline" className="w-full" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Tax Report
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="h-5 w-5" />
                      Bulk Import
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Import gemstone data from spreadsheets or other sources
                    </p>
                    <Button className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Data
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Photo Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Professional photo editing and enhancement tools
                    </p>
                    <Button className="w-full">Launch Editor</Button>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5" />
                      Batch Operations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Update multiple gemstones at once with bulk operations
                    </p>
                    <Button className="w-full">Batch Edit</Button>
                  </CardContent>
                </Card>

                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Appraisal Tracker
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Track appraisal dates and schedule renewals
                    </p>
                    <Button className="w-full">View Schedule</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}