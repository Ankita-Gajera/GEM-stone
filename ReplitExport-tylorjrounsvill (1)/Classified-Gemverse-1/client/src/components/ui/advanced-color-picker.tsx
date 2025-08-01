/**
 * Advanced Color Picker Component with RGB, HSL, and blending capabilities
 */

import React, { useState, useCallback, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  validateHexColor, 
  validateRGBValues, 
  validateHSLValues,
  safeBlendColors,
  sanitizeColorInput,
  safeHexToRgb,
  safeRgbToHex,
  colorPickerRateLimiter
} from '@/utils/colorValidation';

interface ColorValue {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
}

interface AdvancedColorPickerProps {
  primaryColor: ColorValue;
  secondaryColor: ColorValue;
  blendMode: string;
  blendRatio: number;
  gemstoneType: string;
  onColorChange: (primary: ColorValue, secondary: ColorValue, blendMode: string, blendRatio: number) => void;
}

const blendModes = [
  { id: 'linear', label: 'Linear Blend', description: 'Smooth transition between colors' },
  { id: 'overlay', label: 'Overlay', description: 'Color overlay effect' },
  { id: 'multiply', label: 'Multiply', description: 'Darkening blend' },
  { id: 'screen', label: 'Screen', description: 'Brightening blend' },
  { id: 'gradient', label: 'Gradient', description: 'Gradient transition' }
];

// Typical color ranges for different gemstones
const gemstoneColorRanges: Record<string, { primary: string[], secondary: string[], description: string }> = {
  'Diamond': {
    primary: ['#F8F8FF', '#FFFAFA', '#F0F8FF', '#E6E6FA'],
    secondary: ['#FFFFE0', '#FFF8DC', '#F5F5DC', '#FAEBD7'],
    description: 'Colorless to faint yellow tints'
  },
  'Sapphire': {
    primary: ['#0047AB', '#4169E1', '#6495ED', '#87CEEB'],
    secondary: ['#191970', '#000080', '#0000CD', '#0000FF'],
    description: 'Deep blue to cornflower blue range'
  },
  'Ruby': {
    primary: ['#E0115F', '#DC143C', '#B22222', '#8B0000'],
    secondary: ['#FF1493', '#FF69B4', '#C71585', '#DA70D6'],
    description: 'Pigeon blood red to pinkish red'
  },
  'Emerald': {
    primary: ['#009B77', '#50C878', '#00A86B', '#228B22'],
    secondary: ['#006A4E', '#004225', '#355E3B', '#2E8B57'],
    description: 'Vivid green to bluish green'
  },
  'Amethyst': {
    primary: ['#9966CC', '#9370DB', '#8A2BE2', '#9400D3'],
    secondary: ['#663399', '#4B0082', '#6A0DAD', '#7B68EE'],
    description: 'Light lavender to deep purple'
  },
  'Tanzanite': {
    primary: ['#4B0082', '#6A5ACD', '#483D8B', '#9370DB'],
    secondary: ['#8A2BE2', '#9932CC', '#BA55D3', '#DA70D6'],
    description: 'Blue-violet to purple-blue'
  },
  'Aquamarine': {
    primary: ['#7FFFD4', '#AFEEEE', '#87CEEB', '#B0E0E6'],
    secondary: ['#5F9EA0', '#4682B4', '#6495ED', '#87CEFA'],
    description: 'Pale blue to deep blue-green'
  }
};

// Utility functions moved to colorValidation.ts for better security
function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360;
  s /= 100;
  l /= 100;
  
  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

function createColorValue(hex: string): ColorValue {
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return { hex, rgb, hsl };
}

