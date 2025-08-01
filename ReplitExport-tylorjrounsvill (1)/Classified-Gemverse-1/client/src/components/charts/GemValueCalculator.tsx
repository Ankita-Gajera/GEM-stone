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
import { Gem, Eye, Microscope, MapPin, Star, Shield, Palette } from 'lucide-react';
import AdvancedColorPicker from '@/components/ui/advanced-color-picker';
import { validateGemstoneInput } from '@/utils/security';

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
  cutType: string;
  tone?: string;
  saturation?: string;
  hue?: string;
  primaryColor?: string;
  secondaryColor?: string;
  blendMode?: string;
  blendRatio?: number;
}

interface ColorValue {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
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

// Comprehensive gemstone information database
interface GemstoneInfo {
  name: string;
  hardness: string;
  crystalSystem: string;
  refractiveIndex: string;
  specificGravity: string;
  origin: string[];
  commonInclusions: string[];
  identificationTips: string[];
  facts: string[];
  treatments: string[];
  care: string[];
  imageUrl?: string;
}

const gemstoneDatabase: Record<string, GemstoneInfo> = {
  'Diamond': {
    name: 'Diamond',
    hardness: '10 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '2.417',
    specificGravity: '3.52',
    origin: ['South Africa', 'Botswana', 'Russia', 'Canada', 'Australia'],
    commonInclusions: [
      'Carbon spots (black inclusions)',
      'Feathers (internal fractures)',
      'Clouds (clusters of tiny inclusions)',
      'Needles (thin crystal inclusions)',
      'Twinning wisps (growth lines)'
    ],
    identificationTips: [
      'Highest hardness of all gemstones (10)',
      'Brilliant adamantine luster',
      'High dispersion creates rainbow fire',
      'Single refraction (singly refractive)',
      'Conducts heat rapidly (feels cold to touch)'
    ],
    facts: [
      'Only gemstone made of a single element (carbon)',
      'Forms 90-120 miles below Earth\'s surface',
      'Most diamonds are over 1 billion years old',
      'Can withstand temperatures up to 1,832°F',
      'Name comes from Greek "adamas" meaning invincible'
    ],
    treatments: [
      'High Pressure High Temperature (HPHT)',
      'Irradiation for color enhancement',
      'Laser drilling for inclusion removal',
      'Fracture filling with glass-like substances'
    ],
    care: [
      'Clean with warm soapy water and soft brush',
      'Avoid harsh chemicals and extreme temperature changes',
      'Store separately to prevent scratching other gems',
      'Professional cleaning recommended annually'
    ],
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImRpYW1vbmRHcmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz4KPHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiNlZGVkZWQiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZGRkZGRkIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHBvbHlnb24gcG9pbnRzPSIxMDAsMjAgMTYwLDYwIDEwMCwxODAgNDAsNjAiIGZpbGw9InVybCgjZGlhbW9uZEdyYWRpZW50KSIgc3Ryb2tlPSIjY2NjY2NjIiBzdHJva2Utd2lkdGg9IjIiLz4KPGxpbmUgeDE9IjEwMCIgeTE9IjIwIiB4Mj0iMTAwIiB5Mj0iMTgwIiBzdHJva2U9IiNiYmJiYmIiIHN0cm9rZS13aWR0aD0iMSIvPgo8bGluZSB4MT0iNDAiIHkxPSI2MCIgeDI9IjE2MCIgeTI9IjYwIiBzdHJva2U9IiNiYmJiYmIiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4='
  },
  'Sapphire': {
    name: 'Sapphire',
    hardness: '9 (Mohs Scale)',
    crystalSystem: 'Trigonal (Hexagonal)',
    refractiveIndex: '1.762-1.778',
    specificGravity: '4.00',
    origin: ['Kashmir', 'Myanmar', 'Sri Lanka', 'Madagascar', 'Thailand'],
    commonInclusions: [
      'Silk (rutile needle inclusions)',
      'Color zoning (uneven color distribution)',
      'Fingerprints (healed fractures)',
      'Crystal inclusions (zircon, spinel)',
      'Negative crystals (cavities)'
    ],
    identificationTips: [
      'Hardness 9, second only to diamond',
      'Strong pleochroism in blue varieties',
      'Silk inclusions create asterism in star sapphires',
      'Uniaxial negative optical character',
      'No cleavage, conchoidal fracture'
    ],
    facts: [
      'All corundum except red (ruby) is sapphire',
      'Padparadscha sapphires are rarest variety',
      'Kashmir sapphires show distinctive "velvet" appearance',
      'Can form naturally in every color except red',
      'Star sapphires show 6-ray or 12-ray stars'
    ],
    treatments: [
      'Heat treatment to improve color and clarity',
      'Beryllium diffusion for color enhancement',
      'Lattice diffusion for deeper color penetration',
      'Fracture filling with lead glass'
    ],
    care: [
      'Clean with warm soapy water',
      'Ultrasonic cleaning generally safe',
      'Avoid extreme temperature changes',
      'Professional inspection for filled stones'
    ]
  },
  'Ruby': {
    name: 'Ruby',
    hardness: '9 (Mohs Scale)',
    crystalSystem: 'Trigonal (Hexagonal)',
    refractiveIndex: '1.762-1.778',
    specificGravity: '4.00',
    origin: ['Myanmar', 'Thailand', 'Sri Lanka', 'Madagascar', 'Mozambique'],
    commonInclusions: [
      'Silk (rutile needles)',
      'Color zoning',
      'Fingerprint inclusions',
      'Crystal inclusions',
      'Growth tubes'
    ],
    identificationTips: [
      'Red variety of corundum',
      'Strong red fluorescence under UV light',
      'Distinct pleochroism (red to orangish-red)',
      'Hardness 9 with no cleavage',
      'Silk inclusions indicate natural origin'
    ],
    facts: [
      'Pigeon blood rubies from Myanmar are most valued',
      'Large rubies are rarer than large diamonds',
      'Name comes from Latin "ruber" meaning red',
      'Believed to protect warriors in ancient times',
      'Star rubies show asterism like sapphires'
    ],
    treatments: [
      'Heat treatment (very common)',
      'Lead glass filling for fractures',
      'Flux healing of surface-reaching fractures',
      'Beryllium diffusion (less common)'
    ],
    care: [
      'Gentle cleaning for filled stones',
      'Avoid ultrasonic if glass-filled',
      'Warm soapy water is safest',
      'Professional cleaning recommended'
    ]
  },
  'Emerald': {
    name: 'Emerald',
    hardness: '7.5-8 (Mohs Scale)',
    crystalSystem: 'Hexagonal',
    refractiveIndex: '1.577-1.583',
    specificGravity: '2.70',
    origin: ['Colombia', 'Zambia', 'Brazil', 'Afghanistan', 'Ethiopia'],
    commonInclusions: [
      'Three-phase inclusions (jardin)',
      'Fractures and fissures',
      'Chromite crystals',
      'Pyrite inclusions',
      'Growth tubes'
    ],
    identificationTips: [
      'Green beryl colored by chromium/vanadium',
      'Typical jardin (garden) inclusions',
      'Lower hardness than sapphire/ruby',
      'Distinct absorption spectrum',
      'Oil treatments are common'
    ],
    facts: [
      'Colombian emeralds have distinctive inclusions',
      'Jardin inclusions don\'t necessarily reduce value',
      'Trapiche emeralds show 6-spoke pattern',
      'Ancient Egyptians mined emeralds 4,000 years ago',
      'Cleopatra had her own emerald mines'
    ],
    treatments: [
      'Oil treatment (cedar oil, colorless oil)',
      'Resin treatment for fracture filling',
      'Polymer impregnation',
      'Clarity enhancement very common'
    ],
    care: [
      'Extremely gentle cleaning required',
      'Never use ultrasonic or steam cleaning',
      'Avoid sudden temperature changes',
      'Regular oiling may be needed'
    ]
  },
  'Amethyst': {
    name: 'Amethyst',
    hardness: '7 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.544-1.553',
    specificGravity: '2.65',
    origin: ['Brazil', 'Uruguay', 'Zambia', 'Russia', 'South Korea'],
    commonInclusions: [
      'Color zoning in bands',
      'Twinning planes',
      'Negative crystals',
      'Tiger stripes (parallel bands)',
      'Chevron patterns'
    ],
    identificationTips: [
      'Purple variety of quartz',
      'Color zoning often visible',
      'Fades in sunlight over time',
      'Dichroism: purple to reddish-purple',
      'No cleavage, conchoidal fracture'
    ],
    facts: [
      'Name means "not drunken" in Greek',
      'Deep Siberian color is most valued',
      'Can be heat treated to create citrine',
      'February birthstone',
      'Forms in geodes and volcanic rocks'
    ],
    treatments: [
      'Heat treatment to lighten color',
      'Irradiation to deepen color',
      'Usually untreated',
      'Synthetic amethyst available'
    ],
    care: [
      'Avoid prolonged sunlight exposure',
      'Clean with warm soapy water',
      'Ultrasonic cleaning generally safe',
      'Store away from heat sources'
    ]
  },
  'Spinel': {
    name: 'Spinel',
    hardness: '8 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.718',
    specificGravity: '3.60',
    origin: ['Myanmar', 'Sri Lanka', 'Tanzania', 'Vietnam', 'Afghanistan'],
    commonInclusions: [
      'Octahedral crystals',
      'Fingerprint inclusions',
      'Silk inclusions',
      'Color zoning',
      'Negative crystals'
    ],
    identificationTips: [
      'Singly refractive (isotropic)',
      'No pleochroism',
      'Perfect octahedral cleavage',
      'High hardness (8)',
      'Distinctive fluorescence patterns'
    ],
    facts: [
      'Often mistaken for ruby historically',
      'Black Prince\'s Ruby is actually red spinel',
      'Jedi spinel from Myanmar shows color change',
      'Naturally occurring in many colors',
      'No treatments typically needed'
    ],
    treatments: [
      'Usually untreated',
      'Rarely heat treated',
      'Synthetic spinel common',
      'Natural stones preferred'
    ],
    care: [
      'Durable and easy to care for',
      'Clean with warm soapy water',
      'Ultrasonic cleaning safe',
      'Resistant to chemicals'
    ]
  }
};

// Complete gemstone data for all remaining types
const additionalGemstoneData: Record<string, GemstoneInfo> = {
  'Aquamarine': {
    name: 'Aquamarine',
    hardness: '7.5-8 (Mohs Scale)',
    crystalSystem: 'Hexagonal',
    refractiveIndex: '1.577-1.583',
    specificGravity: '2.68-2.74',
    origin: ['Brazil', 'Madagascar', 'Nigeria', 'Pakistan', 'Russia'],
    commonInclusions: ['Rain inclusions', 'Tube inclusions', 'Negative crystals', 'Two-phase inclusions', 'Mica platelets'],
    identificationTips: [
      'Blue variety of beryl',
      'Dichroism: blue to colorless',
      'Eye-clean clarity very common',
      'Hexagonal crystal habit',
      'No fluorescence under UV light'
    ],
    facts: [
      'March birthstone',
      'Name means "water of the sea"',
      'Santa Maria aquamarine is most prized',
      'Can grow to enormous sizes',
      'Member of the beryl family with emerald'
    ],
    treatments: ['Heat treatment common to enhance blue', 'Usually untreated in fine qualities'],
    care: ['Warm soapy water safe', 'Avoid extreme heat', 'Generally very durable', 'Steam cleaning acceptable']
  },
  'Tanzanite': {
    name: 'Tanzanite',
    hardness: '6.5-7 (Mohs Scale)',
    crystalSystem: 'Orthorhombic',
    refractiveIndex: '1.691-1.700',
    specificGravity: '3.35',
    origin: ['Tanzania (only source - Merelani Hills)'],
    commonInclusions: ['Color zoning', 'Twinning lamellae', 'Fractures', 'Fluid inclusions'],
    identificationTips: [
      'Strong trichroism (blue, violet, burgundy)',
      'Perfect cleavage in one direction',
      'Only found in Tanzania',
      'Always heat treated commercially',
      'Distinctive pleochroism'
    ],
    facts: [
      'Discovered in 1967 by Manuel de Souza',
      '1000x rarer than diamond',
      'Will be mined out within 20-30 years',
      'Named by Tiffany & Co.',
      'Zoisite variety colored by vanadium'
    ],
    treatments: ['Heat treatment universal', 'Enhances blue-violet color from brown'],
    care: ['Gentle cleaning only', 'Never use ultrasonic', 'Protect from impacts', 'Avoid sudden temperature changes']
  },
  'Zircon': {
    name: 'Zircon',
    hardness: '7.5 (Mohs Scale)',
    crystalSystem: 'Tetragonal',
    refractiveIndex: '1.925-1.984',
    specificGravity: '4.6-4.7',
    origin: ['Cambodia', 'Myanmar', 'Sri Lanka', 'Australia', 'Madagascar'],
    commonInclusions: ['Zoning patterns', 'Metamict structure', 'Fluid inclusions', 'Crystal inclusions'],
    identificationTips: [
      'High refractive index and dispersion',
      'Strong double refraction',
      'High specific gravity',
      'Adamantine luster',
      'Brittle with uneven fracture'
    ],
    facts: [
      'Oldest mineral on Earth (4.4 billion years)',
      'Blue zircon is heat-treated colorless zircon',
      'Natural colors include colorless, yellow, red-brown',
      'Often confused with diamond historically',
      'Contains trace uranium (usually harmless)'
    ],
    treatments: ['Heat treatment for blue color', 'Some irradiation for golden colors'],
    care: ['Gentle cleaning recommended', 'Protect from impacts', 'Store separately', 'Professional cleaning preferred']
  },
  'Tourmaline': {
    name: 'Tourmaline',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.616-1.650',
    specificGravity: '3.06',
    origin: ['Brazil', 'Afghanistan', 'Madagascar', 'Nigeria', 'USA'],
    commonInclusions: ['Liquid inclusions', 'Growth tubes', 'Color zoning', 'Fractures'],
    identificationTips: [
      'Strong pleochroism',
      'Pyroelectric and piezoelectric properties',
      'Triangular cross-section',
      'No cleavage',
      'Often shows color zoning'
    ],
    facts: [
      'Available in more colors than any other gem',
      'Watermelon tourmaline shows pink and green zones',
      'Can be electrically charged when heated',
      'October birthstone',
      'Complex borosilicate mineral'
    ],
    treatments: ['Usually untreated', 'Occasional heat treatment', 'Irradiation for some colors'],
    care: ['Warm soapy water safe', 'Avoid extreme heat', 'Generally durable', 'Ultrasonic usually safe']
  },
  'Rubellite Tourmaline': {
    name: 'Rubellite Tourmaline',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.616-1.650',
    specificGravity: '3.06',
    origin: ['Brazil', 'Madagascar', 'Nigeria', 'Afghanistan', 'USA'],
    commonInclusions: ['Liquid inclusions', 'Growth tubes', 'Internal fractures'],
    identificationTips: [
      'Pink to red tourmaline variety',
      'Color remains consistent under all lighting',
      'Strong pleochroism',
      'Triangular crystal habit',
      'No fluorescence'
    ],
    facts: [
      'Name comes from Latin "rubeus" meaning red',
      'Must maintain color in incandescent light',
      'Most valuable pink tourmaline variety',
      'Often included but still highly valued',
      'Can show cat\'s eye effect rarely'
    ],
    treatments: ['Usually untreated', 'Heat treatment rare'],
    care: ['Standard tourmaline care', 'Avoid harsh impacts', 'Clean with mild soap']
  },
  'Watermelon Tourmaline': {
    name: 'Watermelon Tourmaline',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.616-1.650',
    specificGravity: '3.06',
    origin: ['Brazil', 'Afghanistan', 'Madagascar', 'Nigeria'],
    commonInclusions: ['Color zone boundaries', 'Growth tubes', 'Liquid inclusions'],
    identificationTips: [
      'Pink center with green rim',
      'Sharp color boundaries',
      'Often cut in slices',
      'Triangular crystal cross-section',
      'Bi-colored or tri-colored zoning'
    ],
    facts: [
      'Named for resemblance to watermelon fruit',
      'Forms when chemistry changes during growth',
      'Most prized when colors are vivid',
      'Often contains white zone between colors',
      'Collector favorite for unique appearance'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Standard tourmaline care', 'Protect color zones from damage']
  },
  'Paraiba Tourmaline': {
    name: 'Paraiba Tourmaline',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.616-1.650',
    specificGravity: '3.06',
    origin: ['Brazil (Paraiba)', 'Mozambique', 'Nigeria'],
    commonInclusions: ['Copper-bearing inclusions', 'Growth tubes', 'Fractures'],
    identificationTips: [
      'Neon blue to green electric colors',
      'Copper and manganese coloring',
      'Intense saturation and glow',
      'Usually heavily included',
      'Geographic origin affects value significantly'
    ],
    facts: [
      'Discovered in 1989 by Heitor Barbosa',
      'Most expensive tourmaline variety',
      'Brazilian stones command highest prices',
      'Colored by copper (unique in tourmaline)',
      'Extremely rare and valuable'
    ],
    treatments: ['Usually untreated', 'Heat treatment to improve clarity'],
    care: ['Extra gentle care due to value', 'Professional cleaning recommended']
  },
  'Apatite': {
    name: 'Apatite',
    hardness: '5 (Mohs Scale)',
    crystalSystem: 'Hexagonal',
    refractiveIndex: '1.628-1.649',
    specificGravity: '3.16-3.23',
    origin: ['Madagascar', 'Myanmar', 'Brazil', 'Mexico', 'Russia'],
    commonInclusions: ['Needle inclusions', 'Color zoning', 'Fractures'],
    identificationTips: [
      'Relatively soft (hardness 5)',
      'Hexagonal crystal habit',
      'Strong colors, especially neon blue',
      'Brittle with conchoidal fracture',
      'Often shows cat\'s eye effect'
    ],
    facts: [
      'Named from Greek "apatao" meaning to deceive',
      'Same mineral that makes up teeth and bones',
      'Neon blue varieties most valuable',
      'Often confused with other blue gems',
      'Rarely used in jewelry due to softness'
    ],
    treatments: ['Usually untreated', 'Heat treatment rare'],
    care: ['Very gentle care required', 'Protect from scratches', 'Avoid ultrasonic cleaning']
  },
  'Topaz': {
    name: 'Topaz',
    hardness: '8 (Mohs Scale)',
    crystalSystem: 'Orthorhombic',
    refractiveIndex: '1.609-1.643',
    specificGravity: '3.49-3.57',
    origin: ['Brazil', 'Russia', 'Sri Lanka', 'Nigeria', 'China'],
    commonInclusions: ['Liquid inclusions', 'Two-phase inclusions', 'Growth lines'],
    identificationTips: [
      'Perfect basal cleavage',
      'High hardness (8)',
      'Orthorhombic crystals',
      'Vitreous luster',
      'No fluorescence in most varieties'
    ],
    facts: [
      'November birthstone',
      'Imperial topaz is most valuable variety',
      'Blue topaz is almost always treated',
      'Colorless topaz can be very large',
      'Perfect cleavage makes cutting challenging'
    ],
    treatments: ['Irradiation and heat for blue colors', 'Coating for mystic topaz'],
    care: ['Protect from impacts due to cleavage', 'Avoid sudden temperature changes']
  },
  'Citrine': {
    name: 'Citrine',
    hardness: '7 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.544-1.553',
    specificGravity: '2.65',
    origin: ['Brazil', 'Madagascar', 'Russia', 'Kazakhstan', 'Uruguay'],
    commonInclusions: ['Color zoning', 'Phantom inclusions', 'Liquid inclusions'],
    identificationTips: [
      'Yellow to brown quartz variety',
      'No cleavage, conchoidal fracture',
      'Vitreous luster',
      'Often shows color zoning',
      'Dichroism weak to moderate'
    ],
    facts: [
      'November birthstone with topaz',
      'Most citrine is heat-treated amethyst',
      'Natural citrine is pale yellow',
      'Madeira citrine shows reddish tones',
      'Affordable alternative to yellow sapphire'
    ],
    treatments: ['Heat treatment very common', 'Irradiation occasional'],
    care: ['Durable and easy to care for', 'Avoid prolonged sunlight']
  },
  'Demantoid Garnet': {
    name: 'Demantoid Garnet',
    hardness: '6.5-7 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.888-1.889',
    specificGravity: '3.85',
    origin: ['Russia (Ural Mountains)', 'Namibia', 'Madagascar', 'Iran'],
    commonInclusions: ['Horsetail inclusions (chrysotile asbestos)', 'Crystal inclusions'],
    identificationTips: [
      'Bright green andradite garnet',
      'Highest dispersion of all garnets',
      'Characteristic horsetail inclusions',
      'Strong adamantine luster',
      'Singly refractive'
    ],
    facts: [
      'Most valuable garnet variety',
      'Russian stones most prized',
      'Horsetail inclusions increase value',
      'Name means "diamond-like"',
      'Discovered in 1853 in Russia'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Careful cleaning around inclusions', 'Generally durable']
  },
  'Tsavorite Garnet': {
    name: 'Tsavorite Garnet',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.734-1.759',
    specificGravity: '3.61',
    origin: ['Kenya', 'Tanzania', 'Madagascar'],
    commonInclusions: ['Needle inclusions', 'Crystal inclusions', 'Fractures'],
    identificationTips: [
      'Bright green grossular garnet',
      'High refractive index',
      'No pleochroism (singly refractive)',
      'Excellent clarity often available',
      'Intense green color'
    ],
    facts: [
      'Discovered in 1967 by Campbell Bridges',
      'Named after Tsavo National Park',
      'Marketed by Tiffany & Co.',
      'Emerald alternative without treatments',
      'Colored by vanadium and chromium'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Durable and easy to maintain', 'Excellent for daily wear']
  },
  'Spessartite Garnet': {
    name: 'Spessartite Garnet',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.790-1.820',
    specificGravity: '4.12-4.20',
    origin: ['Namibia', 'Nigeria', 'Madagascar', 'Brazil', 'Myanmar'],
    commonInclusions: ['Lily pad inclusions', 'Crystal inclusions', 'Fractures'],
    identificationTips: [
      'Orange to red-orange color',
      'High refractive index',
      'Characteristic lily pad inclusions',
      'High specific gravity',
      'Brilliant adamantine luster'
    ],
    facts: [
      'Mandarin garnet variety most prized',
      'Namibian stones show finest color',
      'Colored by manganese',
      'Name from Spessart Mountains, Germany',
      'Can show color change rarely'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Very durable', 'Easy to maintain', 'Excellent for jewelry']
  },
  'Rhodolite Garnet': {
    name: 'Rhodolite Garnet',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.760',
    specificGravity: '3.84',
    origin: ['Tanzania', 'Kenya', 'Madagascar', 'Brazil', 'India'],
    commonInclusions: ['Needle inclusions', 'Silk inclusions', 'Crystal inclusions'],
    identificationTips: [
      'Purplish-red to rose-red color',
      'Intermediate almandine-pyrope composition',
      'Excellent clarity common',
      'No pleochroism',
      'Brilliant vitreous luster'
    ],
    facts: [
      'Name from Greek "rhodon" meaning rose',
      'Mix of almandine and pyrope garnet',
      'Discovered in North Carolina, USA',
      'Excellent jewelry stone',
      'No treatments needed'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Very durable', 'Perfect for daily wear jewelry']
  },
  'Purple Garnet': {
    name: 'Purple Garnet',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.760-1.820',
    specificGravity: '3.7-4.2',
    origin: ['Madagascar', 'Mozambique', 'Tanzania'],
    commonInclusions: ['Growth zoning', 'Crystal inclusions', 'Needle inclusions'],
    identificationTips: [
      'Purple to grape color',
      'Often shows color change',
      'High refractive index',
      'Excellent clarity available',
      'Brilliant luster'
    ],
    facts: [
      'Relatively recent discovery',
      'Can show blue to purple color change',
      'Spinel-almandine composition',
      'Highly sought by collectors',
      'Limited supply increases value'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Durable and low maintenance', 'Suitable for all jewelry types']
  },
  'Color Changing Garnet': {
    name: 'Color Changing Garnet',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Cubic',
    refractiveIndex: '1.760-1.820',
    specificGravity: '3.7-4.2',
    origin: ['Madagascar', 'Tanzania', 'Kenya', 'Norway'],
    commonInclusions: ['Growth lines', 'Crystal inclusions', 'Zoning'],
    identificationTips: [
      'Dramatic color change in different lighting',
      'Blue-green in daylight to purple-red in incandescent',
      'Pyrope-spessartite composition',
      'Strong color change most valuable',
      'Often eye-clean'
    ],
    facts: [
      'Color change rivals alexandrite',
      'Discovered in Madagascar in 1990s',
      'Vanadium causes color change',
      'Much more affordable than alexandrite',
      'Becoming increasingly popular'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Very durable', 'Show both color phases when displaying']
  },
  'Ametrine': {
    name: 'Ametrine',
    hardness: '7 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.544-1.553',
    specificGravity: '2.65',
    origin: ['Bolivia (Anahi Mine - primary source)', 'Brazil'],
    commonInclusions: ['Color zone boundaries', 'Phantom zones', 'Liquid inclusions'],
    identificationTips: [
      'Combination of amethyst and citrine',
      'Sharp color boundaries',
      'Quartz family properties',
      'Often cut to show both colors',
      'No cleavage'
    ],
    facts: [
      'Named combining amethyst and citrine',
      'Anahi Mine in Bolivia is main source',
      'Legend links to Spanish conquistador',
      'Natural color zoning during formation',
      'Can be created synthetically'
    ],
    treatments: ['Usually natural color zoning', 'Some heat-treated amethyst'],
    care: ['Durable quartz family care', 'Protect color zones from damage']
  },
  'Alexandrite': {
    name: 'Alexandrite',
    hardness: '8.5 (Mohs Scale)',
    crystalSystem: 'Orthorhombic',
    refractiveIndex: '1.746-1.763',
    specificGravity: '3.73',
    origin: ['Russia (original)', 'Brazil', 'Sri Lanka', 'Madagascar', 'Tanzania'],
    commonInclusions: ['Needle inclusions', 'Liquid inclusions', 'Crystal inclusions'],
    identificationTips: [
      'Strong color change green to red',
      'Chrysoberyl variety',
      'High hardness (8.5)',
      'Strong pleochroism',
      'Excellent durability'
    ],
    facts: [
      'Discovered in Russia on Czar Alexander II\'s birthday',
      'Emerald by day, ruby by night',
      'Most valuable color-change gemstone',
      'Russian stones show strongest change',
      'June birthstone alternative to pearl'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Very durable', 'Excellent for all jewelry', 'Professional cleaning recommended']
  },
  'Grandidierite': {
    name: 'Grandidierite',
    hardness: '7.5 (Mohs Scale)',
    crystalSystem: 'Orthorhombic',
    refractiveIndex: '1.590-1.623',
    specificGravity: '2.85',
    origin: ['Madagascar (primary)', 'Sri Lanka'],
    commonInclusions: ['Crystal inclusions', 'Fractures', 'Color zoning'],
    identificationTips: [
      'Rare blue-green to blue color',
      'Strong pleochroism',
      'High transparency rare',
      'Orthorhombic crystal system',
      'Distinctive blue-green hue'
    ],
    facts: [
      'Named after Alfred Grandidier',
      'One of rarest gemstones',
      'First discovered in 1902',
      'Transparent quality extremely rare',
      'Recent finds in Madagascar increased availability'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Gentle care due to rarity', 'Professional handling recommended']
  },
  'Chrysoberyl': {
    name: 'Chrysoberyl',
    hardness: '8.5 (Mohs Scale)',
    crystalSystem: 'Orthorhombic',
    refractiveIndex: '1.746-1.763',
    specificGravity: '3.73',
    origin: ['Brazil', 'Sri Lanka', 'Madagascar', 'Myanmar', 'Russia'],
    commonInclusions: ['Silk inclusions (for cat\'s eye)', 'Crystal inclusions', 'Growth lines'],
    identificationTips: [
      'High hardness (8.5)',
      'Yellow-green to brown colors',
      'Chatoyancy in cat\'s eye variety',
      'High refractive index',
      'Orthorhombic crystals'
    ],
    facts: [
      'Third hardest natural gemstone after diamond and corundum',
      'Cat\'s eye variety shows sharp eye',
      'Alexandrite is color-change variety',
      'Yellow variety called golden chrysoberyl',
      'Excellent durability for jewelry'
    ],
    treatments: ['Usually untreated', 'Cat\'s eye never treated'],
    care: ['Very durable', 'Excellent for daily wear', 'Cat\'s eye needs careful orientation']
  },
  'Chrome Tourmaline': {
    name: 'Chrome Tourmaline',
    hardness: '7-7.5 (Mohs Scale)',
    crystalSystem: 'Trigonal',
    refractiveIndex: '1.616-1.650',
    specificGravity: '3.06',
    origin: ['Tanzania', 'Kenya', 'Madagascar'],
    commonInclusions: ['Growth tubes', 'Liquid inclusions', 'Crystal inclusions'],
    identificationTips: [
      'Vivid green colored by chromium',
      'Strong pleochroism',
      'Higher refractive index than emerald',
      'Triangular crystal cross-section',
      'Excellent clarity possible'
    ],
    facts: [
      'Colored by chromium like emerald',
      'Discovered in East Africa',
      'More durable than emerald',
      'Intense green without treatments',
      'Collector favorite for color intensity'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Standard tourmaline care', 'Very durable for jewelry use']
  },
  'Sphene': {
    name: 'Sphene (Titanite)',
    hardness: '5-5.5 (Mohs Scale)',
    crystalSystem: 'Monoclinic',
    refractiveIndex: '1.885-2.050',
    specificGravity: '3.48-3.60',
    origin: ['Madagascar', 'Mexico', 'Brazil', 'Pakistan', 'Russia'],
    commonInclusions: ['Needle inclusions', 'Liquid inclusions', 'Crystal inclusions'],
    identificationTips: [
      'Extremely high dispersion (fire)',
      'Strong pleochroism',
      'Relatively soft (5-5.5)',
      'High refractive index',
      'Distinctive wedge-shaped crystals'
    ],
    facts: [
      'Shows more fire than diamond',
      'Name from Greek "sphen" meaning wedge',
      'Also called titanite',
      'Yellow-green most common color',
      'Collector stone due to softness'
    ],
    treatments: ['Usually completely untreated'],
    care: ['Very gentle care needed', 'Protect from scratches', 'Not suitable for rings']
  },
  'Morganite': {
    name: 'Morganite',
    hardness: '7.5-8 (Mohs Scale)',
    crystalSystem: 'Hexagonal',
    refractiveIndex: '1.577-1.583',
    specificGravity: '2.71-2.90',
    origin: ['Brazil', 'Madagascar', 'Afghanistan', 'Mozambique', 'USA'],
    commonInclusions: ['Liquid inclusions', 'Growth tubes', 'Fractures'],
    identificationTips: [
      'Pink to peach beryl variety',
      'Dichroism: pale pink to deeper pink',
      'Hexagonal crystal habit',
      'Often eye-clean',
      'Vitreous luster'
    ],
    facts: [
      'Named after J.P. Morgan',
      'Colored by manganese',
      'Heat treatment common to improve color',
      'Popular for engagement rings',
      'Member of beryl family with emerald and aquamarine'
    ],
    treatments: ['Heat treatment to remove yellow tints', 'Irradiation rare'],
    care: ['Durable beryl family care', 'Avoid extreme heat', 'Generally low maintenance']
  },
  'Fire Opal': {
    name: 'Fire Opal',
    hardness: '5.5-6.5 (Mohs Scale)',
    crystalSystem: 'Amorphous',
    refractiveIndex: '1.37-1.52',
    specificGravity: '1.98-2.50',
    origin: ['Mexico (primary)', 'Brazil', 'Guatemala', 'USA'],
    commonInclusions: ['Crazing (internal cracks)', 'Matrix rock', 'Color zoning'],
    identificationTips: [
      'Transparent to translucent',
      'Orange to red body color',
      'May or may not show play of color',
      'Lower hardness than other gems',
      'Distinctive orange appearance'
    ],
    facts: [
      'Mexico is primary source',
      'Does not always show color play',
      'Body color more important than play of color',
      'Relatively soft and fragile',
      'Can be faceted unlike most opals'
    ],
    treatments: ['Stabilization with polymers', 'Sugar-acid treatment rare'],
    care: ['Extremely gentle care', 'Avoid temperature changes', 'Store in humid conditions', 'Professional cleaning only']
  }
};

// Merge the databases
Object.assign(gemstoneDatabase, additionalGemstoneData);

// Helper functions for color grid rendering
const hueToHslValue = (hexColor: string): number => {
  // Extract hue from hex color
  const rgb = hexToRgb(hexColor);
  if (!rgb) return 0;
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return hsl.h;
};

const saturationToPercent = (value: number): number => {
  // Convert saturation multiplier to percentage
  return Math.min(100, Math.max(0, value * 60));
};

const toneToLightness = (value: number): number => {
  // Convert tone multiplier to lightness percentage
  return Math.min(90, Math.max(10, 50 + ((value - 1) * 40)));
};

const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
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
  const [activeTab, setActiveTab] = useState('basic');
  
  // Advanced color picker states
  const [primaryColor, setPrimaryColor] = useState<ColorValue>({
    hex: '#0047AB',
    rgb: { r: 0, g: 71, b: 171 },
    hsl: { h: 215, s: 100, l: 34 }
  });
  const [secondaryColor, setSecondaryColor] = useState<ColorValue>({
    hex: '#87CEEB',
    rgb: { r: 135, g: 206, b: 235 },
    hsl: { h: 197, s: 71, l: 73 }
  });
  const [blendMode, setBlendMode] = useState('linear');
  const [blendRatio, setBlendRatio] = useState(50);
  const [cutType, setCutType] = useState('round');

  // Cut type options with quality multipliers
  const cutTypes = [
    { id: 'round', label: 'Round Brilliant', multiplier: 1.0 },
    { id: 'princess', label: 'Princess', multiplier: 0.95 },
    { id: 'emerald', label: 'Emerald', multiplier: 0.92 },
    { id: 'asscher', label: 'Asscher', multiplier: 0.90 },
    { id: 'oval', label: 'Oval', multiplier: 0.88 },
    { id: 'cushion', label: 'Cushion', multiplier: 0.85 },
    { id: 'pear', label: 'Pear', multiplier: 0.82 },
    { id: 'marquise', label: 'Marquise', multiplier: 0.80 },
    { id: 'heart', label: 'Heart', multiplier: 0.78 },
    { id: 'radiant', label: 'Radiant', multiplier: 0.85 },
    { id: 'trillion', label: 'Trillion', multiplier: 0.75 },
    { id: 'baguette', label: 'Baguette', multiplier: 0.70 },
    { id: 'cabochon', label: 'Cabochon', multiplier: 0.60 },
    { id: 'rose', label: 'Rose Cut', multiplier: 0.55 },
    { id: 'briolette', label: 'Briolette', multiplier: 0.65 },
    { id: 'fancy', label: 'Fancy Shape', multiplier: 0.80 }
  ];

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
    // Validate inputs before calculation
    const validation = validateGemstoneInput({
      caratWeight,
      name: gemstoneType
    });
    
    if (!validation.valid) {
      console.warn('Invalid gemstone calculation input:', validation.errors);
      return;
    }
    // Market prices per carat (USD) - 2025 market ranges
    const basePrices: Record<string, number> = {
      'Diamond': 8900,            // $1300-$16500 average
      'Ruby': 7650,               // $300-$15000 average
      'Sapphire': 4100,           // $200-$8000 average
      'Emerald': 5125,            // $250-$10000 average
      'Alexandrite': 8500,        // $2000-$15000 average
      'Spinel': 1600,             // $200-$3000 average
      'Paraiba Tourmaline': 11000, // $2000-$20000 average
      'Tanzanite': 850,           // $200-$1500 average
      'Aquamarine': 550,          // $100-$1000 average
      'Morganite': 350,           // $100-$600 average
      'Garnet': 765,              // $30-$1500 average
      'Tsavorite': 1700,          // $400-$3000 average
      'Demantoid': 3750,          // $500-$7000 average
      'Imperial Topaz': 1100,     // $200-$2000 average
      'Zircon': 225,              // $50-$400 average
      'Peridot': 225,             // $50-$400 average
      'Tourmaline': 775,          // $50-$1500 average
      'Opal': 2550,               // $100-$5000 average
      'Jadeite Jade': 5100,       // $200-$10000 average
      'Chrysoberyl': 1100,        // $200-$2000 average
      'Moonstone': 160,           // $20-$300 average
      'Amethyst': 27.5,           // $5-$50 average
      'Citrine': 27.5,            // $5-$50 average
      'Sunstone': 110,            // $20-$200 average
      'Iolite': 110,              // $20-$200 average
      'Kunzite': 165,             // $30-$300 average
      'Lapis Lazuli': 55,         // $10-$100 average
      'Rhodochrosite': 165,       // $30-$300 average
      'Sphene': 550,              // $100-$1000 average
      'Andalusite': 275,          // $50-$500 average
      'Mahenge Spinel': 2750,     // $500-$5000 average
      // Legacy mappings for compatibility
      'Garnet Almandine': 765,
      'Garnet Color Change': 765,
      'Garnet Demantoid': 3750,
      'Garnet Hessonite': 765,
      'Garnet Malaya': 765,
      'Garnet Pyrope': 765,
      'Garnet Rhodolite': 765,
      'Garnet Spessartite': 765,
      'Garnet Tsavorite': 1700,
      'Ruby Burma': 7650,
      'Sapphire Blue': 4100,
      'Sapphire Blue Burma': 4100,
      'Sapphire Padparadscha': 4100,
      'Sapphire Pink': 4100,
      'Sapphire Purple': 4100,
      'Sapphire White': 4100,
      'Sapphire Yellow': 4100,
      'Spinel Blue': 1600,
      'Spinel Fancy Colors': 1600,
      'Spinel Pink': 1600,
      'Spinel Red': 1600,
      'Tanzanite Fancy Colors': 850,
      'Topaz': 1100,
      'Topaz Pink': 1100,
      'Topaz Yellow': 1100,
      'Tourmaline Bi-color': 775,
      'Tourmaline Blue': 775,
      'Tourmaline Blue-Green': 775,
      'Tourmaline Chrome': 775,
      'Tourmaline Copper Bearing': 11000,
      'Tourmaline Green': 775,
      'Tourmaline Paraiba': 11000,
      'Tourmaline Pink': 775,
      'Tourmaline Red': 775,
      'Tourmaline Watermelon': 775,
      'Zircon Blue': 225,
      'Zircon Yellow to Orange': 225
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
    const cutMult = cutTypes.find(cut => cut.id === cutType)?.multiplier || 1.0;
    const caratMult = Math.pow(parseFloat(caratWeight), 1.5); // Carat weight has exponential effect on price
    
    const calculatedValue = basePrice * colorMult * clarityMult * cutMult * caratMult;
    
    // Add market variation based on quality and rarity
    const marketVariation = activeTab === 'advanced' ? 0.15 : 0.10; // More variation for advanced color analysis
    const minValue = calculatedValue * (1 - marketVariation);
    const maxValue = calculatedValue * (1 + marketVariation);
    
    const calculationResult: CalculationResult = {
      minValue,
      maxValue,
      gemstoneType,
      caratWeight: parseFloat(caratWeight),
      colorGrade: isColoredGemstone ? 'N/A' : colorGrade,
      clarity,
      cutType,
      tone: isColoredGemstone ? tone : undefined,
      saturation: isColoredGemstone ? saturation : undefined,
      hue: isColoredGemstone ? hue : undefined,
      primaryColor: activeTab === 'advanced' ? primaryColor.hex : undefined,
      secondaryColor: activeTab === 'advanced' ? secondaryColor.hex : undefined,
      blendMode: activeTab === 'advanced' ? blendMode : undefined,
      blendRatio: activeTab === 'advanced' ? blendRatio : undefined
    };
    
    setResult(calculationResult);
    
    if (onCalculate) {
      onCalculate(calculationResult);
    }
  };

  // Get gemstone information for the selected type
  const currentGemstoneInfo = gemstoneDatabase[gemstoneType];

  const handleAdvancedColorChange = (primary: ColorValue, secondary: ColorValue, mode: string, ratio: number) => {
    setPrimaryColor(primary);
    setSecondaryColor(secondary);
    setBlendMode(mode);
    setBlendRatio(ratio);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-secondary p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-foreground font-heading font-semibold">Gemstone Value Calculator</h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Star className="h-3 w-3" />
            <span>Market rates updated daily</span>
          </div>
        </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="basic" className="flex items-center gap-2">
            <Gem className="h-4 w-4" />
            Basic Analysis
          </TabsTrigger>
          <TabsTrigger value="advanced" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Advanced Color
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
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

              {/* Visual Gemstone Color Grid - Tone/Saturation Matrix */}
              <div className="space-y-3">
                <Label className="text-foreground/80 text-sm mb-2">Select Color Grade</Label>
                
                {/* Tone Selection Grid */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Tone (Light to Dark)</p>
                  <div className="grid grid-cols-7 gap-1">
                    {toneOptions.map((option, idx) => (
                      <button
                        key={option.id}
                        className={`relative w-full aspect-square rounded-md border-2 transition-all ${
                          tone === option.id ? 'border-primary ring-2 ring-primary/50' : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setTone(option.id)}
                        title={option.label}
                      >
                        <div 
                          className="absolute inset-0 rounded-md bg-gradient-to-br from-white/20 to-black/20"
                          style={{ 
                            backgroundColor: selectedHue ? 
                              `hsl(${hueToHslValue(selectedHue.exampleColor)}, 70%, ${20 + (idx * 10)}%)` : 
                              option.exampleColor 
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3/4 h-3/4 rounded-full bg-gradient-to-br from-white/40 via-transparent to-black/40" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Saturation Selection Grid */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Saturation (Gray to Vivid)</p>
                  <div className="grid grid-cols-6 gap-1">
                    {saturationOptions.map((option, idx) => (
                      <button
                        key={option.id}
                        className={`relative w-full aspect-square rounded-md border-2 transition-all ${
                          saturation === option.id ? 'border-primary ring-2 ring-primary/50' : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSaturation(option.id)}
                        title={option.label}
                      >
                        <div 
                          className="absolute inset-0 rounded-md bg-gradient-to-br from-white/20 to-black/20"
                          style={{ 
                            backgroundColor: selectedHue ? 
                              `hsl(${hueToHslValue(selectedHue.exampleColor)}, ${20 + (idx * 16)}%, 50%)` : 
                              option.exampleColor 
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3/4 h-3/4 rounded-full bg-gradient-to-br from-white/40 via-transparent to-black/40" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Combined Preview */}
                {selectedTone && selectedSaturation && (
                  <div className="mt-3 p-3 bg-muted rounded-md">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12">
                        <div 
                          className="absolute inset-0 rounded-md bg-gradient-to-br from-white/20 to-black/20"
                          style={{ 
                            backgroundColor: selectedHue ? 
                              `hsl(${hueToHslValue(selectedHue.exampleColor)}, ${saturationToPercent(selectedSaturation.value)}%, ${toneToLightness(selectedTone.value)}%)` : 
                              '#808080' 
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3/4 h-3/4 rounded-full bg-gradient-to-br from-white/40 via-transparent to-black/40" />
                        </div>
                      </div>
                      <div className="text-sm">
                        <p className="font-medium">{selectedTone.label} {selectedSaturation.label}</p>
                        <p className="text-xs text-muted-foreground">{selectedHue?.label || 'Select hue'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Original Dropdowns Hidden but Functional */}
              <div className="hidden">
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

              <div className="hidden">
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
          <Label htmlFor="cut-type" className="text-foreground/80 text-sm mb-2">Cut Type</Label>
          <Select value={cutType} onValueChange={setCutType}>
            <SelectTrigger className="w-full bg-muted border-secondary">
              <SelectValue placeholder="Select cut type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Popular Cuts</SelectLabel>
                <SelectItem value="round">Round Brilliant</SelectItem>
                <SelectItem value="princess">Princess</SelectItem>
                <SelectItem value="emerald">Emerald</SelectItem>
                <SelectItem value="cushion">Cushion</SelectItem>
                <SelectItem value="oval">Oval</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Fancy Cuts</SelectLabel>
                <SelectItem value="asscher">Asscher</SelectItem>
                <SelectItem value="pear">Pear</SelectItem>
                <SelectItem value="marquise">Marquise</SelectItem>
                <SelectItem value="heart">Heart</SelectItem>
                <SelectItem value="radiant">Radiant</SelectItem>
                <SelectItem value="trillion">Trillion</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Traditional Cuts</SelectLabel>
                <SelectItem value="baguette">Baguette</SelectItem>
                <SelectItem value="cabochon">Cabochon</SelectItem>
                <SelectItem value="rose">Rose Cut</SelectItem>
                <SelectItem value="briolette">Briolette</SelectItem>
                <SelectItem value="fancy">Fancy Shape</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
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
              <p>{result.gemstoneType}, {result.caratWeight} carat, {cutTypes.find(cut => cut.id === result.cutType)?.label} cut</p>
              {!isColoredGemstone ? (
                <p>Color: {result.colorGrade} • Clarity: {result.clarity}</p>
              ) : (
                <p>
                  Color: {selectedSaturation?.label} {selectedTone?.label} {selectedHue?.label} • Clarity: {result.clarity}
                </p>
              )}
              {activeTab === 'advanced' && result.primaryColor && (
                <p>Primary: {result.primaryColor} • Secondary: {result.secondaryColor} • Blend: {result.blendMode} ({result.blendRatio}%)</p>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Based on current market rates for similar stones
            </p>
          </div>
        )}
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="gemstone-type-advanced" className="text-foreground/80 text-sm mb-2">Gemstone Type</Label>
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
                    <SelectLabel>Precious Colored Stones</SelectLabel>
                    <SelectItem value="Tanzanite">Tanzanite</SelectItem>
                    <SelectItem value="Spinel">Spinel</SelectItem>
                    <SelectItem value="Alexandrite">Alexandrite</SelectItem>
                    <SelectItem value="Paraiba Tourmaline">Paraiba Tourmaline</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="carat-weight-advanced" className="text-foreground/80 text-sm mb-2">Carat Weight</Label>
                <Input
                  id="carat-weight-advanced"
                  type="number"
                  value={caratWeight}
                  onChange={(e) => setCaratWeight(e.target.value)}
                  step="0.01"
                  min="0.01"
                  max="50"
                  className="w-full bg-muted border-secondary"
                />
              </div>

              <div>
                <Label htmlFor="cut-type-advanced" className="text-foreground/80 text-sm mb-2">Cut Type</Label>
                <Select value={cutType} onValueChange={setCutType}>
                  <SelectTrigger className="w-full bg-muted border-secondary">
                    <SelectValue placeholder="Select cut type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Popular Cuts</SelectLabel>
                      <SelectItem value="round">Round Brilliant</SelectItem>
                      <SelectItem value="princess">Princess</SelectItem>
                      <SelectItem value="emerald">Emerald</SelectItem>
                      <SelectItem value="cushion">Cushion</SelectItem>
                      <SelectItem value="oval">Oval</SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel>Traditional Cuts</SelectLabel>
                      <SelectItem value="cabochon">Cabochon</SelectItem>
                      <SelectItem value="rose">Rose Cut</SelectItem>
                      <SelectItem value="fancy">Fancy Shape</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="clarity-advanced" className="text-foreground/80 text-sm mb-2">Clarity Grade</Label>
                <Select value={clarity} onValueChange={setClarity}>
                  <SelectTrigger className="w-full bg-muted border-secondary">
                    <SelectValue placeholder="Select clarity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FL">FL - Flawless</SelectItem>
                    <SelectItem value="IF">IF - Internally Flawless</SelectItem>
                    <SelectItem value="VVS1">VVS1 - Very Very Slightly Included 1</SelectItem>
                    <SelectItem value="VVS2">VVS2 - Very Very Slightly Included 2</SelectItem>
                    <SelectItem value="VS1">VS1 - Very Slightly Included 1</SelectItem>
                    <SelectItem value="VS2">VS2 - Very Slightly Included 2</SelectItem>
                    <SelectItem value="SI1">SI1 - Slightly Included 1</SelectItem>
                    <SelectItem value="SI2">SI2 - Slightly Included 2</SelectItem>
                    <SelectItem value="I1">I1 - Included 1</SelectItem>
                    <SelectItem value="I2">I2 - Included 2</SelectItem>
                    <SelectItem value="I3">I3 - Included 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <AdvancedColorPicker
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              blendMode={blendMode}
              blendRatio={blendRatio}
              gemstoneType={gemstoneType}
              onColorChange={handleAdvancedColorChange}
            />

            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
              onClick={handleCalculate}
            >
              Calculate Advanced Value
            </Button>

            {result && (
              <div className="mt-4 p-4 bg-muted rounded-lg border border-primary/30">
                <p className="text-sm text-foreground/80">Estimated Value Range:</p>
                <p className="text-xl font-semibold text-foreground mt-1">
                  ${formatPrice(result.minValue)} - ${formatPrice(result.maxValue)} USD
                </p>
                <p className="text-sm text-foreground/80 mt-3">Advanced Color Analysis:</p>
                <div className="text-sm text-muted-foreground space-y-1 mt-1">
                  <p>{result.gemstoneType}, {result.caratWeight} carat, {cutTypes.find(cut => cut.id === result.cutType)?.label} cut</p>
                  <p>Clarity: {result.clarity}</p>
                  {result.primaryColor && (
                    <>
                      <p>Primary Color: {result.primaryColor}</p>
                      <p>Secondary Color: {result.secondaryColor}</p>
                      <p>Blend Mode: {result.blendMode} ({result.blendRatio}% mix)</p>
                    </>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Based on advanced color analysis and current market rates
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
      </Card>

      {/* Gemstone Information Area */}
      {currentGemstoneInfo && (
        <Card className="bg-secondary p-6 rounded-lg">
          <div className="flex items-center gap-3 mb-6">
            <Gem className="h-6 w-6 text-primary" />
            <h3 className="text-foreground font-heading font-semibold text-xl">
              {currentGemstoneInfo.name} Information & Facts
            </h3>
          </div>

          <Tabs defaultValue="properties" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-muted">
              <TabsTrigger value="properties" className="text-xs">Properties</TabsTrigger>
              <TabsTrigger value="inclusions" className="text-xs">Inclusions</TabsTrigger>
              <TabsTrigger value="identification" className="text-xs">ID Tips</TabsTrigger>
              <TabsTrigger value="facts" className="text-xs">Facts</TabsTrigger>
              <TabsTrigger value="care" className="text-xs">Care</TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Physical Properties</span>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground pl-6">
                    <p><strong>Hardness:</strong> {currentGemstoneInfo.hardness}</p>
                    <p><strong>Crystal System:</strong> {currentGemstoneInfo.crystalSystem}</p>
                    <p><strong>Refractive Index:</strong> {currentGemstoneInfo.refractiveIndex}</p>
                    <p><strong>Specific Gravity:</strong> {currentGemstoneInfo.specificGravity}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Origin Locations</span>
                  </div>
                  <div className="pl-6">
                    <div className="flex flex-wrap gap-2">
                      {currentGemstoneInfo.origin.map((location, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs font-medium"
                        >
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Common Treatments</span>
                </div>
                <div className="pl-6">
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {currentGemstoneInfo.treatments.map((treatment, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{treatment}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="inclusions" className="mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Microscope className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Common Inclusions</span>
                </div>
                <div className="pl-6">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {currentGemstoneInfo.commonInclusions.map((inclusion, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground">
                  <strong>Note:</strong> Inclusions are internal characteristics that formed during the gemstone's 
                  creation. They can help identify natural stones and determine origin. Some inclusions, 
                  like silk in sapphires, can actually enhance value by creating special optical effects.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="identification" className="mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Identification Tips</span>
                </div>
                <div className="pl-6">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {currentGemstoneInfo.identificationTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground">
                  <strong>Professional Tip:</strong> Always use multiple identification methods when 
                  examining gemstones. Optical properties, hardness, specific gravity, and inclusion 
                  patterns should all be considered together for accurate identification.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="facts" className="mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Interesting Facts</span>
                </div>
                <div className="pl-6">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {currentGemstoneInfo.facts.map((fact, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="care" className="mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Care Instructions</span>
                </div>
                <div className="pl-6">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {currentGemstoneInfo.care.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground">
                  <strong>Important:</strong> Proper care extends the life and beauty of your gemstones. 
                  When in doubt, consult with a professional jeweler before cleaning or storing valuable pieces.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      )}
    </div>
  );
}

export default GemValueCalculator;
