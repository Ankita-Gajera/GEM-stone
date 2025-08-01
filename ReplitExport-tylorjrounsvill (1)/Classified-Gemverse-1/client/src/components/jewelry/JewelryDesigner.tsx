/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import Gem3DViewer from "@/components/ui/gem-3d-viewer";
import { gemstones, GemstoneItem } from '@/data/mockGemstones';
import { useToast } from '@/hooks/use-toast';
import { formatPrice } from '@/lib/utils';

// Define setting types
interface JewelrySetting {
  id: string;
  name: string;
  type: 'ring' | 'pendant' | 'earrings' | 'bracelet';
  description: string;
  basePrice: number;
  materialOptions: MaterialOption[];
  imageUrl: string;
  model3dUrl?: string;
  supportedGemTypes: string[];
}

interface MaterialOption {
  id: string;
  name: string;
  description: string;
  priceMultiplier: number;
  color: string;
}

// Mock data for jewelry settings
const jewelrySettings: JewelrySetting[] = [
  {
    id: 'solitaire-ring',
    name: 'Solitaire Ring',
    type: 'ring',
    description: 'Classic solitaire design with a single gemstone in a timeless setting.',
    basePrice: 650,
    materialOptions: [
      { id: '14k-white', name: '14K White Gold', description: 'Classic white gold alloy', priceMultiplier: 1.0, color: '#f0f0f0' },
      { id: '14k-yellow', name: '14K Yellow Gold', description: 'Traditional yellow gold', priceMultiplier: 1.0, color: '#ffd700' },
      { id: '14k-rose', name: '14K Rose Gold', description: 'Romantic rose-colored gold', priceMultiplier: 1.05, color: '#e0bfb8' },
      { id: 'platinum', name: 'Platinum', description: 'Premium platinum setting', priceMultiplier: 1.75, color: '#e5e4e2' },
    ],
    imageUrl: '/jewelry/solitaire-ring.png',
    supportedGemTypes: ['diamond', 'sapphire', 'ruby', 'emerald', 'amethyst']
  },
  {
    id: 'halo-ring',
    name: 'Halo Ring',
    type: 'ring',
    description: 'Elegant halo design with small diamonds surrounding the center stone.',
    basePrice: 1200,
    materialOptions: [
      { id: '14k-white', name: '14K White Gold', description: 'Classic white gold alloy', priceMultiplier: 1.0, color: '#f0f0f0' },
      { id: '14k-yellow', name: '14K Yellow Gold', description: 'Traditional yellow gold', priceMultiplier: 1.0, color: '#ffd700' },
      { id: '14k-rose', name: '14K Rose Gold', description: 'Romantic rose-colored gold', priceMultiplier: 1.05, color: '#e0bfb8' },
      { id: 'platinum', name: 'Platinum', description: 'Premium platinum setting', priceMultiplier: 1.75, color: '#e5e4e2' },
    ],
    imageUrl: '/jewelry/halo-ring.png',
    supportedGemTypes: ['diamond', 'sapphire', 'ruby', 'emerald', 'amethyst']
  },
  {
    id: 'pendant-solitaire',
    name: 'Solitaire Pendant',
    type: 'pendant',
    description: 'Simple and elegant pendant featuring a single gemstone.',
    basePrice: 850,
    materialOptions: [
      { id: '14k-white', name: '14K White Gold', description: 'Classic white gold alloy', priceMultiplier: 1.0, color: '#f0f0f0' },
      { id: '14k-yellow', name: '14K Yellow Gold', description: 'Traditional yellow gold', priceMultiplier: 1.0, color: '#ffd700' },
      { id: '14k-rose', name: '14K Rose Gold', description: 'Romantic rose-colored gold', priceMultiplier: 1.05, color: '#e0bfb8' },
      { id: 'platinum', name: 'Platinum', description: 'Premium platinum setting', priceMultiplier: 1.75, color: '#e5e4e2' },
    ],
    imageUrl: '/jewelry/pendant.png',
    supportedGemTypes: ['diamond', 'sapphire', 'ruby', 'emerald', 'amethyst', 'tanzanite']
  },
  {
    id: 'stud-earrings',
    name: 'Stud Earrings',
    type: 'earrings',
    description: 'Classic stud earrings, featuring matching gemstones.',
    basePrice: 900,
    materialOptions: [
      { id: '14k-white', name: '14K White Gold', description: 'Classic white gold alloy', priceMultiplier: 1.0, color: '#f0f0f0' },
      { id: '14k-yellow', name: '14K Yellow Gold', description: 'Traditional yellow gold', priceMultiplier: 1.0, color: '#ffd700' },
      { id: '14k-rose', name: '14K Rose Gold', description: 'Romantic rose-colored gold', priceMultiplier: 1.05, color: '#e0bfb8' },
      { id: 'platinum', name: 'Platinum', description: 'Premium platinum setting', priceMultiplier: 1.75, color: '#e5e4e2' },
    ],
    imageUrl: '/jewelry/earrings.png',
    supportedGemTypes: ['diamond', 'sapphire', 'ruby', 'emerald', 'amethyst', 'tanzanite', 'spinel']
  },
  {
    id: 'tennis-bracelet',
    name: 'Tennis Bracelet',
    type: 'bracelet',
    description: 'Elegant bracelet with a continuous line of gemstones.',
    basePrice: 3000,
    materialOptions: [
      { id: '14k-white', name: '14K White Gold', description: 'Classic white gold alloy', priceMultiplier: 1.0, color: '#f0f0f0' },
      { id: '14k-yellow', name: '14K Yellow Gold', description: 'Traditional yellow gold', priceMultiplier: 1.0, color: '#ffd700' },
      { id: '14k-rose', name: '14K Rose Gold', description: 'Romantic rose-colored gold', priceMultiplier: 1.05, color: '#e0bfb8' },
      { id: 'platinum', name: 'Platinum', description: 'Premium platinum setting', priceMultiplier: 1.75, color: '#e5e4e2' },
    ],
    imageUrl: '/jewelry/bracelet.png',
    supportedGemTypes: ['diamond', 'sapphire', 'ruby', 'emerald', 'amethyst']
  }
];

