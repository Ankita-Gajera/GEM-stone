/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LuxuryCard, LuxuryCardHeader, LuxuryCardTitle, LuxuryCardContent } from "@/components/ui/luxury-card";
import { Input } from "@/components/ui/input";
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, Dialog } from "@/components/ui/dialog";
import { FolderPlus, Search, Filter, Plus, UploadCloud, FileDigit, Database, Flag, Grid, List, Download, FileText, FileSpreadsheet, ShieldCheck, Loader2 } from "lucide-react";
import { useWallet } from "@/hooks/use-wallet";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// Define private inventory gem type (extended from marketplace)
interface PrivateGem {
  id: number;
  name: string;
  type: string;
  subType?: string;
  caratWeight: number;
  dimensions?: {
    length: number;
    width: number;
    depth: number;
  };
  certification: string;
  certNumber?: string;
  gradeColor: string;
  clarity: string;
  cut?: string;
  treatment?: string;
  origin?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  purchaseLocation?: string;
  insuranceValue?: number;
  appraisalValue?: number;
  notes?: string;
  images: string[];
  videos?: string[];
  documents?: string[];
  listed: boolean;
  favorite: boolean;
  tags: string[];
  customFields?: Record<string, string>;
  lastUpdated: string;
}

// Sample data for private inventory
const sampleInventory: PrivateGem[] = [
  {
    id: 101,
    name: "Ceylon Blue Sapphire - Personal Collection",
    type: "Sapphire",
    subType: "Ceylon",
    caratWeight: 2.34,
    dimensions: {
      length: 8.1,
      width: 6.2,
      depth: 4.3
    },
    certification: "GIA",
    certNumber: "GIA2386712945",
    gradeColor: "Royal Blue",
    clarity: "VVS1",
    cut: "Oval",
    treatment: "Heat (minor)",
    origin: "Sri Lanka",
    purchaseDate: "2024-02-15",
    purchasePrice: 4200,
    purchaseLocation: "Gem Dealer Conference, Las Vegas",
    insuranceValue: 5500,
    appraisalValue: 5800,
    notes: "Exceptional color saturation, minimal inclusions, family heirloom potential",
    images: ["/gems/sapphire.jpg", "/gems/sapphire-cert.jpg", "/gems/sapphire-side.jpg"],
    videos: ["/gems/sapphire-rotation.mp4"],
    documents: ["/docs/sapphire-cert.pdf", "/docs/sapphire-appraisal.pdf"],
    listed: false,
    favorite: true,
    tags: ["blue", "ceylon", "investment", "heirloom"],
    customFields: {
      "Fluorescence": "None",
      "Specific Gravity": "3.99",
      "Refractive Index": "1.762",
    },
    lastUpdated: "2024-05-10T15:30:00Z"
  },
  {
    id: 102,
    name: "Mozambique Ruby - Unheated",
    type: "Ruby",
    subType: "Mozambique",
    caratWeight: 1.78,
    dimensions: {
      length: 7.2,
      width: 5.8,
      depth: 3.9
    },
    certification: "GRS",
    certNumber: "GRS2020-028743",
    gradeColor: "Pigeon Blood Red",
    clarity: "VS2",
    cut: "Cushion",
    treatment: "None",
    origin: "Mozambique",
    purchaseDate: "2023-11-20",
    purchasePrice: 6700,
    purchaseLocation: "Private Dealer",
    insuranceValue: 8500,
    appraisalValue: 8300,
    notes: "Unheated, rare color for Mozambique origin, strong fluorescence under UV",
    images: ["/gems/ruby.jpg", "/gems/ruby-cert.jpg", "/gems/ruby-uv.jpg"],
    videos: ["/gems/ruby-rotation.mp4"],
    documents: ["/docs/ruby-cert.pdf"],
    listed: false,
    favorite: true,
    tags: ["red", "unheated", "premium", "investment"],
    customFields: {
      "Fluorescence": "Strong red",
      "Chromium Content": "High",
    },
    lastUpdated: "2024-04-22T09:15:00Z"
  },
  {
    id: 103,
    name: "Colombian Emerald - Minor Oil",
    type: "Emerald",
    subType: "Colombian",
    caratWeight: 3.12,
    dimensions: {
      length: 9.8,
      width: 7.2,
      depth: 5.1
    },
    certification: "AGL",
    certNumber: "CS 1234567",
    gradeColor: "Vivid Green",
    clarity: "SI1",
    cut: "Octagon",
    treatment: "Minor Oil",
    origin: "Colombia, Muzo",
    purchaseDate: "2024-01-05",
    purchasePrice: 9300,
    purchaseLocation: "Gem Show, Tucson",
    insuranceValue: 12000,
    appraisalValue: 11500,
    notes: "Classic Colombian green with bluish undertones, only minor clarity enhancement",
    images: ["/gems/emerald.jpg", "/gems/emerald-cert.jpg", "/gems/emerald-inclusion.jpg"],
    videos: ["/gems/emerald-rotation.mp4"],
    documents: ["/docs/emerald-cert.pdf", "/docs/emerald-customs.pdf"],
    listed: false,
    favorite: false,
    tags: ["green", "colombian", "minor treatment", "muzo"],
    customFields: {
      "Jardin Pattern": "Garden type with three-phase inclusions",
      "Treatment Level": "Minor",
    },
    lastUpdated: "2024-05-01T14:22:00Z"
  },
  {
    id: 104,
    name: "D Color Diamond - Investment Grade",
    type: "Diamond",
    subType: "Natural",
    caratWeight: 2.01,
    dimensions: {
      length: 8.2,
      width: 8.2,
      depth: 4.9
    },
    certification: "GIA",
    certNumber: "GIA6325429678",
    gradeColor: "D",
    clarity: "VVS2",
    cut: "Round Brilliant",
    treatment: "None",
    origin: "Botswana",
    purchaseDate: "2023-09-12",
    purchasePrice: 42000,
    purchaseLocation: "Diamond District, NYC",
    insuranceValue: 45000,
    appraisalValue: 44500,
    notes: "Excellent cut, polish, and symmetry. No fluorescence.",
    images: ["/gems/diamond.jpg", "/gems/diamond-cert.jpg", "/gems/diamond-plot.jpg"],
    videos: ["/gems/diamond-rotation.mp4"],
    documents: ["/docs/diamond-cert.pdf", "/docs/diamond-receipt.pdf"],
    listed: false,
    favorite: true,
    tags: ["colorless", "investment", "round", "premium"],
    customFields: {
      "Fluorescence": "None",
      "Cut Grade": "Excellent",
      "Polish": "Excellent",
      "Symmetry": "Excellent",
      "Table %": "57%",
      "Depth %": "61.2%"
    },
    lastUpdated: "2024-03-15T11:45:00Z"
  },
  {
    id: 105,
    name: "Paraiba Tourmaline - Brazilian",
    type: "Tourmaline",
    subType: "Paraiba",
    caratWeight: 0.89,
    dimensions: {
      length: 6.8,
      width: 4.7,
      depth: 3.1
    },
    certification: "GRS",
    certNumber: "GRS2022-048321",
    gradeColor: "Electric Neon Blue",
    clarity: "VS",
    cut: "Oval",
    treatment: "Heat",
    origin: "Brazil, Paraiba",
    purchaseDate: "2023-08-18",
    purchasePrice: 13500,
    purchaseLocation: "Specialized Dealer",
    insuranceValue: 16000,
    appraisalValue: 15800,
    notes: "True Brazilian Paraiba with exceptional neon blue color due to copper content",
    images: ["/gems/paraiba.jpg", "/gems/paraiba-cert.jpg"],
    videos: ["/gems/paraiba-rotation.mp4"],
    documents: ["/docs/paraiba-cert.pdf", "/docs/paraiba-origin.pdf"],
    listed: false,
    favorite: true,
    tags: ["paraiba", "neon", "rare", "brazilian", "copper-bearing"],
    customFields: {
      "Copper Content": "High",
      "Copper Signature": "Strong",
      "Source Mine": "Batalha Mine"
    },
    lastUpdated: "2024-02-28T16:10:00Z"
  }
];

