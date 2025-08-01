import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { jewelryDesignSchema } from "@shared/schema";
import { z } from "zod";
import { 
  Gem, 
  ArrowLeft,
  Sparkles,
  RotateCcw,
  Download,
  Share2,
  Save,
  Eye,
  Settings,
  Palette,
  Box,
  CircleIcon as Circle,
  Square,
  Triangle,
  Maximize,
  Move3D,
  Zap,
  Heart,
  Crown,
  Star,
  Hexagon
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

type JewelryDesignForm = z.infer<typeof jewelryDesignSchema>;

interface DesignControls {
  category: string;
  style: string;
  metal: string;
  gemstoneId?: number;
  ringSize?: number;
  prong_count?: number;
  band_width?: number;
  setting_height?: number;
  texture?: string;
  engraving?: string;
  gem_position?: "center" | "side" | "accent";
}

export default function JewelryDesigner() {
  const [designControls, setDesignControls] = useState<DesignControls>({
    category: "ring",
    style: "modern",
    metal: "gold",
    ringSize: 7,
    prong_count: 6,
    band_width: 2,
    setting_height: 5,
    texture: "smooth",
    gem_position: "center"
  });
  
  const [activeTab, setActiveTab] = useState("design");
  const [is3DView, setIs3DView] = useState(true);
  const [viewAngle, setViewAngle] = useState(45);
  const [zoomLevel, setZoomLevel] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Fetch user's gemstones
  const { data: userGemstones } = useQuery({
    queryKey: ["/api/gemstones"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    enabled: !!user,
  });

  const form = useForm<JewelryDesignForm>({
    resolver: zodResolver(jewelryDesignSchema),
    defaultValues: {
      name: "",
      category: "ring",
      style: "modern",
      metal: "gold",
      description: "",
      isPublic: false,
    },
  });

  const saveDesign = useMutation({
    mutationFn: async (data: JewelryDesignForm) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, designId: Math.floor(Math.random() * 1000) };
    },
    onSuccess: () => {
      toast({
        title: "Design Saved!",
        description: "Your jewelry design has been saved to your portfolio",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/designs"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save design",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmitDesign = (data: JewelryDesignForm) => {
    saveDesign.mutate(data);
  };

  // Mock 3D viewport rendering
  const render3DPreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gradient background
    const gradient = ctx.createRadialGradient(200, 200, 0, 200, 200, 300);
    gradient.addColorStop(0, '#374151');
    gradient.addColorStop(1, '#111827');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw jewelry based on category
    ctx.save();
    ctx.translate(200, 200);
    ctx.rotate((viewAngle * Math.PI) / 180);
    ctx.scale(zoomLevel, zoomLevel);

    if (designControls.category === "ring") {
      drawRing(ctx);
    } else if (designControls.category === "necklace") {
      drawNecklace(ctx);
    } else if (designControls.category === "earrings") {
      drawEarrings(ctx);
    }

    ctx.restore();
  };

  const drawRing = (ctx: CanvasRenderingContext2D) => {
    // Ring band
    const metalColor = {
      gold: '#FFD700',
      silver: '#C0C0C0',
      platinum: '#E5E4E2',
      white_gold: '#F8F8FF',
      rose_gold: '#E8B4B8'
    }[designControls.metal as keyof typeof metalColor] || '#FFD700';

    // Band
    ctx.strokeStyle = metalColor;
    ctx.lineWidth = designControls.band_width * 4;
    ctx.beginPath();
    ctx.arc(0, 0, 60, 0, 2 * Math.PI);
    ctx.stroke();

    // Setting (if gemstone selected)
    if (designControls.gemstoneId) {
      const settingHeight = designControls.setting_height * 2;
      
      // Prongs
      for (let i = 0; i < (designControls.prong_count || 6); i++) {
        const angle = (i * 2 * Math.PI) / (designControls.prong_count || 6);
        const x = Math.cos(angle) * 25;
        const y = Math.sin(angle) * 25;
        
        ctx.strokeStyle = metalColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x * 0.7, y * 0.7 - settingHeight);
        ctx.stroke();
      }

      // Gemstone
      ctx.fillStyle = '#4ADE80'; // Emerald green
      ctx.beginPath();
      ctx.arc(0, -settingHeight, 15, 0, 2 * Math.PI);
      ctx.fill();
      
      // Gem sparkle effect
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(-5, -settingHeight - 5, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  };

  const drawNecklace = (ctx: CanvasRenderingContext2D) => {
    const metalColor = {
      gold: '#FFD700',
      silver: '#C0C0C0',
      platinum: '#E5E4E2',
      white_gold: '#F8F8FF',
      rose_gold: '#E8B4B8'
    }[designControls.metal as keyof typeof metalColor] || '#FFD700';

    // Chain
    ctx.strokeStyle = metalColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 80, -Math.PI * 0.7, -Math.PI * 0.3);
    ctx.stroke();

    // Pendant
    if (designControls.gemstoneId) {
      // Pendant setting
      ctx.fillStyle = metalColor;
      ctx.beginPath();
      ctx.ellipse(0, 40, 20, 25, 0, 0, 2 * Math.PI);
      ctx.fill();

      // Gemstone
      ctx.fillStyle = '#3B82F6'; // Blue sapphire
      ctx.beginPath();
      ctx.ellipse(0, 40, 12, 15, 0, 0, 2 * Math.PI);
      ctx.fill();
    }
  };

  const drawEarrings = (ctx: CanvasRenderingContext2D) => {
    const metalColor = {
      gold: '#FFD700',
      silver: '#C0C0C0',
      platinum: '#E5E4E2',
      white_gold: '#F8F8FF',
      rose_gold: '#E8B4B8'
    }[designControls.metal as keyof typeof metalColor] || '#FFD700';

    // Draw pair of earrings
    for (let side of [-1, 1]) {
      const x = side * 40;
      
      // Earring hook
      ctx.strokeStyle = metalColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, -30, 8, Math.PI, 0);
      ctx.stroke();

      // Earring body
      if (designControls.gemstoneId) {
        ctx.fillStyle = metalColor;
        ctx.beginPath();
        ctx.ellipse(x, 10, 15, 20, 0, 0, 2 * Math.PI);
        ctx.fill();

        // Gemstone
        ctx.fillStyle = '#DC2626'; // Ruby red
        ctx.beginPath();
        ctx.ellipse(x, 10, 8, 12, 0, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  };

  // Render 3D preview when controls change
  React.useEffect(() => {
    render3DPreview();
  }, [designControls, viewAngle, zoomLevel]);

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 text-yellow-400"
        >
          <Sparkles className="w-8 h-8" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
  }

  const availableGemstones = Array.isArray(userGemstones) ? userGemstones.filter((gem: any) => gem.aiCertified) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-purple-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-yellow-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-blue-400" size="md" delay={2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-4xl font-bold mb-4">
            3D Jewelry Designer
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Design custom jewelry around your authenticated gemstones with our advanced 3D tool
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 3D Viewport */}
          <div className="lg:col-span-2">
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-white flex items-center">
                    <Box className="w-6 h-6 mr-2 text-purple-400" />
                    3D Viewport
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant={is3DView ? "default" : "outline"}
                      onClick={() => setIs3DView(true)}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Move3D className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={!is3DView ? "default" : "outline"}
                      onClick={() => setIs3DView(false)}
                      className="border-white/20"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-slate-800 rounded-lg overflow-hidden aspect-square">
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={400}
                    className="w-full h-full"
                    style={{ imageRendering: 'auto' }}
                  />
                  
                  {/* Viewport Controls */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-black/50 text-white hover:bg-black/70"
                        onClick={() => setViewAngle(prev => prev - 15)}
                      >
                        ↺
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-black/50 text-white hover:bg-black/70"
                        onClick={() => setViewAngle(prev => prev + 15)}
                      >
                        ↻
                      </Button>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-black/50 text-white hover:bg-black/70"
                        onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))}
                      >
                        -
                      </Button>
                      <span className="bg-black/50 px-2 py-1 rounded text-sm">
                        {Math.round(zoomLevel * 100)}%
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-black/50 text-white hover:bg-black/70"
                        onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.1))}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Design Controls */}
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-white/20">
                <TabsTrigger value="design" className="data-[state=active]:bg-purple-600">
                  Design
                </TabsTrigger>
                <TabsTrigger value="materials" className="data-[state=active]:bg-purple-600">
                  Materials
                </TabsTrigger>
                <TabsTrigger value="save" className="data-[state=active]:bg-purple-600">
                  Save
                </TabsTrigger>
              </TabsList>

              <TabsContent value="design" className="space-y-4">
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Basic Design</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Category</Label>
                      <Select 
                        value={designControls.category} 
                        onValueChange={(value) => setDesignControls(prev => ({...prev, category: value}))}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ring">Ring</SelectItem>
                          <SelectItem value="necklace">Necklace</SelectItem>
                          <SelectItem value="earrings">Earrings</SelectItem>
                          <SelectItem value="bracelet">Bracelet</SelectItem>
                          <SelectItem value="pendant">Pendant</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Style</Label>
                      <Select 
                        value={designControls.style} 
                        onValueChange={(value) => setDesignControls(prev => ({...prev, style: value}))}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="modern">Modern</SelectItem>
                          <SelectItem value="vintage">Vintage</SelectItem>
                          <SelectItem value="classic">Classic</SelectItem>
                          <SelectItem value="contemporary">Contemporary</SelectItem>
                          <SelectItem value="art_deco">Art Deco</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Select Gemstone</Label>
                      <Select 
                        value={designControls.gemstoneId?.toString() || ""} 
                        onValueChange={(value) => setDesignControls(prev => ({...prev, gemstoneId: value ? parseInt(value) : undefined}))}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                          <SelectValue placeholder="Choose a gemstone (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">No Gemstone</SelectItem>
                          {availableGemstones.map((gemstone: any) => (
                            <SelectItem key={gemstone.id} value={gemstone.id.toString()}>
                              <div className="flex items-center space-x-2">
                                <Gem className="w-4 h-4 text-emerald-400" />
                                <span>{gemstone.name}</span>
                                <Badge variant="secondary">Grade {gemstone.aiGradeOverall}</Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {designControls.category === "ring" && (
                      <div className="space-y-4">
                        <div>
                          <Label className="text-white">Ring Size</Label>
                          <Slider
                            value={[designControls.ringSize || 7]}
                            onValueChange={([value]) => setDesignControls(prev => ({...prev, ringSize: value}))}
                            max={12}
                            min={4}
                            step={0.5}
                            className="mt-2"
                          />
                          <span className="text-slate-400 text-sm">Size: {designControls.ringSize}</span>
                        </div>

                        <div>
                          <Label className="text-white">Band Width</Label>
                          <Slider
                            value={[designControls.band_width || 2]}
                            onValueChange={([value]) => setDesignControls(prev => ({...prev, band_width: value}))}
                            max={5}
                            min={1}
                            step={0.1}
                            className="mt-2"
                          />
                          <span className="text-slate-400 text-sm">{designControls.band_width}mm</span>
                        </div>

                        {designControls.gemstoneId && (
                          <>
                            <div>
                              <Label className="text-white">Prong Count</Label>
                              <Slider
                                value={[designControls.prong_count || 6]}
                                onValueChange={([value]) => setDesignControls(prev => ({...prev, prong_count: value}))}
                                max={8}
                                min={4}
                                step={1}
                                className="mt-2"
                              />
                              <span className="text-slate-400 text-sm">{designControls.prong_count} prongs</span>
                            </div>

                            <div>
                              <Label className="text-white">Setting Height</Label>
                              <Slider
                                value={[designControls.setting_height || 5]}
                                onValueChange={([value]) => setDesignControls(prev => ({...prev, setting_height: value}))}
                                max={10}
                                min={2}
                                step={0.5}
                                className="mt-2"
                              />
                              <span className="text-slate-400 text-sm">{designControls.setting_height}mm</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="materials" className="space-y-4">
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Materials & Finish</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Metal Type</Label>
                      <Select 
                        value={designControls.metal} 
                        onValueChange={(value) => setDesignControls(prev => ({...prev, metal: value}))}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gold">Gold (14K)</SelectItem>
                          <SelectItem value="white_gold">White Gold (14K)</SelectItem>
                          <SelectItem value="rose_gold">Rose Gold (14K)</SelectItem>
                          <SelectItem value="silver">Sterling Silver</SelectItem>
                          <SelectItem value="platinum">Platinum</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Surface Texture</Label>
                      <Select 
                        value={designControls.texture || "smooth"} 
                        onValueChange={(value) => setDesignControls(prev => ({...prev, texture: value}))}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="smooth">Smooth</SelectItem>
                          <SelectItem value="brushed">Brushed</SelectItem>
                          <SelectItem value="hammered">Hammered</SelectItem>
                          <SelectItem value="matte">Matte</SelectItem>
                          <SelectItem value="diamond_cut">Diamond Cut</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white">Engraving (Optional)</Label>
                      <Input
                        value={designControls.engraving || ""}
                        onChange={(e) => setDesignControls(prev => ({...prev, engraving: e.target.value}))}
                        placeholder="Enter custom text..."
                        className="bg-white/10 border-white/20 text-white mt-1"
                      />
                    </div>

                    {designControls.gemstoneId && (
                      <div>
                        <Label className="text-white">Gemstone Position</Label>
                        <Select 
                          value={designControls.gem_position || "center"} 
                          onValueChange={(value) => setDesignControls(prev => ({...prev, gem_position: value as any}))}
                        >
                          <SelectTrigger className="bg-white/10 border-white/20 text-white mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="center">Center Setting</SelectItem>
                            <SelectItem value="side">Side Setting</SelectItem>
                            <SelectItem value="accent">Accent Stone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="save" className="space-y-4">
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Save Design</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmitDesign)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Design Name</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white"
                                  placeholder="My Custom Ring"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Description</FormLabel>
                              <FormControl>
                                <Textarea
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white"
                                  placeholder="Describe your design..."
                                  rows={3}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="isPublic"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border border-white/20 p-3">
                              <div className="space-y-0.5">
                                <FormLabel className="text-white">Make Public</FormLabel>
                                <FormDescription className="text-slate-400">
                                  Allow others to view and purchase this design
                                </FormDescription>
                              </div>
                              <FormControl>
                                <Switch
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />

                        <div className="flex space-x-3">
                          <Button
                            type="submit"
                            className="flex-1 bg-purple-600 hover:bg-purple-700"
                            disabled={saveDesign.isPending}
                          >
                            {saveDesign.isPending ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-4 h-4 mr-2"
                              >
                                <Sparkles className="w-4 h-4" />
                              </motion.div>
                            ) : (
                              <Save className="w-4 h-4 mr-2" />
                            )}
                            Save Design
                          </Button>
                          
                          <Button
                            type="button"
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          
                          <Button
                            type="button"
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}