export default function AdvancedColorPicker({
  primaryColor,
  secondaryColor,
  blendMode,
  blendRatio,
  gemstoneType,
  onColorChange
}: AdvancedColorPickerProps) {
  const [activeTab, setActiveTab] = useState('picker');
  const [tempPrimary, setTempPrimary] = useState(primaryColor);
  const [tempSecondary, setTempSecondary] = useState(secondaryColor);

  const currentRange = gemstoneColorRanges[gemstoneType];
  const blendedColor = safeBlendColors(tempPrimary, tempSecondary, blendMode, blendRatio) || tempPrimary;

  const updatePrimaryColor = useCallback((updates: Partial<ColorValue>) => {
    if (!colorPickerRateLimiter.canUpdate()) return;
    
    const newColor = { ...tempPrimary, ...updates };
    
    try {
      if (updates.rgb) {
        if (!validateRGBValues(updates.rgb.r, updates.rgb.g, updates.rgb.b)) return;
        const hex = safeRgbToHex(updates.rgb.r, updates.rgb.g, updates.rgb.b);
        if (!hex) return;
        newColor.hex = hex;
        newColor.hsl = rgbToHsl(updates.rgb.r, updates.rgb.g, updates.rgb.b);
      } else if (updates.hsl) {
        if (!validateHSLValues(updates.hsl.h, updates.hsl.s, updates.hsl.l)) return;
        const rgb = hslToRgb(updates.hsl.h, updates.hsl.s, updates.hsl.l);
        if (!validateRGBValues(rgb.r, rgb.g, rgb.b)) return;
        newColor.rgb = rgb;
        const hex = safeRgbToHex(rgb.r, rgb.g, rgb.b);
        if (!hex) return;
        newColor.hex = hex;
      } else if (updates.hex) {
        const sanitizedHex = sanitizeColorInput(updates.hex);
        if (!validateHexColor(sanitizedHex)) return;
        const rgb = safeHexToRgb(sanitizedHex);
        if (!rgb) return;
        newColor.hex = sanitizedHex;
        newColor.rgb = rgb;
        newColor.hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      }
      
      setTempPrimary(newColor);
      onColorChange(newColor, tempSecondary, blendMode, blendRatio);
    } catch (error) {
      // Safely log error without exposing sensitive information
      if (import.meta.env.MODE === 'development') {
        console.error('Error updating primary color:', error);
      }
    }
  }, [tempPrimary, tempSecondary, blendMode, blendRatio, onColorChange]);

  const updateSecondaryColor = useCallback((updates: Partial<ColorValue>) => {
    if (!colorPickerRateLimiter.canUpdate()) return;
    
    const newColor = { ...tempSecondary, ...updates };
    
    try {
      if (updates.rgb) {
        if (!validateRGBValues(updates.rgb.r, updates.rgb.g, updates.rgb.b)) return;
        const hex = safeRgbToHex(updates.rgb.r, updates.rgb.g, updates.rgb.b);
        if (!hex) return;
        newColor.hex = hex;
        newColor.hsl = rgbToHsl(updates.rgb.r, updates.rgb.g, updates.rgb.b);
      } else if (updates.hsl) {
        if (!validateHSLValues(updates.hsl.h, updates.hsl.s, updates.hsl.l)) return;
        const rgb = hslToRgb(updates.hsl.h, updates.hsl.s, updates.hsl.l);
        if (!validateRGBValues(rgb.r, rgb.g, rgb.b)) return;
        newColor.rgb = rgb;
        const hex = safeRgbToHex(rgb.r, rgb.g, rgb.b);
        if (!hex) return;
        newColor.hex = hex;
      } else if (updates.hex) {
        const sanitizedHex = sanitizeColorInput(updates.hex);
        if (!validateHexColor(sanitizedHex)) return;
        const rgb = safeHexToRgb(sanitizedHex);
        if (!rgb) return;
        newColor.hex = sanitizedHex;
        newColor.rgb = rgb;
        newColor.hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      }
      
      setTempSecondary(newColor);
      onColorChange(tempPrimary, newColor, blendMode, blendRatio);
    } catch (error) {
      // Safely log error without exposing sensitive information
      if (import.meta.env.MODE === 'development') {
        console.error('Error updating secondary color:', error);
      }
    }
  }, [tempPrimary, tempSecondary, blendMode, blendRatio, onColorChange]);

  return (
    <Card className="p-4 space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Advanced Color Analysis</h3>
          {currentRange && (
            <Badge variant="outline" className="text-xs">
              {currentRange.description}
            </Badge>
          )}
        </div>

        {/* Compact Color Preview */}
        <div className="flex gap-2 items-center">
          <div className="flex-1 space-y-1">
            <Label className="text-xs">Primary</Label>
            <div 
              className="h-10 rounded-md border-2 border-muted"
              style={{ backgroundColor: tempPrimary.hex }}
            />
          </div>
          <div className="flex-1 space-y-1">
            <Label className="text-xs">Blended</Label>
            <div 
              className="h-10 rounded-md border-2 border-primary"
              style={{ backgroundColor: blendedColor.hex }}
            />
          </div>
          <div className="flex-1 space-y-1">
            <Label className="text-xs">Secondary</Label>
            <div 
              className="h-10 rounded-md border-2 border-muted"
              style={{ backgroundColor: tempSecondary.hex }}
            />
          </div>
        </div>

        {/* Compact Gemstone Typical Colors */}
        {currentRange && (
          <div className="space-y-2">
            <Label className="text-xs">Typical {gemstoneType} Colors</Label>
            <div className="grid grid-cols-8 gap-1">
              {currentRange.primary.map((color, idx) => (
                <button
                  key={idx}
                  className="h-6 w-full rounded border-2 border-muted hover:border-primary transition-colors"
                  style={{ backgroundColor: color }}
                  onClick={() => updatePrimaryColor({ hex: color })}
                  title={`Select color ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="picker">Color Picker</TabsTrigger>
            <TabsTrigger value="blend">Blending</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="picker" className="space-y-3 mt-3">
            <div className="space-y-4">
              {/* Compact Primary Color Controls */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Primary Color</Label>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Hex</Label>
                    <Input
                      value={tempPrimary.hex}
                      onChange={(e) => updatePrimaryColor({ hex: e.target.value })}
                      className="font-mono h-8 text-xs"
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-1">
                    <div>
                      <Label className="text-xs">R</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempPrimary.rgb.r}
                        onChange={(e) => updatePrimaryColor({ 
                          rgb: { ...tempPrimary.rgb, r: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">G</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempPrimary.rgb.g}
                        onChange={(e) => updatePrimaryColor({ 
                          rgb: { ...tempPrimary.rgb, g: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">B</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempPrimary.rgb.b}
                        onChange={(e) => updatePrimaryColor({ 
                          rgb: { ...tempPrimary.rgb, b: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <Label className="text-xs">H: {Math.round(tempPrimary.hsl.h)}° | S: {Math.round(tempPrimary.hsl.s)}% | L: {Math.round(tempPrimary.hsl.l)}%</Label>
                    <div className="space-y-1">
                      <Slider
                        value={[tempPrimary.hsl.h]}
                        onValueChange={([h]) => updatePrimaryColor({ 
                          hsl: { ...tempPrimary.hsl, h }
                        })}
                        max={360}
                        step={1}
                        className="h-4"
                      />
                      <Slider
                        value={[tempPrimary.hsl.s]}
                        onValueChange={([s]) => updatePrimaryColor({ 
                          hsl: { ...tempPrimary.hsl, s }
                        })}
                        max={100}
                        step={1}
                        className="h-4"
                      />
                      <Slider
                        value={[tempPrimary.hsl.l]}
                        onValueChange={([l]) => updatePrimaryColor({ 
                          hsl: { ...tempPrimary.hsl, l }
                        })}
                        max={100}
                        step={1}
                        className="h-4"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Secondary Color Controls */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Secondary Color</Label>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Hex</Label>
                    <Input
                      value={tempSecondary.hex}
                      onChange={(e) => updateSecondaryColor({ hex: e.target.value })}
                      className="font-mono h-8 text-xs"
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-1">
                    <div>
                      <Label className="text-xs">R</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempSecondary.rgb.r}
                        onChange={(e) => updateSecondaryColor({ 
                          rgb: { ...tempSecondary.rgb, r: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">G</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempSecondary.rgb.g}
                        onChange={(e) => updateSecondaryColor({ 
                          rgb: { ...tempSecondary.rgb, g: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">B</Label>
                      <Input
                        type="number"
                        min="0"
                        max="255"
                        value={tempSecondary.rgb.b}
                        onChange={(e) => updateSecondaryColor({ 
                          rgb: { ...tempSecondary.rgb, b: parseInt(e.target.value) || 0 }
                        })}
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <Label className="text-xs">H: {Math.round(tempSecondary.hsl.h)}° | S: {Math.round(tempSecondary.hsl.s)}% | L: {Math.round(tempSecondary.hsl.l)}%</Label>
                    <div className="space-y-1">
                      <Slider
                        value={[tempSecondary.hsl.h]}
                        onValueChange={([h]) => updateSecondaryColor({ 
                          hsl: { ...tempSecondary.hsl, h }
                        })}
                        max={360}
                        step={1}
                        className="h-4"
                      />
                      <Slider
                        value={[tempSecondary.hsl.s]}
                        onValueChange={([s]) => updateSecondaryColor({ 
                          hsl: { ...tempSecondary.hsl, s }
                        })}
                        max={100}
                        step={1}
                        className="h-4"
                      />
                      <Slider
                        value={[tempSecondary.hsl.l]}
                        onValueChange={([l]) => updateSecondaryColor({ 
                          hsl: { ...tempSecondary.hsl, l }
                        })}
                        max={100}
                        step={1}
                        className="h-4"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="blend" className="space-y-3 mt-3">
            <div className="space-y-3">
              <div>
                <Label className="text-sm">Blend Mode</Label>
                <Select value={blendMode} onValueChange={(value) => onColorChange(tempPrimary, tempSecondary, value, blendRatio)}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {blendModes.map(mode => (
                      <SelectItem key={mode.id} value={mode.id}>
                        <span className="text-xs">{mode.label} - {mode.description}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm">Blend Ratio: {blendRatio}%</Label>
                <Slider
                  value={[blendRatio]}
                  onValueChange={([ratio]) => onColorChange(tempPrimary, tempSecondary, blendMode, ratio)}
                  max={100}
                  step={1}
                  className="h-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Primary</span>
                  <span>50/50</span>
                  <span>Secondary</span>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-3 mt-3">
            <div className="space-y-3">
              <div className="p-3 bg-muted/50 rounded-md">
                <h4 className="text-sm font-medium mb-2">Color Analysis</h4>
                <div className="text-xs space-y-1">
                  <p><strong>Final:</strong> {blendedColor.hex}</p>
                  <p><strong>RGB:</strong> {blendedColor.rgb.r}, {blendedColor.rgb.g}, {blendedColor.rgb.b}</p>
                  <p><strong>HSL:</strong> {Math.round(blendedColor.hsl.h)}°, {Math.round(blendedColor.hsl.s)}%, {Math.round(blendedColor.hsl.l)}%</p>
                </div>
              </div>
              
              {currentRange && (
                <div className="p-3 bg-muted/50 rounded-md">
                  <h4 className="text-sm font-medium mb-2">{gemstoneType} Color Info</h4>
                  <p className="text-sm">{currentRange.description}</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}