// List of gemstone types for filtering and selection
const gemTypes = [
  { value: "all", label: "All Types" },
  { value: "Diamond", label: "Diamond" },
  { value: "Sapphire", label: "Sapphire" },
  { value: "Ruby", label: "Ruby" },
  { value: "Emerald", label: "Emerald" },
  { value: "Tourmaline", label: "Tourmaline" },
  { value: "Spinel", label: "Spinel" },
  { value: "Alexandrite", label: "Alexandrite" },
  { value: "Garnet", label: "Garnet" },
  { value: "Aquamarine", label: "Aquamarine" },
  { value: "Tanzanite", label: "Tanzanite" },
  { value: "Topaz", label: "Topaz" },
  { value: "Opal", label: "Opal" },
  { value: "Turquoise", label: "Turquoise" },
  { value: "Jade", label: "Jade" },
  { value: "Other", label: "Other" },
];

export default function PrivateInventory() {
  const { toast } = useToast();
  const { address } = useWallet();
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showAddGemDialog, setShowAddGemDialog] = useState(false);
  const [showExportOptionsDialog, setShowExportOptionsDialog] = useState(false);
  const [exportType, setExportType] = useState<"pdf" | "csv" | "insurance" | null>(null);
  const [exportInProgress, setExportInProgress] = useState(false);
  const [inventory, setInventory] = useState<PrivateGem[]>(sampleInventory);
  const [selectedGem, setSelectedGem] = useState<PrivateGem | null>(null);
  const [showGemDetails, setShowGemDetails] = useState(false);
  
  // Apply filters and search
  const filteredInventory = inventory.filter(gem => {
    // Apply search filter
    const matchesSearch = searchQuery === "" || 
      gem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gem.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gem.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Apply type filter
    const matchesType = filterType === "all" || gem.type === filterType;
    
    // Apply favorites filter
    const matchesFavorite = !showFavoritesOnly || gem.favorite;
    
    return matchesSearch && matchesType && matchesFavorite;
  });
  
  // Handle gem selection
  const handleViewGem = (gem: PrivateGem) => {
    setSelectedGem(gem);
    setShowGemDetails(true);
  };
  
  // Handle adding to favorites
  const handleToggleFavorite = (id: number) => {
    const updatedInventory = inventory.map(gem => 
      gem.id === id ? { ...gem, favorite: !gem.favorite } : gem
    );
    setInventory(updatedInventory);
    
    const gem = inventory.find(g => g.id === id);
    if (gem) {
      toast({
        title: gem.favorite ? "Removed from Favorites" : "Added to Favorites",
        description: `${gem.name} has been ${gem.favorite ? "removed from" : "added to"} your favorites.`,
      });
    }
  };
  
  // Handle creating a new gem
  const handleCreateGem = () => {
    toast({
      title: "Coming Soon",
      description: "This feature is currently being implemented.",
    });
    setShowAddGemDialog(false);
  };
  
  // Handle exporting inventory
  const handleExportInventory = (type: "pdf" | "csv" | "insurance") => {
    setExportType(type);
    setShowExportOptionsDialog(true);
  };
  
  // Handle generating the export file
  const handleGenerateExport = () => {
    setExportInProgress(true);
    
    // Simulate export generation process
    setTimeout(() => {
      setExportInProgress(false);
      setShowExportOptionsDialog(false);
      
      let message = "";
      
      switch(exportType) {
        case "pdf":
          message = "Your inventory PDF has been generated and downloaded.";
          break;
        case "csv":
          message = "Your inventory data has been exported to CSV and downloaded.";
          break;
        case "insurance":
          message = "Your insurance report has been generated and downloaded.";
          break;
      }
      
      toast({
        title: "Export Complete",
        description: message,
      });
      
      // Reset export type
      setExportType(null);
    }, 2000);
  };

  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Private Inventory</h1>
          <p className="text-muted-foreground mt-1">
            Manage your personal gemstone collection with unlimited entries
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
          <Button variant="outline" onClick={() => handleExportInventory('pdf')}>
            <Download className="w-4 h-4 mr-2" />
            Export Inventory
          </Button>
          <Button onClick={() => setShowAddGemDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Gemstone
          </Button>
        </div>
      </div>

      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="inventory">All Items</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="folders">Folders</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Inventory Tab */}
        <TabsContent value="inventory" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, type, or tags..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                defaultValue="all"
                onValueChange={(value) => setFilterType(value)}
              >
                <SelectTrigger className="w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  {gemTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="favorites"
                  checked={showFavoritesOnly}
                  onCheckedChange={(checked) =>
                    setShowFavoritesOnly(checked === true)
                  }
                />
                <Label htmlFor="favorites">Favorites only</Label>
              </div>
              <div className="flex items-center space-x-1 border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-r-none ${
                    viewType === "grid" ? "bg-muted" : ""
                  }`}
                  onClick={() => setViewType("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`rounded-l-none ${
                    viewType === "list" ? "bg-muted" : ""
                  }`}
                  onClick={() => setViewType("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Inventory Display */}
          {filteredInventory.length > 0 ? (
            viewType === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInventory.map((gem) => (
                  <LuxuryCard
                    key={gem.id}
                    variant={gem.favorite ? "premium" : "default"}
                    className="overflow-hidden cursor-pointer"
                    onClick={() => handleViewGem(gem)}
                  >
                    <div className="aspect-video w-full overflow-hidden relative">
                      {gem.images.length > 0 ? (
                        <img
                          src={gem.images[0]}
                          alt={gem.name}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-muted">
                          <FileDigit className="h-10 w-10 text-muted-foreground/40" />
                        </div>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm ${
                          gem.favorite ? "text-primary" : "text-muted-foreground"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(gem.id);
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill={gem.favorite ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth={gem.favorite ? "0" : "2"}
                          className="h-5 w-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                          />
                        </svg>
                      </Button>
                      {gem.certification && (
                        <Badge
                          variant="secondary"
                          className="absolute bottom-2 left-2"
                        >
                          {gem.certification}
                        </Badge>
                      )}
                    </div>
                    <LuxuryCardContent className="pt-4">
                      <h3 className="font-semibold line-clamp-1">{gem.name}</h3>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-sm text-muted-foreground">
                          {gem.type} • {gem.caratWeight}ct
                        </p>
                        <p className="text-sm font-medium text-primary">
                          ${gem.appraisalValue?.toLocaleString() || "N/A"}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {gem.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs font-normal bg-primary/5"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {gem.tags.length > 3 && (
                          <Badge
                            variant="outline"
                            className="text-xs font-normal"
                          >
                            +{gem.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    </LuxuryCardContent>
                  </LuxuryCard>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredInventory.map((gem) => (
                  <div
                    key={gem.id}
                    className={`flex items-center p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
                      gem.favorite ? "gold-border-left" : ""
                    }`}
                    onClick={() => handleViewGem(gem)}
                  >
                    <div className="h-16 w-16 mr-4 rounded-md overflow-hidden flex-shrink-0">
                      {gem.images.length > 0 ? (
                        <img
                          src={gem.images[0]}
                          alt={gem.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-muted">
                          <FileDigit className="h-6 w-6 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-base">{gem.name}</h3>
                        <p className="text-sm font-medium text-primary">
                          ${gem.appraisalValue?.toLocaleString() || "N/A"}
                        </p>
                      </div>
                      <div className="flex items-center mt-1">
                        <p className="text-sm text-muted-foreground mr-3">
                          {gem.type} • {gem.caratWeight}ct
                        </p>
                        {gem.certification && (
                          <Badge variant="secondary" className="mr-2">
                            {gem.certification}
                          </Badge>
                        )}
                        {gem.origin && (
                          <p className="text-xs text-muted-foreground">
                            Origin: {gem.origin}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {gem.tags.slice(0, 4).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs font-normal bg-primary/5"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {gem.tags.length > 4 && (
                          <Badge
                            variant="outline"
                            className="text-xs font-normal"
                          >
                            +{gem.tags.length - 4}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`ml-2 ${
                        gem.favorite ? "text-primary" : "text-muted-foreground"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(gem.id);
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={gem.favorite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={gem.favorite ? "0" : "2"}
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                        />
                      </svg>
                    </Button>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-12 bg-muted/50 rounded-lg">
              <Database className="h-12 w-12 mx-auto text-muted-foreground/40" />
              <h3 className="mt-4 text-lg font-medium">No gemstones found</h3>
              <p className="mt-1 text-muted-foreground">
                {searchQuery || filterType !== "all" || showFavoritesOnly
                  ? "Try adjusting your search or filters"
                  : "Add your first gemstone to get started"}
              </p>
              <Button
                className="mt-4"
                onClick={() => setShowAddGemDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Gemstone
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Favorites Tab */}
        <TabsContent value="favorites">
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventory
                .filter((gem) => gem.favorite)
                .map((gem) => (
                  <LuxuryCard
                    key={gem.id}
                    variant="premium"
                    className="overflow-hidden cursor-pointer"
                    onClick={() => handleViewGem(gem)}
                  >
                    <div className="aspect-video w-full overflow-hidden relative">
                      {gem.images.length > 0 ? (
                        <img
                          src={gem.images[0]}
                          alt={gem.name}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-muted">
                          <FileDigit className="h-10 w-10 text-muted-foreground/40" />
                        </div>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm text-primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(gem.id);
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-5 w-5"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </Button>
                      {gem.certification && (
                        <Badge
                          variant="secondary"
                          className="absolute bottom-2 left-2"
                        >
                          {gem.certification}
                        </Badge>
                      )}
                    </div>
                    <LuxuryCardContent className="pt-4">
                      <h3 className="font-semibold line-clamp-1">{gem.name}</h3>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-sm text-muted-foreground">
                          {gem.type} • {gem.caratWeight}ct
                        </p>
                        <p className="text-sm font-medium text-primary">
                          ${gem.appraisalValue?.toLocaleString() || "N/A"}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {gem.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs font-normal bg-primary/5"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {gem.tags.length > 3 && (
                          <Badge
                            variant="outline"
                            className="text-xs font-normal"
                          >
                            +{gem.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    </LuxuryCardContent>
                  </LuxuryCard>
                ))}
            </div>
            
            {inventory.filter(gem => gem.favorite).length === 0 && (
              <div className="text-center py-12 bg-muted/50 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-12 w-12 mx-auto text-muted-foreground/40"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
                <h3 className="mt-4 text-lg font-medium">No favorites yet</h3>
                <p className="mt-1 text-muted-foreground">
                  Mark your special gemstones as favorites for quick access
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Folders Tab */}
        <TabsContent value="folders">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Flag className="h-5 w-5 mr-2 text-primary" />
                  Collections
                </CardTitle>
                <CardDescription>
                  Organized by gemstone collection themes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  12 gemstones in 3 collections
                </p>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileDigit className="h-5 w-5 mr-2 text-primary" />
                  By Origin
                </CardTitle>
                <CardDescription>
                  Organized by country of origin
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  15 gemstones from 6 countries
                </p>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-md transition-shadow border-dashed border-2 border-muted">
              <CardHeader>
                <CardTitle className="flex items-center text-muted-foreground">
                  <FolderPlus className="h-5 w-5 mr-2" />
                  Create New Folder
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Organize your gemstones with custom folders
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Collection Summary</CardTitle>
                <CardDescription>
                  Overview of your private inventory
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Total Gemstones</p>
                    <p className="font-medium">{inventory.length}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Total Value (Appraisal)</p>
                    <p className="font-medium text-primary">
                      ${inventory
                        .reduce(
                          (sum, gem) => sum + (gem.appraisalValue || 0),
                          0
                        )
                        .toLocaleString()}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Total Purchase Cost</p>
                    <p className="font-medium">
                      ${inventory
                        .reduce(
                          (sum, gem) => sum + (gem.purchasePrice || 0),
                          0
                        )
                        .toLocaleString()}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Potential Gain/Loss</p>
                    <p className={`font-medium ${
                      inventory.reduce((sum, gem) => sum + ((gem.appraisalValue || 0) - (gem.purchasePrice || 0)), 0) >= 0
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}>
                      ${inventory
                        .reduce(
                          (sum, gem) =>
                            sum +
                            ((gem.appraisalValue || 0) - (gem.purchasePrice || 0)),
                          0
                        )
                        .toLocaleString()}
                    </p>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Most Valuable Type</p>
                    <p className="font-medium">Diamond</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Total Carat Weight</p>
                    <p className="font-medium">
                      {inventory
                        .reduce((sum, gem) => sum + gem.caratWeight, 0)
                        .toFixed(2)}ct
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Generate Detailed Report
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Insurance Summary</CardTitle>
                <CardDescription>
                  Insurance valuation overview for your collection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Total Insurance Value</p>
                    <p className="font-medium text-primary">
                      ${inventory
                        .reduce(
                          (sum, gem) => sum + (gem.insuranceValue || 0),
                          0
                        )
                        .toLocaleString()}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Items with Certification</p>
                    <p className="font-medium">
                      {inventory.filter(gem => gem.certification).length} of {inventory.length}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Most Recent Appraisal</p>
                    <p className="font-medium">May 10, 2024</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Insured Items</p>
                    <p className="font-medium">3 of {inventory.length}</p>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Items Needing Appraisal</p>
                    <Badge variant="outline" className="text-red-500 bg-red-500/10">2 Items</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Estimated Annual Premium</p>
                    <p className="font-medium">
                      ${Math.round(inventory
                        .reduce(
                          (sum, gem) => sum + (gem.insuranceValue || 0),
                          0
                        ) * 0.012)
                        .toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Export for Insurance
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Add Gemstone Dialog */}
      <Dialog open={showAddGemDialog} onOpenChange={setShowAddGemDialog}>
        <DialogContent className="sm:max-w-[800px]">
          <DialogHeader>
            <DialogTitle>Add New Gemstone</DialogTitle>
            <DialogDescription>
              Enter the details of your gemstone. All fields with * are required.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" placeholder="Enter gemstone name" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Type *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {gemTypes.filter(t => t.value !== "all").map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="caratWeight">Carat Weight *</Label>
                    <Input id="caratWeight" type="number" step="0.01" min="0.01" placeholder="0.00" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="color">Color Grade</Label>
                    <Input id="color" placeholder="e.g. D, AAA, Vivid Blue" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="clarity">Clarity</Label>
                    <Input id="clarity" placeholder="e.g. VS1, VVS2" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="certification">Certification</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select lab" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GIA">GIA</SelectItem>
                        <SelectItem value="IGI">IGI</SelectItem>
                        <SelectItem value="AGS">AGS</SelectItem>
                        <SelectItem value="GRS">GRS</SelectItem>
                        <SelectItem value="AGL">AGL</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                        <SelectItem value="None">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="certNumber">Certificate Number</Label>
                    <Input id="certNumber" placeholder="e.g. GIA123456789" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="origin">Origin</Label>
                  <Input id="origin" placeholder="e.g. Sri Lanka, Colombia" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="treatment">Treatment</Label>
                  <Input id="treatment" placeholder="e.g. Heat, None, Oiling" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="aspect-video border-2 border-dashed border-muted rounded-md flex flex-col items-center justify-center text-muted-foreground">
                  <UploadCloud className="h-10 w-10 mb-2" />
                  <p className="text-sm">Drag and drop images here</p>
                  <p className="text-xs">or</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Select Files
                  </Button>
                  <p className="text-xs mt-2">
                    Upload up to 10 images (max 5MB each)
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchaseDate">Purchase Date</Label>
                    <Input id="purchaseDate" type="date" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase Price ($)</Label>
                    <Input id="purchasePrice" type="number" step="0.01" min="0" placeholder="0.00" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="appraisalValue">Appraisal Value ($)</Label>
                    <Input id="appraisalValue" type="number" step="0.01" min="0" placeholder="0.00" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="insuranceValue">Insurance Value ($)</Label>
                    <Input id="insuranceValue" type="number" step="0.01" min="0" placeholder="0.00" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input id="tags" placeholder="e.g. blue, unheated, investment" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <textarea 
                    id="notes" 
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    placeholder="Any additional notes or details about your gemstone"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowAddGemDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateGem}>
              Save Gemstone
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Export Options Dialog */}
      <Dialog open={showExportOptionsDialog} onOpenChange={setShowExportOptionsDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Export Inventory{exportType && ` as ${exportType.toUpperCase()}`}</DialogTitle>
            <DialogDescription>
              Select which information to include in your export
            </DialogDescription>
          </DialogHeader>
          
          <div className="my-4 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Export Options</h3>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-images" defaultChecked={exportType === "pdf"} disabled={exportType === "csv"} />
                  <Label htmlFor="exp-images">Include images{exportType === "csv" && " (not available for CSV)"}</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-values" defaultChecked />
                  <Label htmlFor="exp-values">Include financial values</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-technical" defaultChecked />
                  <Label htmlFor="exp-technical">Include technical details</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-history" defaultChecked={exportType === "pdf"} disabled={exportType === "csv"} />
                  <Label htmlFor="exp-history">Include purchase history{exportType === "csv" && " (not available for CSV)"}</Label>
                </div>
                
                {exportType === "insurance" && (
                  <div className="flex items-center space-x-2">
                    <Checkbox id="exp-appraisals" defaultChecked />
                    <Label htmlFor="exp-appraisals">Include appraisal values</Label>
                  </div>
                )}
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Items to Include</h3>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-all" defaultChecked />
                  <Label htmlFor="exp-all">All items ({inventory.length})</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-favorites" />
                  <Label htmlFor="exp-favorites">Favorites only ({inventory.filter(gem => gem.favorite).length})</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="exp-filtered" disabled={!searchQuery && filterType === "all"} />
                  <Label htmlFor="exp-filtered">
                    Currently filtered items ({filteredInventory.length})
                    {(!searchQuery && filterType === "all") && " (no filters applied)"}
                  </Label>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowExportOptionsDialog(false)}>Cancel</Button>
            <Button onClick={handleGenerateExport} disabled={exportInProgress}>
              {exportInProgress ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                  Generating...
                </>
              ) : (
                <>
                  {exportType === 'pdf' ? <FileText className="mr-2 h-4 w-4" /> : 
                   exportType === 'csv' ? <FileSpreadsheet className="mr-2 h-4 w-4" /> : 
                   <ShieldCheck className="mr-2 h-4 w-4" />}
                  Generate {exportType?.toUpperCase()}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Gemstone Details Dialog */}
      <Dialog open={showGemDetails} onOpenChange={setShowGemDetails}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
          {selectedGem && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedGem.name}</DialogTitle>
                <DialogDescription>
                  {selectedGem.type} • {selectedGem.caratWeight}ct • Added on {new Date(selectedGem.lastUpdated).toLocaleDateString()}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <div className="aspect-video rounded-md overflow-hidden mb-4">
                    {selectedGem.images.length > 0 ? (
                      <img
                        src={selectedGem.images[0]}
                        alt={selectedGem.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <FileDigit className="h-16 w-16 text-muted-foreground/40" />
                      </div>
                    )}
                  </div>
                  
                  {selectedGem.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {selectedGem.images.slice(1).map((img, index) => (
                        <div key={index} className="aspect-square rounded-md overflow-hidden">
                          <img
                            src={img}
                            alt={`${selectedGem.name} view ${index + 2}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="mt-6 space-y-4">
                    <h3 className="text-lg font-medium">Description & Notes</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedGem.notes || "No notes provided."}
                    </p>
                    
                    {selectedGem.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-4">
                        {selectedGem.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs font-normal bg-primary/5"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Gemstone Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Type</p>
                        <p className="text-sm font-medium">{selectedGem.type}</p>
                      </div>
                      {selectedGem.subType && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Variety</p>
                          <p className="text-sm font-medium">{selectedGem.subType}</p>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Carat Weight</p>
                        <p className="text-sm font-medium">{selectedGem.caratWeight}ct</p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Color Grade</p>
                        <p className="text-sm font-medium">{selectedGem.gradeColor}</p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Clarity</p>
                        <p className="text-sm font-medium">{selectedGem.clarity}</p>
                      </div>
                      {selectedGem.cut && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Cut</p>
                          <p className="text-sm font-medium">{selectedGem.cut}</p>
                        </div>
                      )}
                      {selectedGem.origin && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Origin</p>
                          <p className="text-sm font-medium">{selectedGem.origin}</p>
                        </div>
                      )}
                      {selectedGem.treatment && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Treatment</p>
                          <p className="text-sm font-medium">{selectedGem.treatment}</p>
                        </div>
                      )}
                      {selectedGem.dimensions && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Dimensions</p>
                          <p className="text-sm font-medium">
                            {selectedGem.dimensions.length} x {selectedGem.dimensions.width} x {selectedGem.dimensions.depth} mm
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">Certification & Value</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <p className="text-sm text-muted-foreground">Certification</p>
                        <p className="text-sm font-medium">{selectedGem.certification || "None"}</p>
                      </div>
                      {selectedGem.certNumber && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Certificate Number</p>
                          <p className="text-sm font-medium">{selectedGem.certNumber}</p>
                        </div>
                      )}
                      {selectedGem.purchaseDate && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Purchase Date</p>
                          <p className="text-sm font-medium">{selectedGem.purchaseDate}</p>
                        </div>
                      )}
                      {selectedGem.purchasePrice !== undefined && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Purchase Price</p>
                          <p className="text-sm font-medium">${selectedGem.purchasePrice.toLocaleString()}</p>
                        </div>
                      )}
                      {selectedGem.purchaseLocation && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Purchase Location</p>
                          <p className="text-sm font-medium">{selectedGem.purchaseLocation}</p>
                        </div>
                      )}
                      {selectedGem.appraisalValue !== undefined && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Appraisal Value</p>
                          <p className="text-sm font-medium text-primary">${selectedGem.appraisalValue.toLocaleString()}</p>
                        </div>
                      )}
                      {selectedGem.insuranceValue !== undefined && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Insurance Value</p>
                          <p className="text-sm font-medium">${selectedGem.insuranceValue.toLocaleString()}</p>
                        </div>
                      )}
                      {selectedGem.purchasePrice !== undefined && selectedGem.appraisalValue !== undefined && (
                        <div className="flex justify-between">
                          <p className="text-sm text-muted-foreground">Value Change</p>
                          <p className={`text-sm font-medium ${
                            selectedGem.appraisalValue >= selectedGem.purchasePrice
                              ? "text-emerald-500"
                              : "text-red-500"
                          }`}>
                            {selectedGem.appraisalValue >= selectedGem.purchasePrice ? "+" : ""}
                            ${(selectedGem.appraisalValue - selectedGem.purchasePrice).toLocaleString()} 
                            ({Math.round((selectedGem.appraisalValue - selectedGem.purchasePrice) / selectedGem.purchasePrice * 100)}%)
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {selectedGem.customFields && Object.keys(selectedGem.customFields).length > 0 && (
                    <>
                      <Separator />
                      
                      <div>
                        <h3 className="text-lg font-medium mb-4">Additional Properties</h3>
                        <div className="space-y-3">
                          {Object.entries(selectedGem.customFields).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <p className="text-sm text-muted-foreground">{key}</p>
                              <p className="text-sm font-medium">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                  
                  <div className="mt-4 space-y-3">
                    <Button className="w-full" variant="outline">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={selectedGem.favorite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={selectedGem.favorite ? "0" : "2"}
                        className="h-4 w-4 mr-2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                        />
                      </svg>
                      {selectedGem.favorite ? "Remove from Favorites" : "Add to Favorites"}
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline">Edit Details</Button>
                      <Button>List on Marketplace</Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}