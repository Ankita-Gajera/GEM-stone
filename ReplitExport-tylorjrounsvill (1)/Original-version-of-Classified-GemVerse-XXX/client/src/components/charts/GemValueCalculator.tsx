/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatPrice } from '@/lib/utils';

interface GemValueCalculatorProps {
  onCalculate?: (result: CalculationResult) => void;
}

interface CalculationResult {
  minValue: number;
  maxValue: number;
  gemstoneType: string;
  caratWeight: number;
  colorGrade: string;
  clarity: string;
  tone?: string;
  saturation?: string;
  hue?: string;
}

// GIA color grading system for colored gemstones
interface GiaColorOption {
  id: string;
  label: string;
  description: string;
  exampleColor: string;
  value: number; // Multiplier for calculation
}

// Define the color tone options based on GIA standards
const toneOptions: GiaColorOption[] = [
  { id: 'very-light', label: 'Very Light', description: 'Almost white with slight hue', exampleColor: '#f0f8ff', value: 0.6 },
  { id: 'light', label: 'Light', description: 'Pale color intensity', exampleColor: '#cce6ff', value: 0.8 },
  { id: 'medium-light', label: 'Medium Light', description: 'Light but noticeable color', exampleColor: '#99ccff', value: 0.9 },
  { id: 'medium', label: 'Medium', description: 'Balanced color intensity', exampleColor: '#3399ff', value: 1.0 },
  { id: 'medium-dark', label: 'Medium Dark', description: 'Rich color with depth', exampleColor: '#0066cc', value: 1.2 },
  { id: 'dark', label: 'Dark', description: 'Deep rich color', exampleColor: '#004080', value: 1.1 },
  { id: 'very-dark', label: 'Very Dark', description: 'Almost black with hue still visible', exampleColor: '#00264d', value: 0.8 }
];

// Define the color saturation options based on GIA standards
const saturationOptions: GiaColorOption[] = [
  { id: 'grayish-brownish', label: 'Grayish/Brownish', description: 'Color appears dull or muddy', exampleColor: '#6e7a94', value: 0.5 },
  { id: 'slightly-grayish', label: 'Slightly Grayish', description: 'Somewhat muted color', exampleColor: '#5d82c1', value: 0.7 },
  { id: 'very-slightly-grayish', label: 'Very Slightly Grayish', description: 'Slight grayish tint', exampleColor: '#4d88db', value: 0.9 },
  { id: 'moderately-strong', label: 'Moderately Strong', description: 'Good color purity', exampleColor: '#1e90ff', value: 1.1 },
  { id: 'strong', label: 'Strong', description: 'Vibrant pure color', exampleColor: '#0066ff', value: 1.3 },
  { id: 'vivid', label: 'Vivid', description: 'Highest color purity and brightness', exampleColor: '#0047ab', value: 1.5 }
];

