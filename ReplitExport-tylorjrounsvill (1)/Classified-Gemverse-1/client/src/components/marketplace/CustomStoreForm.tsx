/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/use-wallet";

// Store customization schema
const storeFormSchema = z.object({
  name: z.string().min(3, {
    message: "Store name must be at least 3 characters.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  themeColor: z.string().min(1, {
    message: "Please select a theme color.",
  }),
  storeType: z.string({
    required_error: "Please select a store type.",
  }),
  displayFeatured: z.boolean().default(true),
  customBanner: z.string().optional(),
  location: z.string().min(1, {
    message: "Please select a metaverse location.",
  }),
  publicVisibility: z.boolean().default(true),
});

type StoreFormValues = z.infer<typeof storeFormSchema>;

// Store themes
const storeThemes = [
  { value: "dark", label: "Dark Theme" },
  { value: "light", label: "Light Theme" },
  { value: "jewel", label: "Jewel Theme" },
  { value: "luxury", label: "Luxury Theme" },
  { value: "minimal", label: "Minimal Theme" },
];

// Store types
const storeTypes = [
  { value: "boutique", label: "Boutique Showroom" },
  { value: "auction", label: "Auction House" },
  { value: "gallery", label: "Gallery Space" },
  { value: "laboratory", label: "Gemological Laboratory" },
  { value: "studio", label: "Design Studio" },
];

// Metaverse locations
const locations = [
  { value: "prime-plaza", label: "Prime Plaza (High Traffic)" },
  { value: "gem-district", label: "Gem District (Specialist Area)" },
  { value: "auction-row", label: "Auction Row (Event Area)" },
  { value: "design-quarter", label: "Design Quarter" },
  { value: "exclusive-island", label: "Exclusive Island (Premium)" },
];

interface CustomStoreFormProps {
  onSuccess?: (storeData: any) => void;
  existingStore?: any;
}

