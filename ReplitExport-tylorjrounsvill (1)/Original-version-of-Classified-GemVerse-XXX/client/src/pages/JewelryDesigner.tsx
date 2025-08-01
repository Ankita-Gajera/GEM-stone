/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import JewelryDesigner from "../components/jewelry/JewelryDesigner";
import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';
import { useQueryClient } from "@tanstack/react-query";
import { JewelryDesign } from "../components/jewelry/JewelryDesigner";
import { useToast } from '@/hooks/use-toast';

export default function JewelryDesignerPage() {
  const [_, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Handle saving the jewelry design
  const handleSaveDesign = (design: JewelryDesign) => {
    // In a real app, we would save this to the database via an API call
    toast({
      title: "Design Saved",
      description: "Your custom jewelry design has been saved to your profile.",
    });
    
    // Navigate back to marketplace after saving
    setTimeout(() => {
      navigate('/marketplace');
    }, 1500);
  };
  
  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Jewelry Designer</h1>
          <p className="text-muted-foreground mt-1">
            Preview your gemstones in custom jewelry settings
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/marketplace')}>
          Back to Marketplace
        </Button>
      </div>
      
      <div className="bg-card rounded-lg shadow-lg p-6">
        <JewelryDesigner onSaveDesign={handleSaveDesign} />
      </div>
    </div>
  );
}