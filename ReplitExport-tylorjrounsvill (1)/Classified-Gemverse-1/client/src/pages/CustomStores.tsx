/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { useWallet } from '@/hooks/use-wallet';
import { useLocation } from 'wouter';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import CustomStoreForm from '@/components/marketplace/CustomStoreForm';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ExternalLink, MapPin, Store, Plus, PenSquare, Eye } from 'lucide-react';

// Mock stores data
const mockStores = [
  {
    id: 1,
    name: "Rare Earth Treasures",
    description: "Specializing in rare sapphires and rubies from historical mines around the world.",
    ownerId: 1,
    storeType: "boutique",
    themeColor: "dark",
    location: "gem-district",
    displayFeatured: true,
    publicVisibility: true,
    visitorCount: 1287,
    transactionCount: 23,
    createdAt: "2025-01-15T12:00:00Z",
    status: "active",
  },
  {
    id: 2,
    name: "Diamond Authority",
    description: "Premium selection of investment-grade diamonds with full certification and provenance.",
    ownerId: 2,
    storeType: "gallery",
    themeColor: "luxury",
    location: "prime-plaza",
    displayFeatured: true,
    publicVisibility: true,
    visitorCount: 3542,
    transactionCount: 56,
    createdAt: "2025-01-20T14:30:00Z",
    status: "active",
  },
  {
    id: 3,
    name: "Colored Gems Collective",
    description: "Curated collection of colored gemstones from small-scale ethical miners across the globe.",
    ownerId: 3,
    storeType: "auction",
    themeColor: "jewel",
    location: "auction-row",
    displayFeatured: true,
    publicVisibility: true,
    visitorCount: 2156,
    transactionCount: 38,
    createdAt: "2025-02-05T09:15:00Z",
    status: "active",
  },
];

// Function to get location label
const getLocationLabel = (locationValue: string) => {
  const locationMap: Record<string, string> = {
    "prime-plaza": "Prime Plaza",
    "gem-district": "Gem District",
    "auction-row": "Auction Row",
    "design-quarter": "Design Quarter",
    "exclusive-island": "Exclusive Island"
  };
  
  return locationMap[locationValue] || locationValue;
};

// Function to get store type label
const getStoreTypeLabel = (typeValue: string) => {
  const typeMap: Record<string, string> = {
    "boutique": "Boutique Showroom",
    "auction": "Auction House",
    "gallery": "Gallery Space",
    "laboratory": "Gemological Laboratory",
    "studio": "Design Studio"
  };
  
  return typeMap[typeValue] || typeValue;
};

