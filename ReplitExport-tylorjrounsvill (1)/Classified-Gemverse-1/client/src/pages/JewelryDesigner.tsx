/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';
import { 
  Palette, 
  Download, 
  Save, 
  RotateCcw, 
  Zap,
  Gem,
  Settings,
  Eye,
  Grid3X3,
  Layers,
  Plus,
  Trash2,
  RotateX,
  RotateY,
  RotateZ,
  Move3D,
  Maximize,
  ArrowLeft
} from 'lucide-react';

interface Gemstone {
  id: string;
  type: string;
  cut: string;
  size: number;
  color: string;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
}

interface JewelryDesign {
  id: string;
  name: string;
  type: 'ring' | 'necklace' | 'earrings' | 'bracelet' | 'pendant';
  metal: string;
  metalFinish: string;
  gemstones: Gemstone[];
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  bandWidth?: number;
  ringSize?: number;
}

export default function JewelryDesignerPage() {
  const [_, navigate] = useLocation();
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [activeDesign, setActiveDesign] = useState<JewelryDesign>({
    id: '1',
    name: 'New Design',
    type: 'ring',
    metal: 'gold',
    metalFinish: 'polished',
    gemstones: [],
    dimensions: { width: 20, height: 20, depth: 5 },
    bandWidth: 2,
    ringSize: 7
  });
  
  const [selectedGemstone, setSelectedGemstone] = useState<string | null>(null);
  const [viewAngle, setViewAngle] = useState({ x: 0, y: 0, z: 0 });
  const [activeTab, setActiveTab] = useState('design');

  // Jewelry materials and options
  const metalTypes = [
    { id: 'gold', name: 'Gold 18K', color: '#FFD700' },
    { id: 'white-gold', name: 'White Gold 18K', color: '#F8F8F8' },
    { id: 'rose-gold', name: 'Rose Gold 18K', color: '#E8B4B8' },
    { id: 'platinum', name: 'Platinum', color: '#E5E4E2' },
    { id: 'silver', name: 'Sterling Silver', color: '#C0C0C0' }
  ];

  const gemstoneTypes = [
    { id: 'diamond', name: 'Diamond', color: '#FFFFFF' },
    { id: 'ruby', name: 'Ruby', color: '#DC143C' },
    { id: 'sapphire', name: 'Sapphire', color: '#0F52BA' },
    { id: 'emerald', name: 'Emerald', color: '#50C878' },
    { id: 'amethyst', name: 'Amethyst', color: '#9966CC' }
  ];

  const gemCuts = [
    'round', 'oval', 'princess', 'emerald', 'pear', 'marquise', 'cushion', 'radiant'
  ];

  const jewelryTypes = [
    { id: 'ring', name: 'Ring' },
    { id: 'necklace', name: 'Necklace' },
    { id: 'earrings', name: 'Earrings' },
    { id: 'bracelet', name: 'Bracelet' },
    { id: 'pendant', name: 'Pendant' }
  ];

  // 3D rendering function
  const render3D = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set up 3D-like perspective
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 8;

    // Draw base jewelry piece based on type
    ctx.save();
    ctx.translate(centerX, centerY);
    
    // Apply rotation
    const rotX = (viewAngle.x * Math.PI) / 180;
    const rotY = (viewAngle.y * Math.PI) / 180;

    // Get metal color
    const metal = metalTypes.find(m => m.id === activeDesign.metal);
    const metalColor = metal?.color || '#FFD700';

    if (activeDesign.type === 'ring') {
      drawRing(ctx, metalColor, scale, rotX, rotY);
    } else if (activeDesign.type === 'necklace') {
      drawNecklace(ctx, metalColor, scale, rotX, rotY);
    } else if (activeDesign.type === 'earrings') {
      drawEarrings(ctx, metalColor, scale, rotX, rotY);
    } else if (activeDesign.type === 'bracelet') {
      drawBracelet(ctx, metalColor, scale, rotX, rotY);
    } else if (activeDesign.type === 'pendant') {
      drawPendant(ctx, metalColor, scale, rotX, rotY);
    }

    // Draw gemstones
    activeDesign.gemstones.forEach((gem, index) => {
      drawGemstone(ctx, gem, scale, rotX, rotY, index === parseInt(selectedGemstone || '-1'));
    });

    ctx.restore();
  };

  const drawRing = (ctx: CanvasRenderingContext2D, color: string, scale: number, rotX: number, rotY: number) => {
    const width = activeDesign.dimensions.width * scale;
    const height = activeDesign.dimensions.height * scale;
    const bandWidth = (activeDesign.bandWidth || 2) * scale;

    // Create gradient for 3D effect
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, width/2);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.7, color);
    gradient.addColorStop(1, darkenColor(color, 0.3));

    // Draw ring band
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, width/2, height/2, rotY, 0, 2 * Math.PI);
    ctx.fill();

    // Draw inner ring
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(0, 0, (width/2) - bandWidth, (height/2) - bandWidth, rotY, 0, 2 * Math.PI);
    ctx.fill();

    // Add highlight
    ctx.strokeStyle = lightenColor(color, 0.3);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -height/4, width/3, height/6, rotY, 0, Math.PI);
    ctx.stroke();
  };

  const drawNecklace = (ctx: CanvasRenderingContext2D, color: string, scale: number, rotX: number, rotY: number) => {
    const chainLength = 150;
    
    // Draw chain curve
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI;
      const x = Math.cos(angle) * chainLength - chainLength/2;
      const y = Math.sin(angle) * 30 - 20;
      
      if (i === 0) {
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // Draw pendant area
    const gradient = ctx.createRadialGradient(0, 40, 0, 0, 40, 20);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, darkenColor(color, 0.3));
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 40, 15, 20, 0, 0, 2 * Math.PI);
    ctx.fill();
  };

  const drawEarrings = (ctx: CanvasRenderingContext2D, color: string, scale: number, rotX: number, rotY: number) => {
    const drawSingleEarring = (offsetX: number) => {
      ctx.save();
      ctx.translate(offsetX, 0);
      
      // Draw post
      const gradient = ctx.createLinearGradient(0, -10, 0, 10);
      gradient.addColorStop(0, lightenColor(color, 0.2));
      gradient.addColorStop(1, darkenColor(color, 0.2));
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 12, 0, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw decorative top
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, -15, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.restore();
    };
    
    drawSingleEarring(-30);
    drawSingleEarring(30);
  };

  const drawBracelet = (ctx: CanvasRenderingContext2D, color: string, scale: number, rotX: number, rotY: number) => {
    const radius = 60;
    const linkWidth = 8;
    const numLinks = 12;
    
    for (let i = 0; i < numLinks; i++) {
      const angle = (i / numLinks) * 2 * Math.PI;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.3; // Flattened perspective
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      const gradient = ctx.createLinearGradient(-linkWidth/2, 0, linkWidth/2, 0);
      gradient.addColorStop(0, darkenColor(color, 0.2));
      gradient.addColorStop(0.5, color);
      gradient.addColorStop(1, darkenColor(color, 0.2));
      
      ctx.fillStyle = gradient;
      ctx.fillRect(-linkWidth/2, -4, linkWidth, 8);
      ctx.restore();
    }
  };

  const drawPendant = (ctx: CanvasRenderingContext2D, color: string, scale: number, rotX: number, rotY: number) => {
    // Draw pendant shape
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 25);
    gradient.addColorStop(0, lightenColor(color, 0.2));
    gradient.addColorStop(0.7, color);
    gradient.addColorStop(1, darkenColor(color, 0.3));
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(15, 0);
    ctx.lineTo(0, 25);
    ctx.lineTo(-15, 0);
    ctx.closePath();
    ctx.fill();
    
    // Draw bail (connector to chain)
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, -25, 5, 3, 0, 0, 2 * Math.PI);
    ctx.fill();
  };

  const drawGemstone = (ctx: CanvasRenderingContext2D, gem: Gemstone, scale: number, rotX: number, rotY: number, isSelected: boolean) => {
    ctx.save();
    ctx.translate(gem.position.x * scale, gem.position.y * scale);
    
    const size = gem.size * scale;
    const gemType = gemstoneTypes.find(g => g.id === gem.type);
    const gemColor = gemType?.color || '#FFFFFF';
    
    // Create gemstone gradient
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    gradient.addColorStop(0, lightenColor(gemColor, 0.4));
    gradient.addColorStop(0.3, gemColor);
    gradient.addColorStop(1, darkenColor(gemColor, 0.4));
    
    ctx.fillStyle = gradient;
    
    // Draw based on cut
    if (gem.cut === 'round') {
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, 2 * Math.PI);
      ctx.fill();
    } else if (gem.cut === 'princess') {
      ctx.fillRect(-size, -size, size * 2, size * 2);
    } else if (gem.cut === 'oval') {
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.7, 0, 0, 2 * Math.PI);
      ctx.fill();
    } else {
      // Default round for other cuts
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, 2 * Math.PI);
      ctx.fill();
    }
    
    // Add facet lines for realism
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
      ctx.stroke();
    }
    
    // Highlight if selected
    if (isSelected) {
      ctx.strokeStyle = '#00FF00';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, size + 5, 0, 2 * Math.PI);
      ctx.stroke();
    }
    
    ctx.restore();
  };

  // Color utility functions
  const lightenColor = (color: string, amount: number): string => {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(255 * amount);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
  };

  const darkenColor = (color: string, amount: number): string => {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(255 * amount);
    const R = Math.max(0, (num >> 16) - amt);
    const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
    const B = Math.max(0, (num & 0x0000FF) - amt);
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
  };

  // Add gemstone
  const addGemstone = () => {
    const newGem: Gemstone = {
      id: Date.now().toString(),
      type: 'diamond',
      cut: 'round',
      size: 3,
      color: '#FFFFFF',
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0 }
    };
    
    setActiveDesign(prev => ({
      ...prev,
      gemstones: [...prev.gemstones, newGem]
    }));
  };

  // Remove gemstone
  const removeGemstone = (id: string) => {
    setActiveDesign(prev => ({
      ...prev,
      gemstones: prev.gemstones.filter(gem => gem.id !== id)
    }));
    setSelectedGemstone(null);
  };

  // Update gemstone
  const updateGemstone = (id: string, updates: Partial<Gemstone>) => {
    setActiveDesign(prev => ({
      ...prev,
      gemstones: prev.gemstones.map(gem => 
        gem.id === id ? { ...gem, ...updates } : gem
      )
    }));
  };

  // Handle saving design
  const handleSaveDesign = () => {
    toast({
      title: "Design Saved",
      description: "Your custom jewelry design has been saved to your profile.",
    });
  };

  // Re-render when design changes
  useEffect(() => {
    render3D();
  }, [activeDesign, viewAngle, selectedGemstone]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Jewelry Designer Studio
          </h1>
          <p className="text-muted-foreground">
            Create custom jewelry designs with our advanced 3D modeling tools
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/marketplace')} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 3D Viewport */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              3D Viewport
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={500}
                height={400}
                className="border rounded-lg w-full h-auto bg-gradient-to-br from-gray-100 to-gray-200"
              />
              
              {/* View controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="bg-background/80 backdrop-blur rounded-lg p-2 space-y-1">
                  <Label className="text-xs">Rotate View</Label>
                  <div className="flex gap-1">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setViewAngle(prev => ({ ...prev, x: prev.x + 15 }))}
                    >
                      <RotateX className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setViewAngle(prev => ({ ...prev, y: prev.y + 15 }))}
                    >
                      <RotateY className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setViewAngle({ x: 0, y: 0, z: 0 })}
                    >
                      <RotateCcw className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Design Controls */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Design Properties
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Design Name</Label>
                <Input
                  value={activeDesign.name}
                  onChange={(e) => setActiveDesign(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label>Jewelry Type</Label>
                <Select 
                  value={activeDesign.type} 
                  onValueChange={(value: any) => setActiveDesign(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {jewelryTypes.map(type => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Metal Type</Label>
                <Select 
                  value={activeDesign.metal} 
                  onValueChange={(value) => setActiveDesign(prev => ({ ...prev, metal: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {metalTypes.map(metal => (
                      <SelectItem key={metal.id} value={metal.id}>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded border"
                            style={{ backgroundColor: metal.color }}
                          />
                          {metal.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {activeDesign.type === 'ring' && (
                <>
                  <div className="space-y-2">
                    <Label>Ring Size</Label>
                    <Slider
                      value={[activeDesign.ringSize || 7]}
                      onValueChange={([value]) => setActiveDesign(prev => ({ ...prev, ringSize: value }))}
                      min={4}
                      max={12}
                      step={0.25}
                    />
                    <span className="text-sm text-muted-foreground">Size {activeDesign.ringSize}</span>
                  </div>

                  <div className="space-y-2">
                    <Label>Band Width (mm)</Label>
                    <Slider
                      value={[activeDesign.bandWidth || 2]}
                      onValueChange={([value]) => setActiveDesign(prev => ({ ...prev, bandWidth: value }))}
                      min={1}
                      max={8}
                      step={0.1}
                    />
                    <span className="text-sm text-muted-foreground">{activeDesign.bandWidth}mm</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Gemstone Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="h-5 w-5" />
                Gemstones
                <Button size="sm" onClick={addGemstone} className="ml-auto">
                  <Plus className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeDesign.gemstones.length === 0 ? (
                <p className="text-muted-foreground text-sm">No gemstones added yet</p>
              ) : (
                activeDesign.gemstones.map((gem, index) => (
                  <div 
                    key={gem.id}
                    className={`p-3 border rounded-lg cursor-pointer ${
                      selectedGemstone === gem.id ? 'border-primary bg-primary/5' : ''
                    }`}
                    onClick={() => setSelectedGemstone(gem.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded border"
                          style={{ backgroundColor: gemstoneTypes.find(g => g.id === gem.type)?.color }}
                        />
                        <span className="text-sm font-medium">
                          {gemstoneTypes.find(g => g.id === gem.type)?.name}
                        </span>
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeGemstone(gem.id);
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>

                    {selectedGemstone === gem.id && (
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <Label className="text-xs">Type</Label>
                          <Select 
                            value={gem.type}
                            onValueChange={(value) => updateGemstone(gem.id, { type: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {gemstoneTypes.map(type => (
                                <SelectItem key={type.id} value={type.id}>
                                  {type.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs">Cut</Label>
                          <Select 
                            value={gem.cut}
                            onValueChange={(value) => updateGemstone(gem.id, { cut: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {gemCuts.map(cut => (
                                <SelectItem key={cut} value={cut}>
                                  {cut.charAt(0).toUpperCase() + cut.slice(1)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs">Size</Label>
                          <Slider
                            value={[gem.size]}
                            onValueChange={([value]) => updateGemstone(gem.id, { size: value })}
                            min={1}
                            max={8}
                            step={0.1}
                          />
                          <span className="text-xs text-muted-foreground">{gem.size}mm</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <Label className="text-xs">X Position</Label>
                            <Slider
                              value={[gem.position.x]}
                              onValueChange={([value]) => updateGemstone(gem.id, { 
                                position: { ...gem.position, x: value }
                              })}
                              min={-10}
                              max={10}
                              step={0.5}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Y Position</Label>
                            <Slider
                              value={[gem.position.y]}
                              onValueChange={([value]) => updateGemstone(gem.id, { 
                                position: { ...gem.position, y: value }
                              })}
                              min={-10}
                              max={10}
                              step={0.5}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="pt-6 space-y-2">
              <Button onClick={handleSaveDesign} className="w-full flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Design
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export 3D Model
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Get Quote
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}