export default function CustomStoreForm({ onSuccess, existingStore }: CustomStoreFormProps) {
  const { toast } = useToast();
  const { address, userId } = useWallet();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<string>(existingStore?.themeColor || "dark");
  
  // Default form values
  const defaultValues: Partial<StoreFormValues> = {
    name: existingStore?.name || "",
    description: existingStore?.description || "",
    themeColor: existingStore?.themeColor || "dark",
    storeType: existingStore?.storeType || "boutique",
    displayFeatured: existingStore?.displayFeatured ?? true,
    customBanner: existingStore?.customBanner || "",
    location: existingStore?.location || "gem-district",
    publicVisibility: existingStore?.publicVisibility ?? true,
  };
  
  // Form definition
  const form = useForm<StoreFormValues>({
    resolver: zodResolver(storeFormSchema),
    defaultValues,
  });
  
  // Form submission handler
  async function onSubmit(values: StoreFormValues) {
    if (!address || !userId) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to create a store.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // For demo purposes, simulate an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Prepare store data
      const storeData = {
        ...values,
        ownerId: userId,
        createdAt: new Date().toISOString(),
        id: existingStore?.id || Math.floor(Math.random() * 10000),
        status: "active",
      };
      
      toast({
        title: existingStore ? "Store Updated" : "Store Created",
        description: existingStore 
          ? "Your store has been updated successfully."
          : "Your customized store is now active in the metaverse.",
      });
      
      // Call success callback if provided
      if (onSuccess) {
        onSuccess(storeData);
      }
    } catch (error) {
      console.error("Error creating/updating store:", error);
      toast({
        title: "Action Failed",
        description: "There was an error with your store. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  // Preview theme change handler
  const handleThemeChange = (value: string) => {
    setPreviewTheme(value);
    form.setValue("themeColor", value);
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{existingStore ? "Update Your Store" : "Create Your Storefront"}</CardTitle>
        <CardDescription>
          Customize your metaverse storefront to showcase your gemstone collection
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Form */}
          <div className="md:col-span-3">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Store Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Exquisite Gems" {...field} />
                      </FormControl>
                      <FormDescription>
                        This will be displayed prominently in the metaverse.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="A unique collection of rare and certified gemstones from around the world..." 
                          {...field} 
                          className="h-24"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="storeType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Store Type</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select store type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {storeTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Metaverse Location</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select location" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {locations.map((location) => (
                              <SelectItem key={location.value} value={location.value}>
                                {location.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="themeColor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Store Theme</FormLabel>
                      <div className="flex gap-2 flex-wrap">
                        {storeThemes.map((theme) => (
                          <Button
                            key={theme.value}
                            type="button"
                            variant={field.value === theme.value ? "default" : "outline"}
                            className={`flex-1 min-w-[100px] ${
                              field.value === theme.value ? "border-2 border-primary" : ""
                            }`}
                            onClick={() => handleThemeChange(theme.value)}
                          >
                            {theme.label}
                          </Button>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="customBanner"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Custom Banner URL (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="https://..." {...field} />
                      </FormControl>
                      <FormDescription>
                        Add a custom banner image URL for your storefront.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="displayFeatured"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between p-3 border rounded">
                        <div>
                          <FormLabel>Featured Display</FormLabel>
                          <FormDescription>
                            Show featured gemstones at the entrance
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="publicVisibility"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between p-3 border rounded">
                        <div>
                          <FormLabel>Public Visibility</FormLabel>
                          <FormDescription>
                            Make your store visible to all visitors
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full mt-4"
                >
                  {isSubmitting ? "Processing..." : existingStore ? "Update Store" : "Create Store"}
                </Button>
              </form>
            </Form>
          </div>
          
          {/* Preview */}
          <div className="md:col-span-2">
            <div className="sticky top-4">
              <h3 className="text-lg font-semibold mb-4">Store Preview</h3>
              <div className={`rounded-lg overflow-hidden border shadow-md ${
                previewTheme === 'dark' ? 'bg-gray-900 text-white' :
                previewTheme === 'light' ? 'bg-gray-100 text-gray-900' :
                previewTheme === 'jewel' ? 'bg-indigo-900 text-white' :
                previewTheme === 'luxury' ? 'bg-amber-900 text-amber-100' :
                'bg-gray-50 text-gray-900'
              }`}>
                {/* Banner */}
                <div className="h-32 bg-gradient-to-r from-primary/50 to-primary/20 relative">
                  {form.watch("customBanner") && (
                    <img 
                      src={form.watch("customBanner")} 
                      alt="Store banner" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute bottom-3 left-3">
                    <h2 className="text-xl font-bold drop-shadow-md">
                      {form.watch("name") || "Your Store Name"}
                    </h2>
                    <p className="text-sm opacity-90">{
                      storeTypes.find(t => t.value === form.watch("storeType"))?.label || "Boutique Showroom"
                    }</p>
                  </div>
                </div>
                
                {/* Store interior preview */}
                <div className="p-4">
                  <p className="text-sm mb-3 line-clamp-3">
                    {form.watch("description") || "Store description will appear here. Explain what makes your gemstone collection unique and what visitors can expect."}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="h-20 bg-black/10 rounded flex items-center justify-center">
                      <span className="text-xs">Gemstone preview</span>
                    </div>
                    <div className="h-20 bg-black/10 rounded flex items-center justify-center">
                      <span className="text-xs">Gemstone preview</span>
                    </div>
                  </div>
                  
                  {form.watch("displayFeatured") && (
                    <div className="mt-4 p-2 bg-primary/10 rounded">
                      <p className="text-xs font-medium">Featured Item Display</p>
                    </div>
                  )}
                </div>
                
                <div className="p-3 bg-black/5 text-sm">
                  <p>Location: {
                    locations.find(l => l.value === form.watch("location"))?.label || "Gem District"
                  }</p>
                  <p className="mt-1 text-xs">
                    {form.watch("publicVisibility") ? "Public Store" : "Private Store - By Invitation"}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Benefits:</h4>
                <ul className="text-sm space-y-1">
                  <li>• Customized branding in the metaverse</li>
                  <li>• Showcase your most valuable gems</li>
                  <li>• Interact with potential buyers</li>
                  <li>• Hold exclusive virtual events</li>
                  <li>• Generate passive income from visitors</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}