/**
 * Unified Pricing Tools Page - Calculator, Inventory, and Charts
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import GemValueCalculator from '@/components/charts/GemValueCalculator';
import AdvancedGemstoneCalculator from '@/components/advanced/AdvancedGemstoneCalculator';
import PriceChart from '@/components/charts/PriceChart';
import InventoryTools from '@/pages/InventoryTools';
import { Calculator, Package, TrendingUp, Settings, Palette } from 'lucide-react';

export default function PricingTools() {
  const [activeSection, setActiveSection] = useState('advanced');

  const sections = [
    {
      id: 'calculator',
      title: 'Price Calculator',
      icon: <Calculator className="h-5 w-5" />,
      description: 'Advanced gemstone valuation with color analysis'
    },
    {
      id: 'inventory',
      title: 'Inventory Manager',
      icon: <Package className="h-5 w-5" />,
      description: 'Manage and track your gemstone collection'
    },
    {
      id: 'charts',
      title: 'Market Charts',
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'Real-time market data and price trends'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Pricing & Inventory Tools
            </h1>
            <p className="text-muted-foreground">
              Professional gemstone valuation, inventory management, and market analysis
            </p>
          </div>
          <Badge variant="secondary" className="text-primary">
            Professional Suite
          </Badge>
        </div>
      </div>

      {/* Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {sections.map((section) => (
          <Card
            key={section.id}
            className={`cursor-pointer transition-all duration-200 ${
              activeSection === section.id
                ? 'border-primary shadow-lg bg-primary/5'
                : 'hover:border-primary/50 hover:shadow-md'
            }`}
            onClick={() => setActiveSection(section.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  activeSection === section.id ? 'bg-primary/20 text-primary' : 'bg-muted'
                }`}>
                  {section.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{section.title}</h3>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Sections */}
      <div className="space-y-8">
        {/* Price Calculator - Top */}
        {activeSection === 'calculator' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-6 w-6 text-primary" />
                <span>Advanced Price Calculator</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GemValueCalculator />
            </CardContent>
          </Card>
        )}

        {/* Inventory Manager - Middle */}
        {activeSection === 'inventory' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-6 w-6 text-primary" />
                <span>Inventory Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InventoryTools />
            </CardContent>
          </Card>
        )}

        {/* Market Charts - Bottom */}
        {activeSection === 'charts' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                <span>Market Analysis & Charts</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <PriceChart gemstoneType="ruby" />
                
                {/* Additional Market Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  <Card className="p-4">
                    <h4 className="font-semibold text-foreground mb-2">Market Volume</h4>
                    <p className="text-2xl font-bold text-primary">$2.4M</p>
                    <p className="text-sm text-green-600">+12.5% today</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="font-semibold text-foreground mb-2">Active Listings</h4>
                    <p className="text-2xl font-bold text-primary">1,247</p>
                    <p className="text-sm text-red-600">-3.2% today</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="font-semibold text-foreground mb-2">Avg. Price/Ct</h4>
                    <p className="text-2xl font-bold text-primary">$8,450</p>
                    <p className="text-sm text-green-600">+8.7% today</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="font-semibold text-foreground mb-2">Daily Trades</h4>
                    <p className="text-2xl font-bold text-primary">156</p>
                    <p className="text-sm text-green-600">+15.3% today</p>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions Footer */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Button 
          variant="outline" 
          onClick={() => setActiveSection('calculator')}
          className={activeSection === 'calculator' ? 'bg-primary/10 border-primary' : ''}
        >
          <Calculator className="mr-2 h-4 w-4" />
          Quick Calculate
        </Button>
        <Button 
          variant="outline"
          onClick={() => setActiveSection('inventory')}
          className={activeSection === 'inventory' ? 'bg-primary/10 border-primary' : ''}
        >
          <Package className="mr-2 h-4 w-4" />
          View Inventory
        </Button>
        <Button 
          variant="outline"
          onClick={() => setActiveSection('charts')}
          className={activeSection === 'charts' ? 'bg-primary/10 border-primary' : ''}
        >
          <TrendingUp className="mr-2 h-4 w-4" />
          Market Data
        </Button>
      </div>
    </div>
  );
}