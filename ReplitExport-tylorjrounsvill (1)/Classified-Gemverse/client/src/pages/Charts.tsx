import React, { useState } from 'react';
import PriceChart from '@/components/charts/PriceChart';
import GemValueCalculator from '@/components/charts/GemValueCalculator';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type TimeRange = '1D' | '1W' | '1M' | '1Y' | 'ALL';
type GemType = 'Sapphire' | 'Ruby' | 'Diamond' | 'Emerald' | 'Amethyst';

interface MarketStatCardProps {
  title: string;
  items: Array<{
    name: string;
    value: string;
    change?: number;
  }>;
}

const MarketStatCard: React.FC<MarketStatCardProps> = ({ title, items }) => {
  return (
    <Card className="bg-secondary p-6 rounded-lg">
      <h4 className="text-lg font-heading font-semibold text-foreground mb-4">{title}</h4>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex justify-between items-center">
            <span className="text-foreground/80">{item.name}</span>
            {item.change !== undefined ? (
              <span className={item.change >= 0 ? "text-primary" : "text-destructive"}>
                {item.change >= 0 ? '+' : ''}{item.change}%
              </span>
            ) : (
              <span className="text-foreground/80">{item.value}</span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
};

function Charts() {
  const [selectedGemType, setSelectedGemType] = useState<GemType>('Sapphire');
  const [timeRange, setTimeRange] = useState<TimeRange>('1M');

  const handleTimeRangeChange = (range: TimeRange) => {
    setTimeRange(range);
  };

  const handleGemTypeChange = (type: GemType) => {
    setSelectedGemType(type);
  };

  const gemTypes: GemType[] = ['Sapphire', 'Ruby', 'Diamond', 'Emerald', 'Amethyst'];

  // Market stats data
  const mostTradedItems = [
    { name: 'Blue Sapphire', change: 8.4 },
    { name: 'Ruby', change: 6.2 },
    { name: 'Diamond', change: 3.7 },
    { name: 'Emerald', change: -2.1 }
  ];

  const topGainers = [
    { name: 'Alexandrite', change: 15.8 },
    { name: 'Padparadscha', change: 12.3 },
    { name: 'Tanzanite', change: 9.7 },
    { name: 'Star Sapphire', change: 8.2 }
  ];

  const recentlyListed = [
    { name: '1.2ct Paraiba Tourmaline', value: '4.2 CRGV' },
    { name: '2.5ct Ceylon Sapphire', value: '5.8 CRGV' },
    { name: '3.1ct Burmese Ruby', value: '7.4 CRGV' },
    { name: '0.9ct Pink Diamond', value: '11.3 CRGV' }
  ];

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-foreground">Gemstone <span className="text-primary">Price Charts</span></h2>
          <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Real-time market data for making informed gemstone investments</p>
        </div>

        <div className="flex flex-wrap gap-3 mb-6 justify-center">
          {gemTypes.map(type => (
            <Badge
              key={type}
              variant={selectedGemType === type ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 text-sm ${
                selectedGemType === type 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-secondary"
              }`}
              onClick={() => handleGemTypeChange(type)}
            >
              {type}
            </Badge>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Price Chart */}
          <div className="lg:col-span-2">
            <PriceChart 
              gemstoneType={selectedGemType} 
              timeRange={timeRange}
              onTimeRangeChange={handleTimeRangeChange}
            />
          </div>

          {/* Value Calculator */}
          <div>
            <GemValueCalculator />
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <MarketStatCard title="Most Traded Gems" items={mostTradedItems} />
          <MarketStatCard title="Top Gainers (24h)" items={topGainers} />
          <MarketStatCard title="Recently Listed" items={recentlyListed} />

          <Card className="bg-secondary p-6 rounded-lg">
            <h4 className="text-lg font-heading font-semibold text-foreground mb-4">Market Analysis</h4>
            <div className="space-y-2">
              <p className="text-foreground/80 text-sm">Current Market Sentiment</p>
              <div className="w-full bg-muted rounded-full h-4">
                <div className="bg-gradient-to-r from-primary to-primary/70 h-4 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Bearish</span>
                <span className="text-primary font-medium">Bullish</span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-foreground/80 text-sm mb-2">Market Summary</p>
              <p className="text-xs text-foreground/80">
                The gemstone market continues its upward trend with colored stones showing the strongest growth this quarter. Rare varieties are experiencing increased demand.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Charts;
