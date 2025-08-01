/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatPrice, generateChartData } from '@/lib/utils';

interface PriceChartProps {
  gemstoneType: string;
  timeRange?: '1D' | '1W' | '1M' | '1Y' | 'ALL';
  onTimeRangeChange?: (range: '1D' | '1W' | '1M' | '1Y' | 'ALL') => void;
}

function PriceChart({ 
  gemstoneType = 'Sapphire',
  timeRange = '1M',
  onTimeRangeChange
}: PriceChartProps) {
  const [chartData, setChartData] = useState<Array<{date: string, value: number}>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [priceChange, setPriceChange] = useState({
    day: 0,
    week: 0,
    month: 0,
    marketCap: 0
  });

  useEffect(() => {
    setIsLoading(true);
    
    // In a real app, this would be an API call to fetch price history
    // For the demo, we're generating random data
    const fetchData = async () => {
      let days;
      switch (timeRange) {
        case '1D':
          days = 1;
          break;
        case '1W':
          days = 7;
          break;
        case '1M':
          days = 30;
          break;
        case '1Y':
          days = 365;
          break;
        case 'ALL':
          days = 1095; // ~3 years
          break;
        default:
          days = 30;
      }
      
      try {
        // In production, this would be a fetch call to the API
        // const response = await fetch(`/api/price-history?type=${gemstoneType}&days=${days}`);
        // const data = await response.json();
        
        // For the demo, generate synthetic data
        const data = generateChartData(days);
        setChartData(data);
        
        // Calculate price changes
        const latestPrice = data[data.length - 1].value;
        const dayAgoIndex = Math.max(data.length - 2, 0);
        const weekAgoIndex = Math.max(data.length - 8, 0);
        const monthAgoIndex = Math.max(data.length - 31, 0);
        
        const dayChange = ((latestPrice - data[dayAgoIndex].value) / data[dayAgoIndex].value) * 100;
        const weekChange = ((latestPrice - data[weekAgoIndex].value) / data[weekAgoIndex].value) * 100;
        const monthChange = ((latestPrice - data[monthAgoIndex].value) / data[monthAgoIndex].value) * 100;
        
        setPriceChange({
          day: parseFloat(dayChange.toFixed(1)),
          week: parseFloat(weekChange.toFixed(1)),
          month: parseFloat(monthChange.toFixed(1)),
          marketCap: latestPrice * 100000 // Fictional market cap calculation
        });
      } catch (error) {
        console.error("Failed to fetch price data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [gemstoneType, timeRange]);

  const handleTimeRangeClick = (range: '1D' | '1W' | '1M' | '1Y' | 'ALL') => {
    if (onTimeRangeChange) {
      onTimeRangeChange(range);
    }
  };

  const isPositive = (value: number) => value >= 0;

  return (
    <Card className="bg-secondary p-6 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-foreground font-heading font-semibold">{gemstoneType} Price History</h3>
          <p className="text-muted-foreground text-sm">AAA Grade, 1-3 carat range</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant={timeRange === '1D' ? "secondary" : "ghost"} 
            size="sm"
            className={timeRange === '1D' ? "bg-primary/20 text-primary" : ""}
            onClick={() => handleTimeRangeClick('1D')}
          >
            1D
          </Button>
          <Button 
            variant={timeRange === '1W' ? "secondary" : "ghost"} 
            size="sm"
            className={timeRange === '1W' ? "bg-primary/20 text-primary" : ""}
            onClick={() => handleTimeRangeClick('1W')}
          >
            1W
          </Button>
          <Button 
            variant={timeRange === '1M' ? "secondary" : "ghost"} 
            size="sm"
            className={timeRange === '1M' ? "bg-primary/20 text-primary" : ""}
            onClick={() => handleTimeRangeClick('1M')}
          >
            1M
          </Button>
          <Button 
            variant={timeRange === '1Y' ? "secondary" : "ghost"} 
            size="sm"
            className={timeRange === '1Y' ? "bg-primary/20 text-primary" : ""}
            onClick={() => handleTimeRangeClick('1Y')}
          >
            1Y
          </Button>
          <Button 
            variant={timeRange === 'ALL' ? "secondary" : "ghost"} 
            size="sm"
            className={timeRange === 'ALL' ? "bg-primary/20 text-primary" : ""}
            onClick={() => handleTimeRangeClick('ALL')}
          >
            ALL
          </Button>
        </div>
      </div>

      <div className="h-80 w-full bg-muted rounded-lg p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="date" 
                stroke="rgba(255,255,255,0.5)" 
                tick={{ fill: 'rgba(255,255,255,0.5)' }}
                tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.5)" 
                tick={{ fill: 'rgba(255,255,255,0.5)' }}
                tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                formatter={(value) => [`$${formatPrice(value as number)}`, 'Price']}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{ 
                  backgroundColor: 'rgba(23, 23, 23, 0.9)',
                  border: '1px solid hsl(var(--secondary))',
                  borderRadius: '0.5rem',
                  color: 'hsl(var(--foreground))'
                }}
              />
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6 }}
                fill="url(#colorValue)"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
        
        {/* Current Price Indicator - This would be dynamically positioned in a real app */}
        <div className="absolute right-10 top-20 bg-background/80 backdrop-blur-sm text-primary text-xs rounded px-2 py-1 font-mono">
          ${formatPrice(chartData.length ? chartData[chartData.length - 1].value : 0)} 
          <span className={isPositive(priceChange.month) ? "text-primary" : "text-destructive"}>
            ({isPositive(priceChange.month) ? "+" : ""}{priceChange.month}%)
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground">24h Change</p>
          <p className={isPositive(priceChange.day) ? "text-primary font-semibold" : "text-destructive font-semibold"}>
            {isPositive(priceChange.day) ? "+" : ""}{priceChange.day}%
          </p>
        </div>
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground">7d Change</p>
          <p className={isPositive(priceChange.week) ? "text-primary font-semibold" : "text-destructive font-semibold"}>
            {isPositive(priceChange.week) ? "+" : ""}{priceChange.week}%
          </p>
        </div>
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground">30d Change</p>
          <p className={isPositive(priceChange.month) ? "text-primary font-semibold" : "text-destructive font-semibold"}>
            {isPositive(priceChange.month) ? "+" : ""}{priceChange.month}%
          </p>
        </div>
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground">Market Cap</p>
          <p className="text-foreground font-semibold">${formatPrice(priceChange.marketCap)}M</p>
        </div>
      </div>
    </Card>
  );
}

export default PriceChart;