// Define hue options for colored gemstones
const hueOptions: Record<string, GiaColorOption[]> = {
  'Sapphire': [
    { id: 'blue', label: 'Blue', description: 'Classic blue sapphire', exampleColor: '#0047ab', value: 1.3 },
    { id: 'royal-blue', label: 'Royal Blue', description: 'Highly valued vivid blue', exampleColor: '#002366', value: 1.5 },
    { id: 'cornflower-blue', label: 'Cornflower Blue', description: 'Desirable medium-light blue', exampleColor: '#6495ed', value: 1.4 },
    { id: 'purple-blue', label: 'Purple-Blue', description: 'Blue with purple undertones', exampleColor: '#5d3fd3', value: 1.2 },
    { id: 'violet', label: 'Violet', description: 'Strong purple component', exampleColor: '#7f00ff', value: 1.1 },
    { id: 'pink', label: 'Pink', description: 'Pink sapphire variety', exampleColor: '#ff69b4', value: 1.2 },
    { id: 'yellow', label: 'Yellow', description: 'Yellow sapphire variety', exampleColor: '#ffd700', value: 1.0 },
    { id: 'green', label: 'Green', description: 'Green sapphire variety', exampleColor: '#008000', value: 0.9 },
    { id: 'padparadscha', label: 'Padparadscha', description: 'Rare orange-pink blend', exampleColor: '#ff9966', value: 1.6 }
  ],
  'Ruby': [
    { id: 'pigeon-blood', label: 'Pigeon Blood Red', description: 'Highly valued vivid red', exampleColor: '#e0115f', value: 1.5 },
    { id: 'red', label: 'Red', description: 'Classic ruby red', exampleColor: '#e60026', value: 1.3 },
    { id: 'purplish-red', label: 'Purplish Red', description: 'Red with purple undertones', exampleColor: '#c71585', value: 1.2 },
    { id: 'pinkish-red', label: 'Pinkish Red', description: 'Red with pink undertones', exampleColor: '#ff3366', value: 1.1 },
    { id: 'orangish-red', label: 'Orangish Red', description: 'Red with orange undertones', exampleColor: '#ff4500', value: 1.0 }
  ],
  'Emerald': [
    { id: 'vivid-green', label: 'Vivid Green', description: 'Highly valued vivid green', exampleColor: '#009b77', value: 1.5 },
    { id: 'grass-green', label: 'Grass Green', description: 'Classic emerald color', exampleColor: '#008f39', value: 1.3 },
    { id: 'slightly-bluish-green', label: 'Slightly Bluish Green', description: 'Green with blue undertones', exampleColor: '#008b8b', value: 1.2 },
    { id: 'slightly-yellowish-green', label: 'Slightly Yellowish Green', description: 'Green with yellow undertones', exampleColor: '#6b8e23', value: 1.0 }
  ],
  'Amethyst': [
    { id: 'deep-purple', label: 'Deep Purple', description: 'Rich royal purple', exampleColor: '#663399', value: 1.3 },
    { id: 'medium-purple', label: 'Medium Purple', description: 'Classic amethyst color', exampleColor: '#9370db', value: 1.1 },
    { id: 'light-purple', label: 'Light Purple', description: 'Pale lavender color', exampleColor: '#d8bfd8', value: 0.9 },
    { id: 'reddish-purple', label: 'Reddish Purple', description: 'Purple with red undertones', exampleColor: '#9b2d86', value: 1.0 }
  ],
  'Spinel': [
    { id: 'red', label: 'Red', description: 'Classic red spinel', exampleColor: '#ff2400', value: 1.4 },
    { id: 'hot-pink', label: 'Hot Pink', description: 'Vibrant pink spinel', exampleColor: '#ff69b4', value: 1.3 },
    { id: 'purple', label: 'Purple', description: 'Rich purple spinel', exampleColor: '#800080', value: 1.2 },
    { id: 'blue', label: 'Blue', description: 'Rare blue spinel', exampleColor: '#0000cd', value: 1.5 },
    { id: 'orange', label: 'Orange', description: 'Orange spinel', exampleColor: '#ff8c00', value: 1.1 }
  ],
  'Aquamarine': [
    { id: 'sky-blue', label: 'Sky Blue', description: 'Classic aquamarine color', exampleColor: '#87ceeb', value: 1.3 },
    { id: 'blue-green', label: 'Blue-Green', description: 'Blue with green undertones', exampleColor: '#5f9ea0', value: 1.1 },
    { id: 'deep-blue', label: 'Deep Blue', description: 'Saturated blue', exampleColor: '#007fff', value: 1.4 }
  ],
  'Tanzanite': [
    { id: 'blue-violet', label: 'Blue-Violet', description: 'Classic tanzanite color', exampleColor: '#4b0082', value: 1.4 },
    { id: 'purple-blue', label: 'Purple-Blue', description: 'Purple with blue tones', exampleColor: '#6a5acd', value: 1.3 },
    { id: 'blue', label: 'Blue', description: 'Strong blue component', exampleColor: '#0000cd', value: 1.2 }
  ],
  'Zircon': [
    { id: 'blue', label: 'Blue', description: 'Classic blue zircon', exampleColor: '#007fff', value: 1.2 },
    { id: 'white', label: 'White', description: 'Colorless zircon', exampleColor: '#f8f8ff', value: 0.9 },
    { id: 'honey', label: 'Honey', description: 'Golden brown zircon', exampleColor: '#daa520', value: 1.0 },
    { id: 'red-brown', label: 'Red-Brown', description: 'Cinnamon to red-brown zircon', exampleColor: '#8b4513', value: 1.1 }
  ],
  'Tourmaline': [
    { id: 'green', label: 'Green', description: 'Green tourmaline', exampleColor: '#228b22', value: 1.1 },
    { id: 'blue', label: 'Blue', description: 'Blue tourmaline', exampleColor: '#4169e1', value: 1.2 },
    { id: 'pink', label: 'Pink', description: 'Pink tourmaline', exampleColor: '#ff69b4', value: 1.1 },
    { id: 'multicolored', label: 'Multicolored', description: 'Bi/tri-colored tourmaline', exampleColor: '#9370db', value: 1.3 }
  ],
  'Rubellite Tourmaline': [
    { id: 'pink-red', label: 'Pink-Red', description: 'Classic rubellite color', exampleColor: '#ff1493', value: 1.3 },
    { id: 'raspberry', label: 'Raspberry', description: 'Deep raspberry red', exampleColor: '#e30b5c', value: 1.4 },
    { id: 'fuchsia', label: 'Fuchsia', description: 'Bright fuchsia pink', exampleColor: '#ff00ff', value: 1.2 }
  ],
  'Watermelon Tourmaline': [
    { id: 'pink-green', label: 'Pink-Green', description: 'Classic watermelon combination', exampleColor: '#ff6b88', value: 1.3 },
    { id: 'tri-color', label: 'Tri-Color', description: 'With pink, green and white zones', exampleColor: '#50c878', value: 1.4 }
  ],
  'Paraiba Tourmaline': [
    { id: 'neon-blue', label: 'Neon Blue', description: 'Electric blue paraiba', exampleColor: '#00bfff', value: 1.8 },
    { id: 'turquoise', label: 'Turquoise', description: 'Turquoise paraiba', exampleColor: '#40e0d0', value: 1.7 },
    { id: 'green-blue', label: 'Green-Blue', description: 'Green with blue flash', exampleColor: '#008b8b', value: 1.6 }
  ],
  'Apatite': [
    { id: 'neon-blue', label: 'Neon Blue', description: 'Electric blue apatite', exampleColor: '#1e90ff', value: 1.1 },
    { id: 'blue-green', label: 'Blue-Green', description: 'Teal apatite', exampleColor: '#008080', value: 1.0 },
    { id: 'yellow', label: 'Yellow', description: 'Yellow to golden apatite', exampleColor: '#ffd700', value: 0.9 }
  ],
  'Topaz': [
    { id: 'blue', label: 'Blue', description: 'Blue topaz', exampleColor: '#add8e6', value: 0.8 },
    { id: 'imperial', label: 'Imperial', description: 'Orange-red imperial topaz', exampleColor: '#ff7f50', value: 1.5 },
    { id: 'champagne', label: 'Champagne', description: 'Pale yellow to brown', exampleColor: '#f5deb3', value: 0.9 },
    { id: 'white', label: 'White', description: 'Colorless topaz', exampleColor: '#f8f8ff', value: 0.7 },
    { id: 'pink', label: 'Pink', description: 'Pink topaz', exampleColor: '#ffb6c1', value: 1.0 }
  ],
  'Citrine': [
    { id: 'lemon', label: 'Lemon', description: 'Bright yellow citrine', exampleColor: '#fff44f', value: 0.9 },
    { id: 'madeira', label: 'Madeira', description: 'Orange-brown citrine', exampleColor: '#d2691e', value: 1.0 },
    { id: 'golden', label: 'Golden', description: 'Golden amber citrine', exampleColor: '#daa520', value: 1.1 }
  ],
  'Demantoid Garnet': [
    { id: 'vivid-green', label: 'Vivid Green', description: 'Classic demantoid color', exampleColor: '#50c878', value: 1.5 },
    { id: 'yellowish-green', label: 'Yellowish Green', description: 'Green with yellow tones', exampleColor: '#9acd32', value: 1.3 }
  ],
  'Tsavorite Garnet': [
    { id: 'forest-green', label: 'Forest Green', description: 'Deep green tsavorite', exampleColor: '#228b22', value: 1.4 },
    { id: 'emerald-green', label: 'Emerald Green', description: 'Bright green similar to emerald', exampleColor: '#00c957', value: 1.6 }
  ],
  'Spessartite Garnet': [
    { id: 'mandarin', label: 'Mandarin', description: 'Bright orange spessartite', exampleColor: '#ff8c00', value: 1.5 },
    { id: 'reddish-orange', label: 'Reddish Orange', description: 'Orange with red tones', exampleColor: '#ff4500', value: 1.3 }
  ],
  'Rhodolite Garnet': [
    { id: 'raspberry', label: 'Raspberry', description: 'Raspberry red to purple', exampleColor: '#e30b5c', value: 1.2 },
    { id: 'purple-red', label: 'Purple-Red', description: 'Purple with red undertones', exampleColor: '#800080', value: 1.3 }
  ],
  'Purple Garnet': [
    { id: 'grape', label: 'Grape', description: 'Deep grape purple', exampleColor: '#6f2da8', value: 1.3 },
    { id: 'lavender', label: 'Lavender', description: 'Purple with lavender tones', exampleColor: '#b57edc', value: 1.2 }
  ],
  'Color Changing Garnet': [
    { id: 'blue-green-red', label: 'Blue/Green to Red', description: 'Changes from blue-green to red', exampleColor: '#008b8b', value: 1.7 },
    { id: 'purple-red', label: 'Purple to Red', description: 'Changes from purple to red', exampleColor: '#800080', value: 1.6 }
  ],
  'Ametrine': [
    { id: 'purple-yellow', label: 'Purple-Yellow', description: 'Classic ametrine color zones', exampleColor: '#9b30ff', value: 1.2 }
  ],
  'Alexandrite': [
    { id: 'color-change', label: 'Color Change', description: 'Green to red color change', exampleColor: '#008000', value: 1.8 },
    { id: 'bluish-green', label: 'Bluish Green (Daylight)', description: 'Bluish green in daylight', exampleColor: '#008b8b', value: 1.7 },
    { id: 'purplish-red', label: 'Purplish Red (Incandescent)', description: 'Purplish red in incandescent light', exampleColor: '#8b008b', value: 1.7 }
  ],
  'Grandidierite': [
    { id: 'blue-green', label: 'Blue-Green', description: 'Rare blue-green grandidierite', exampleColor: '#006d5b', value: 1.7 }
  ],
  'Chrysoberyl': [
    { id: 'yellow-green', label: 'Yellow-Green', description: 'Classic chrysoberyl color', exampleColor: '#9acd32', value: 1.2 },
    { id: 'honey', label: 'Honey', description: 'Golden honey color', exampleColor: '#daa520', value: 1.3 },
    { id: 'cats-eye', label: 'Cat\'s Eye', description: 'With chatoyancy effect', exampleColor: '#b8860b', value: 1.4 }
  ],
  'Chrome Tourmaline': [
    { id: 'chrome-green', label: 'Chrome Green', description: 'Vivid green chrome tourmaline', exampleColor: '#009e60', value: 1.5 }
  ],
  'Sphene': [
    { id: 'yellow-green', label: 'Yellow-Green', description: 'Yellow to green sphene', exampleColor: '#9acd32', value: 1.3 },
    { id: 'orange-brown', label: 'Orange-Brown', description: 'Orange to brown sphene', exampleColor: '#cd853f', value: 1.2 }
  ],
  'Morganite': [
    { id: 'peach', label: 'Peach', description: 'Peach morganite', exampleColor: '#ffcba4', value: 1.2 },
    { id: 'pink', label: 'Pink', description: 'Pink morganite', exampleColor: '#ffb6c1', value: 1.3 },
    { id: 'salmon', label: 'Salmon', description: 'Salmon pink morganite', exampleColor: '#fa8072', value: 1.4 }
  ],
  'Fire Opal': [
    { id: 'orange', label: 'Orange', description: 'Bright orange fire opal', exampleColor: '#ff4500', value: 1.3 },
    { id: 'red-orange', label: 'Red-Orange', description: 'Red to orange fire opal', exampleColor: '#ff8c00', value: 1.4 },
    { id: 'yellow', label: 'Yellow', description: 'Yellow fire opal', exampleColor: '#ffd700', value: 1.2 }
  ]
};