export default function CustomStores() {
  const { toast } = useToast();
  const { userId, address } = useWallet();
  const [_, navigate] = useLocation();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [currentTab, setCurrentTab] = useState("browse");
  const [selectedStore, setSelectedStore] = useState<any>(null);
  const [stores, setStores] = useState(mockStores);
  
  // Filter for my stores
  const myStores = stores.filter(store => store.ownerId === userId);
  
  // Handle store creation
  const handleCreateStore = (storeData: any) => {
    setStores(prev => [storeData, ...prev]);
    setShowCreateDialog(false);
    
    toast({
      title: "Store Created Successfully",
      description: "Your store is now available in the metaverse.",
    });
  };
  
  // Handle store update
  const handleUpdateStore = (updatedStore: any) => {
    setStores(prev => 
      prev.map(store => 
        store.id === updatedStore.id ? updatedStore : store
      )
    );
    setShowEditDialog(false);
    
    toast({
      title: "Store Updated Successfully",
      description: "Your store has been updated in the metaverse.",
    });
  };
  
  // Handle edit store
  const handleEditStore = (store: any) => {
    setSelectedStore(store);
    setShowEditDialog(true);
  };
  
  // Handle visit store
  const handleVisitStore = (store: any) => {
    toast({
      title: "Entering Metaverse Store",
      description: `You're entering ${store.name} in the ${getLocationLabel(store.location)}.`,
    });
    
    // In a real app, this would navigate to the metaverse view with this store
    navigate('/metaverse');
  };
  
  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Metaverse Storefronts</h1>
          <p className="text-muted-foreground mt-1">
            Customizable virtual stores for your gemstone collection
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Storefront
          </Button>
        </div>
      </div>
      
      <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
          <TabsTrigger value="browse">Browse Stores</TabsTrigger>
          <TabsTrigger value="my-stores">My Stores</TabsTrigger>
        </TabsList>
        
        <TabsContent value="browse" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map(store => (
              <Card key={store.id} className="overflow-hidden">
                <div 
                  className={`h-24 relative ${
                    store.themeColor === 'dark' ? 'bg-gray-900' :
                    store.themeColor === 'light' ? 'bg-gray-100' :
                    store.themeColor === 'jewel' ? 'bg-indigo-900' :
                    store.themeColor === 'luxury' ? 'bg-amber-900' :
                    'bg-gray-50'
                  }`}
                >
                  <div className="absolute bottom-3 left-3 text-white drop-shadow-md">
                    <h2 className="text-xl font-bold">{store.name}</h2>
                    <div className="flex items-center text-xs">
                      <MapPin className="w-3 h-3 mr-1" />
                      {getLocationLabel(store.location)}
                    </div>
                  </div>
                </div>
                
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {store.description}
                  </p>
                  
                  <div className="flex items-center text-sm">
                    <Store className="w-4 h-4 mr-1" />
                    <span>{getStoreTypeLabel(store.storeType)}</span>
                  </div>
                  
                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-muted p-2 rounded">
                      <p className="text-muted-foreground text-xs">Visitors</p>
                      <p className="font-medium">{store.visitorCount.toLocaleString()}</p>
                    </div>
                    <div className="bg-muted p-2 rounded">
                      <p className="text-muted-foreground text-xs">Transactions</p>
                      <p className="font-medium">{store.transactionCount}</p>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="flex justify-between">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs"
                    onClick={() => handleVisitStore(store)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Visit Store
                  </Button>
                  {store.ownerId === userId && (
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="text-xs"
                      onClick={() => handleEditStore(store)}
                    >
                      <PenSquare className="w-3 h-3 mr-1" />
                      Edit Store
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
          
          {stores.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">No stores available</h3>
              <p className="text-muted-foreground">Be the first to create a store in the metaverse!</p>
              <Button 
                className="mt-4" 
                onClick={() => setShowCreateDialog(true)}
              >
                Create Storefront
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="my-stores" className="mt-0">
          {myStores.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {myStores.map(store => (
                <Card key={store.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{store.name}</CardTitle>
                        <CardDescription>{getStoreTypeLabel(store.storeType)}</CardDescription>
                      </div>
                      <div className={`px-2 py-1 text-xs rounded-full ${
                        store.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {store.status === 'active' ? 'Active' : 'Pending'}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {store.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{getLocationLabel(store.location)}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Theme</p>
                        <p className="text-sm text-muted-foreground capitalize">{store.themeColor}</p>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">Store Analytics</p>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div className="bg-muted p-2 rounded">
                            <p className="text-xs text-muted-foreground">Visitors</p>
                            <p className="font-medium">{store.visitorCount.toLocaleString()}</p>
                          </div>
                          <div className="bg-muted p-2 rounded">
                            <p className="text-xs text-muted-foreground">Sales</p>
                            <p className="font-medium">{store.transactionCount}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Settings</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>
                            {store.displayFeatured ? '✓' : '✗'} Featured Display
                          </p>
                          <p>
                            {store.publicVisibility ? '✓' : '✗'} Public Visibility
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="flex justify-between">
                    <Button 
                      variant="outline" 
                      onClick={() => handleVisitStore(store)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Visit Store
                    </Button>
                    <Button 
                      onClick={() => handleEditStore(store)}
                    >
                      <PenSquare className="w-4 h-4 mr-2" />
                      Edit Store
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">You don't have any stores yet</h3>
              <p className="text-muted-foreground">Create your first store to start selling in the metaverse!</p>
              <Button 
                className="mt-4" 
                onClick={() => setShowCreateDialog(true)}
              >
                Create Your First Store
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      {/* Create Store Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-heading">Create Metaverse Storefront</DialogTitle>
            <DialogDescription>
              Design your customized virtual store in the GemVerse metaverse.
            </DialogDescription>
          </DialogHeader>
          
          <div className="my-4">
            <CustomStoreForm onSuccess={handleCreateStore} />
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Edit Store Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-heading">Edit Metaverse Storefront</DialogTitle>
            <DialogDescription>
              Update your store's appearance and settings.
            </DialogDescription>
          </DialogHeader>
          
          <div className="my-4">
            <CustomStoreForm 
              existingStore={selectedStore} 
              onSuccess={handleUpdateStore} 
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}