interface JewelryDesignerProps {
  preSelectedGem?: GemstoneItem;
  onSaveDesign?: (design: JewelryDesign) => void;
}

export interface JewelryDesign {
  settingId: string;
  gemstoneId: number;
  materialId: string;
  totalPrice: number;
  size?: number;
  quantity: number;
  notes?: string;
}

export default function JewelryDesigner({ preSelectedGem, onSaveDesign }: JewelryDesignerProps) {
  const { toast } = useToast();
  const [currentTab, setCurrentTab] = useState('rings');
  const [selectedGem, setSelectedGem] = useState<GemstoneItem | null>(preSelectedGem || null);
  const [selectedSetting, setSelectedSetting] = useState<JewelrySetting | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [size, setSize] = useState(7); // Default size for rings
  
  // Filter gemstones that are available for settings (not in loan, listed in marketplace)
  const availableGemstones = gemstones.filter(gem => 
    gem.listed && !gem.inLoan
  );
  
  // Filter settings by current tab
  const filteredSettings = jewelrySettings.filter(setting => {
    switch(currentTab) {
      case 'rings': return setting.type === 'ring';
      case 'pendants': return setting.type === 'pendant';
      case 'earrings': return setting.type === 'earrings';
      case 'bracelets': return setting.type === 'bracelet';
      default: return true;
    }
  });
  
  // Calculate total price when selection changes
  useEffect(() => {
    if (selectedSetting && selectedGem && selectedMaterial) {
      const materialOption = selectedSetting.materialOptions.find(m => m.id === selectedMaterial);
      if (materialOption) {
        const settingPrice = selectedSetting.basePrice * materialOption.priceMultiplier;
        const gemPrice = selectedGem.price;
        setTotalPrice((settingPrice + gemPrice) * quantity);
      }
    } else {
      setTotalPrice(0);
    }
  }, [selectedSetting, selectedGem, selectedMaterial, quantity]);
  
  // Handle saving the design
  const handleSaveDesign = () => {
    if (!selectedSetting || !selectedGem || !selectedMaterial) {
      toast({
        title: "Incomplete Design",
        description: "Please select a setting, gemstone, and material to save your design.",
        variant: "destructive"
      });
      return;
    }
    
    const design: JewelryDesign = {
      settingId: selectedSetting.id,
      gemstoneId: selectedGem.id,
      materialId: selectedMaterial,
      totalPrice,
      quantity,
      size: selectedSetting.type === 'ring' ? size : undefined
    };
    
    if (onSaveDesign) {
      onSaveDesign(design);
    } else {
      toast({
        title: "Design Saved",
        description: "Your jewelry design has been saved. You'll be notified when it's ready.",
      });
    }
  };
  
  // Handle adding the design to cart 
  const handleAddToCart = () => {
    if (!selectedSetting || !selectedGem || !selectedMaterial) {
      toast({
        title: "Incomplete Design",
        description: "Please select a setting, gemstone, and material before adding to cart.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Added to Cart",
      description: "Your custom jewelry design has been added to your cart.",
    });
  };
  
  return (
    <div className="w-full">
      <Tabs defaultValue="rings" onValueChange={setCurrentTab}>
        <TabsList className="grid grid-cols-4 lg:w-[400px] mb-6">
          <TabsTrigger value="rings">Rings</TabsTrigger>
          <TabsTrigger value="pendants">Pendants</TabsTrigger>
          <TabsTrigger value="earrings">Earrings</TabsTrigger>
          <TabsTrigger value="bracelets">Bracelets</TabsTrigger>
        </TabsList>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Setting Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Choose a Setting</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSettings.map(setting => (
                <Card 
                  key={setting.id} 
                  className={`cursor-pointer transition-all ${selectedSetting?.id === setting.id ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => {
                    setSelectedSetting(setting);
                    setSelectedMaterial(setting.materialOptions[0].id);
                  }}
                >
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-sm">{setting.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="h-32 bg-muted rounded flex items-center justify-center">
                      {/* This would display an image of the setting */}
                      <span className="text-xs text-muted-foreground">Setting preview</span>
                    </div>
                    <CardDescription className="mt-2 text-xs">{setting.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <p className="text-sm font-semibold">{formatPrice(setting.basePrice)}</p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Gemstone Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Choose a Gemstone</h3>
            <Select 
              value={selectedGem?.id.toString() || ""} 
              onValueChange={value => {
                const gem = availableGemstones.find(g => g.id.toString() === value);
                if (gem) setSelectedGem(gem);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a gemstone" />
              </SelectTrigger>
              <SelectContent>
                {availableGemstones.map(gem => (
                  <SelectItem key={gem.id} value={gem.id.toString()}>
                    {gem.name} ({gem.type}, {gem.caratWeight}ct) - {formatPrice(gem.price)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedGem && (
              <div className="mt-4">
                <div className="h-48 flex justify-center">
                  <Gem3DViewer 
                    gemstoneType={selectedGem.type.toLowerCase()}
                    caratWeight={selectedGem.caratWeight}
                    gradeColor={selectedGem.gradeColor}
                    clarity={selectedGem.clarity}
                    showInfo
                  />
                </div>
                <div className="mt-4 text-sm">
                  <p><span className="font-semibold">Type:</span> {selectedGem.type}</p>
                  <p><span className="font-semibold">Carat:</span> {selectedGem.caratWeight}ct</p>
                  <p><span className="font-semibold">Grade:</span> {selectedGem.gradeColor}</p>
                  <p><span className="font-semibold">Clarity:</span> {selectedGem.clarity}</p>
                  <p><span className="font-semibold">Price:</span> {formatPrice(selectedGem.price)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Design Options */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Customize Your Design</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Material Options */}
            {selectedSetting && (
              <div>
                <h4 className="text-md font-medium mb-2">Material</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedSetting.materialOptions.map(material => (
                    <div 
                      key={material.id} 
                      className={`p-3 border rounded cursor-pointer flex items-center ${selectedMaterial === material.id ? 'border-primary bg-primary/10' : ''}`}
                      onClick={() => setSelectedMaterial(material.id)}
                    >
                      <div 
                        className="w-4 h-4 rounded-full mr-2" 
                        style={{ backgroundColor: material.color }}
                      ></div>
                      <div>
                        <p className="text-sm font-medium">{material.name}</p>
                        <p className="text-xs text-muted-foreground">{material.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Size Options (for rings) */}
            {selectedSetting && selectedSetting.type === 'ring' && (
              <div>
                <h4 className="text-md font-medium mb-2">Ring Size: {size}</h4>
                <Slider
                  value={[size]}
                  min={4}
                  max={12}
                  step={0.5}
                  onValueChange={values => setSize(values[0])}
                  className="my-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Size 4</span>
                  <span>Size 12</span>
                </div>
              </div>
            )}
            
            {/* Quantity */}
            <div className="md:col-span-2">
              <h4 className="text-md font-medium mb-2">Quantity</h4>
              <div className="flex items-center w-32">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                >-</Button>
                <span className="mx-4 font-medium">{quantity}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setQuantity(prev => prev + 1)}
                >+</Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Price and Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border rounded">
          <div>
            <h3 className="text-lg font-medium">Total Price</h3>
            <p className="text-2xl font-bold">{formatPrice(totalPrice)}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveDesign}>
              Save Design
            </Button>
            <Button onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </Tabs>
    </div>
  );
}