import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Gemstone } from "@shared/schema";

interface GemstoneCardProps {
  gemstone: Gemstone;
  onPurchase?: (gemstone: Gemstone) => void;
  onListForSale?: (gemstone: Gemstone) => void;
  showActions?: boolean;
}

export function GemstoneCard({ gemstone, onPurchase, onListForSale, showActions = true }: GemstoneCardProps) {
  return (
    <Card className="gemstone-card bg-white rounded-xl shadow-sm hover:shadow-lg border border-gray-200 overflow-hidden">
      <img
        src={gemstone.imageUrl}
        alt={gemstone.name}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{gemstone.name}</h3>
          {gemstone.isVerified && (
            <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
              Verified
            </Badge>
          )}
        </div>
        
        <p className="text-sm text-gray-600 mb-3">{gemstone.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="text-lg font-bold text-gray-900">{gemstone.priceEth} ETH</div>
          {gemstone.verificationScore && (
            <div className="text-sm text-gray-500">
              AI Score: <span className="font-medium text-primary">{gemstone.verificationScore}%</span>
            </div>
          )}
        </div>
        
        {showActions && (
          <div className="flex gap-2">
            {onPurchase && gemstone.isListed && (
              <Button
                className="flex-1 bg-primary hover:bg-primary/90 text-white"
                onClick={() => onPurchase(gemstone)}
              >
                Purchase NFT
              </Button>
            )}
            
            {onListForSale && !gemstone.isListed && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onListForSale(gemstone)}
              >
                List for Sale
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
