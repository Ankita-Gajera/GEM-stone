/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Box } from 'lucide-react';
import { formatCrypto } from '@/lib/utils';
import { Gemstone } from '@shared/schema';

interface GemCardProps {
  gemstone: Partial<Gemstone>;
  onBuy?: () => void;
  onView?: () => void;
}

function GemCard({ gemstone, onBuy, onView }: GemCardProps) {
  if (!gemstone) return null;
  
  const {
    id = 0,
    name = '',
    type = '',
    caratWeight = 0,
    certification = '',
    gradeColor = '',
    clarity = '',
    imageUrl = '',
    price = 0,
    tokenId = ''
  } = gemstone;
  
  return (
    <Card className="overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition duration-300 border border-secondary hover:border-primary/50">
      <div className="relative">
        <div className="w-full h-48 bg-muted">
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-primary">
          {caratWeight} Carat
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent h-20"></div>
      </div>
      <CardContent className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-foreground font-heading font-semibold">{name}</h3>
            <p className="text-muted-foreground text-sm mt-1">
              {certification} • {gradeColor} Color • {clarity} Clarity
            </p>
          </div>
          <Badge variant="outline" className="bg-accent/20 text-accent px-2 py-1 rounded-full text-xs font-mono">
            #{tokenId || id}
          </Badge>
        </div>
        <div className="mt-3 pt-3 border-t border-secondary flex justify-between items-center">
          <div>
            <p className="text-xs text-muted-foreground">Current Price</p>
            <p className="text-foreground font-semibold flex items-center">
              <span className="text-primary mr-2 text-xs">◆</span>
              {formatCrypto(price as number)} CRGV
            </p>
          </div>
          <div className="flex space-x-2">
            {onView && (
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary/50"
                onClick={onView}
              >
                <Box className="h-4 w-4 mr-1" />
                View
              </Button>
            )}
            {onBuy && (
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary/50"
                onClick={onBuy}
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                Buy
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default GemCard;