// Diamond color grades based on GIA standards
const diamondColorGrades: GiaColorOption[] = [
  { id: 'D', label: 'D', description: 'Absolutely Colorless', exampleColor: '#ffffff', value: 1.5 },
  { id: 'E', label: 'E', description: 'Colorless', exampleColor: '#fffafa', value: 1.3 },
  { id: 'F', label: 'F', description: 'Colorless', exampleColor: '#fffaf0', value: 1.1 },
  { id: 'G', label: 'G', description: 'Near Colorless', exampleColor: '#fffacd', value: 1.0 },
  { id: 'H', label: 'H', description: 'Near Colorless', exampleColor: '#fff8dc', value: 0.9 },
  { id: 'I', label: 'I', description: 'Near Colorless', exampleColor: '#fff5ee', value: 0.8 },
  { id: 'J', label: 'J', description: 'Near Colorless', exampleColor: '#fff0f5', value: 0.75 },
  { id: 'K', label: 'K', description: 'Faint Yellow', exampleColor: '#fffdd0', value: 0.7 },
  { id: 'L', label: 'L', description: 'Faint Yellow', exampleColor: '#ffffe0', value: 0.65 },
  { id: 'M', label: 'M', description: 'Very Light Yellow', exampleColor: '#ffff99', value: 0.6 },
  { id: 'N', label: 'N', description: 'Very Light Yellow', exampleColor: '#ffff7f', value: 0.55 },
  { id: 'Z', label: 'Z', description: 'Light Yellow', exampleColor: '#ffff00', value: 0.5 }
];

function GemValueCalculator({ onCalculate }: GemValueCalculatorProps) {
  const [gemstoneType, setGemstoneType] = useState('Diamond');
  const [caratWeight, setCaratWeight] = useState('1.0');
  const [colorGrade, setColorGrade] = useState('D');
  const [clarity, setClarity] = useState('FL');
  const [hue, setHue] = useState('blue');
  const [tone, setTone] = useState('medium');
  const [saturation, setSaturation] = useState('strong');
  const [result, setResult] = useState<CalculationResult | null>(null);

  // Determine if we should show colored stone grading or diamond grading
  const isColoredGemstone = gemstoneType !== 'Diamond';
  
  // Find the selected options for display
  const selectedTone = toneOptions.find(option => option.id === tone);
  const selectedSaturation = saturationOptions.find(option => option.id === saturation);
  const selectedHue = isColoredGemstone && hueOptions[gemstoneType] ? 
    hueOptions[gemstoneType].find(option => option.id === hue) : null;
  const selectedDiamondGrade = diamondColorGrades.find(option => option.id === colorGrade);

  // Get all applicable hues for the current gemstone type
  const availableHues = useMemo(() => {
    return hueOptions[gemstoneType] || [];
  }, [gemstoneType]);

  // Reset hue when gemstone type changes
  useEffect(() => {
    if (isColoredGemstone && availableHues.length > 0) {
      setHue(availableHues[0].id);
    }
  }, [gemstoneType, isColoredGemstone, availableHues]);

  const handleCalculate = () => {
    // Base prices for each gemstone type
    const basePrices: Record<string, number> = {
      'Diamond': 2000,
      'Sapphire': 1000,
      'Ruby': 1500,
      'Emerald': 1200,
      'Amethyst': 300,
      'Spinel': 800,
      'Aquamarine': 500,
      'Tanzanite': 600,
      'Zircon': 300,
      'Tourmaline': 400,
      'Rubellite Tourmaline': 600,
      'Watermelon Tourmaline': 500,
      'Paraiba Tourmaline': 2500,
      'Apatite': 200,
      'Topaz': 200,
      'Citrine': 150,
      'Demantoid Garnet': 1800,
      'Tsavorite Garnet': 1200,
      'Spessartite Garnet': 1000,
      'Rhodolite Garnet': 400,
      'Purple Garnet': 500,
      'Color Changing Garnet': 1500,
      'Ametrine': 250,
      'Alexandrite': 4000,
      'Grandidierite': 3000,
      'Chrysoberyl': 700,
      'Chrome Tourmaline': 800,
      'Sphene': 600,
      'Morganite': 400,
      'Fire Opal': 250
    };
    
    let colorMult = 1.0;
    
    // Calculate color multiplier based on gemstone type
    if (isColoredGemstone) {
      // For colored stones, use the tone, saturation, and hue multipliers
      const toneMult = selectedTone?.value || 1.0;
      const saturationMult = selectedSaturation?.value || 1.0;
      const hueMult = selectedHue?.value || 1.0;
      
      // Combine multipliers for colored stones
      colorMult = toneMult * saturationMult * hueMult;
    } else {
      // For diamonds, use the diamond color grade multiplier
      colorMult = selectedDiamondGrade?.value || 1.0;
    }
    
    // Multipliers based on clarity
    const clarityMultipliers: Record<string, number> = {
      'FL': 1.5, 'IF': 1.3, 'VVS1': 1.2, 'VVS2': 1.1, 'VS1': 1.0, 'VS2': 0.9,
      'SI1': 0.8, 'SI2': 0.7, 'I1': 0.5, 'I2': 0.4, 'I3': 0.3
    };
    
    const basePrice = basePrices[gemstoneType] || 1000;
    const clarityMult = clarityMultipliers[clarity] || 1;
    const caratMult = Math.pow(parseFloat(caratWeight), 1.5); // Carat weight has exponential effect on price
    
    const calculatedValue = basePrice * colorMult * clarityMult * caratMult;
    
    // Add a range variation of ±10%
    const minValue = calculatedValue * 0.9;
    const maxValue = calculatedValue * 1.1;
    
    const calculationResult: CalculationResult = {
      minValue,
      maxValue,
      gemstoneType,
      caratWeight: parseFloat(caratWeight),
      colorGrade: isColoredGemstone ? 'N/A' : colorGrade, // Only relevant for diamonds
      clarity,
      tone: isColoredGemstone ? tone : undefined,
      saturation: isColoredGemstone ? saturation : undefined,
      hue: isColoredGemstone ? hue : undefined
    };
    
    setResult(calculationResult);
    
    if (onCalculate) {
      onCalculate(calculationResult);
    }
  };

  return (
    <Card className="bg-secondary p-6 rounded-lg">
      <h3 className="text-foreground font-heading font-semibold mb-4">Gemstone Value Calculator</h3>

      <div className="space-y-4">
        <div>
          <Label htmlFor="gemstone-type" className="text-foreground/80 text-sm mb-2">Gemstone Type</Label>
          <Select value={gemstoneType} onValueChange={setGemstoneType}>
            <SelectTrigger className="w-full bg-muted border-secondary">
              <SelectValue placeholder="Select gemstone type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Major Gemstones</SelectLabel>
                <SelectItem value="Diamond">Diamond</SelectItem>
                <SelectItem value="Sapphire">Sapphire</SelectItem>
                <SelectItem value="Ruby">Ruby</SelectItem>
                <SelectItem value="Emerald">Emerald</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Beryl Group</SelectLabel>
                <SelectItem value="Aquamarine">Aquamarine</SelectItem>
                <SelectItem value="Morganite">Morganite</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Garnet Group</SelectLabel>
                <SelectItem value="Demantoid Garnet">Demantoid Garnet</SelectItem>
                <SelectItem value="Tsavorite Garnet">Tsavorite Garnet</SelectItem>
                <SelectItem value="Spessartite Garnet">Spessartite Garnet</SelectItem>
                <SelectItem value="Rhodolite Garnet">Rhodolite Garnet</SelectItem>
                <SelectItem value="Purple Garnet">Purple Garnet</SelectItem>
                <SelectItem value="Color Changing Garnet">Color Changing Garnet</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Tourmaline Group</SelectLabel>
                <SelectItem value="Tourmaline">Tourmaline</SelectItem>
                <SelectItem value="Rubellite Tourmaline">Rubellite Tourmaline</SelectItem>
                <SelectItem value="Watermelon Tourmaline">Watermelon Tourmaline</SelectItem>
                <SelectItem value="Paraiba Tourmaline">Paraiba Tourmaline</SelectItem>
                <SelectItem value="Chrome Tourmaline">Chrome Tourmaline</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Quartz Group</SelectLabel>
                <SelectItem value="Amethyst">Amethyst</SelectItem>
                <SelectItem value="Citrine">Citrine</SelectItem>
                <SelectItem value="Ametrine">Ametrine</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Color-Change & Rare</SelectLabel>
                <SelectItem value="Alexandrite">Alexandrite</SelectItem>
                <SelectItem value="Tanzanite">Tanzanite</SelectItem>
                <SelectItem value="Grandidierite">Grandidierite</SelectItem>
              </SelectGroup>

              <SelectGroup>
                <SelectLabel>Other Gemstones</SelectLabel>
                <SelectItem value="Spinel">Spinel</SelectItem>
                <SelectItem value="Zircon">Zircon</SelectItem>
                <SelectItem value="Apatite">Apatite</SelectItem>
                <SelectItem value="Topaz">Topaz</SelectItem>
                <SelectItem value="Chrysoberyl">Chrysoberyl</SelectItem>
                <SelectItem value="Sphene">Sphene</SelectItem>
                <SelectItem value="Fire Opal">Fire Opal</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="carat-weight" className="text-foreground/80 text-sm mb-2">Carat Weight</Label>
          <Input
            id="carat-weight"
            type="number"
            step="0.01"
            placeholder="Enter weight in carats"
            className="w-full bg-muted border-secondary"
            value={caratWeight}
            onChange={(e) => setCaratWeight(e.target.value)}
            min="0.1"
            max="100"
          />
        </div>

        {/* Color Grading - Different UI based on gemstone type */}
        <div className="border border-border rounded-md p-4">
          <h4 className="text-foreground font-medium mb-3">GIA Color Grading</h4>

          {isColoredGemstone ? (
            /* Colored Stone Grading System */
            <div className="space-y-3">
              {/* Hue Selection */}
              {availableHues.length > 0 && (
                <div>
                  <Label htmlFor="hue" className="text-foreground/80 text-sm mb-2">Hue</Label>
                  <Select value={hue} onValueChange={setHue}>
                    <SelectTrigger className="w-full bg-muted border-secondary">
                      <SelectValue placeholder="Select hue" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableHues.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          <div className="flex items-center">
                            <div 
                              className="w-4 h-4 rounded-full mr-2" 
                              style={{ backgroundColor: option.exampleColor }}
                            ></div>
                            <span>{option.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedHue && (
                    <p className="text-xs text-muted-foreground mt-1">{selectedHue.description}</p>
                  )}
                </div>
              )}

              {/* Tone Selection */}
              <div>
                <Label htmlFor="tone" className="text-foreground/80 text-sm mb-2">Tone</Label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="w-full bg-muted border-secondary">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    {toneOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedTone && (
                  <p className="text-xs text-muted-foreground mt-1">{selectedTone.description}</p>
                )}
              </div>

              {/* Saturation Selection */}
              <div>
                <Label htmlFor="saturation" className="text-foreground/80 text-sm mb-2">Saturation</Label>
                <Select value={saturation} onValueChange={setSaturation}>
                  <SelectTrigger className="w-full bg-muted border-secondary">
                    <SelectValue placeholder="Select saturation" />
                  </SelectTrigger>
                  <SelectContent>
                    {saturationOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedSaturation && (
                  <p className="text-xs text-muted-foreground mt-1">{selectedSaturation.description}</p>
                )}
              </div>

              {/* Color Preview */}
              <div className="mt-3 pt-3 border-t border-border">
                <Label className="text-foreground/80 text-sm mb-2">Color Preview</Label>
                <div className="flex items-center">
                  <div 
                    className="w-8 h-8 rounded-md border border-border shadow-sm"
                    style={{ 
                      backgroundColor: selectedHue?.exampleColor || '#cccccc',
                      opacity: selectedTone?.id === 'very-light' ? 0.3 : 
                              selectedTone?.id === 'light' ? 0.5 :
                              selectedTone?.id === 'medium-light' ? 0.7 :
                              selectedTone?.id === 'medium' ? 0.9 :
                              selectedTone?.id === 'medium-dark' ? 1.1 :
                              selectedTone?.id === 'dark' ? 1.3 : 1.5,
                      filter: selectedSaturation?.id === 'grayish-brownish' ? 'grayscale(60%)' :
                              selectedSaturation?.id === 'slightly-grayish' ? 'grayscale(40%)' :
                              selectedSaturation?.id === 'very-slightly-grayish' ? 'grayscale(20%)' :
                              selectedSaturation?.id === 'moderately-strong' ? 'saturate(120%)' :
                              selectedSaturation?.id === 'strong' ? 'saturate(150%)' : 
                              'saturate(180%)'
                    }}
                  ></div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">
                      {selectedSaturation?.label} {selectedTone?.label} {selectedHue?.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      GIA Color Code: {selectedTone?.label} {selectedSaturation?.label} {selectedHue?.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Diamond Grading System */
            <div>
              <Label htmlFor="color-grade" className="text-foreground/80 text-sm mb-2">Diamond Color Grade</Label>
              <Select value={colorGrade} onValueChange={setColorGrade}>
                <SelectTrigger className="w-full bg-muted border-secondary">
                  <SelectValue placeholder="Select color grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Colorless</SelectLabel>
                    {diamondColorGrades.slice(0, 3).map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label} ({option.description})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>Near Colorless</SelectLabel>
                    {diamondColorGrades.slice(3, 7).map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label} ({option.description})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>Faint Color</SelectLabel>
                    {diamondColorGrades.slice(7, 9).map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label} ({option.description})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>Very Light to Light Color</SelectLabel>
                    {diamondColorGrades.slice(9).map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: option.exampleColor }}
                          ></div>
                          <span>{option.label} ({option.description})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {selectedDiamondGrade && (
                <div className="mt-3 flex items-center">
                  <div 
                    className="w-6 h-6 rounded-md border border-border"
                    style={{ backgroundColor: selectedDiamondGrade.exampleColor }}
                  ></div>
                  <p className="ml-2 text-sm text-foreground">
                    Grade {selectedDiamondGrade.label}: {selectedDiamondGrade.description}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="clarity" className="text-foreground/80 text-sm mb-2">Clarity</Label>
          <Select value={clarity} onValueChange={setClarity}>
            <SelectTrigger className="w-full bg-muted border-secondary">
              <SelectValue placeholder="Select clarity" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Flawless</SelectLabel>
                <SelectItem value="FL">FL (Flawless)</SelectItem>
                <SelectItem value="IF">IF (Internally Flawless)</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Very Very Slightly Included</SelectLabel>
                <SelectItem value="VVS1">VVS1 (Very Very Slightly Included 1)</SelectItem>
                <SelectItem value="VVS2">VVS2 (Very Very Slightly Included 2)</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Very Slightly Included</SelectLabel>
                <SelectItem value="VS1">VS1 (Very Slightly Included 1)</SelectItem>
                <SelectItem value="VS2">VS2 (Very Slightly Included 2)</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Slightly Included</SelectLabel>
                <SelectItem value="SI1">SI1 (Slightly Included 1)</SelectItem>
                <SelectItem value="SI2">SI2 (Slightly Included 2)</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Included</SelectLabel>
                <SelectItem value="I1">I1 (Included 1)</SelectItem>
                <SelectItem value="I2">I2 (Included 2)</SelectItem>
                <SelectItem value="I3">I3 (Included 3)</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
          onClick={handleCalculate}
        >
          Calculate Value
        </Button>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-lg border border-primary/30">
            <p className="text-sm text-foreground/80">Estimated Value Range:</p>
            <p className="text-xl font-semibold text-foreground mt-1">
              ${formatPrice(result.minValue)} - ${formatPrice(result.maxValue)} USD
            </p>
            <p className="text-sm text-foreground/80 mt-3">Gemstone Details:</p>
            <div className="text-sm text-muted-foreground space-y-1 mt-1">
              <p>{result.gemstoneType}, {result.caratWeight} carat</p>
              {!isColoredGemstone ? (
                <p>Color: {result.colorGrade} • Clarity: {result.clarity}</p>
              ) : (
                <p>
                  Color: {selectedSaturation?.label} {selectedTone?.label} {selectedHue?.label} • Clarity: {result.clarity}
                </p>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Based on current market rates for similar stones
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default GemValueCalculator;
