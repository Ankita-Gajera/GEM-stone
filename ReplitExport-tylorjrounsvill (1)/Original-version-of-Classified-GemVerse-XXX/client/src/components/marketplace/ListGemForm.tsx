/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState, useEffect } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/use-wallet";
import { apiRequest } from '@/lib/queryClient';
import { generateCertId } from '@/lib/utils';
import Gem3DViewer from '@/components/ui/gem-3d-viewer';

// Schema for the form
const listingSchema = z.object({
  name: z.string().min(3, {
    message: "Name must be at least 3 characters.",
  }),
  type: z.string({
    required_error: "Please select a gemstone type.",
  }),
  caratWeight: z.coerce.number().positive({
    message: "Carat weight must be a positive number.",
  }),
  gradeColor: z.string().min(1, {
    message: "Color grade is required.",
  }),
  clarity: z.string().min(1, {
    message: "Clarity rating is required.",
  }),
  certification: z.string().min(1, {
    message: "Certification information is required.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  price: z.coerce.number().positive({
    message: "Price must be a positive number.",
  }),
});

// Define prop types
interface ListGemFormProps {
  onSuccess?: (gemstone: any) => void;
}

export default function ListGemForm({ onSuccess }: ListGemFormProps) {
  const { toast } = useToast();
  const { address, userId } = useWallet();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewType, setPreviewType] = useState<string>('diamond');
  const [previewColor, setPreviewColor] = useState<string>('#3689ff');
  
  // Form definition
  const form = useForm<z.infer<typeof listingSchema>>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      name: "",
      type: "diamond",
      caratWeight: 1.0,
      gradeColor: "D",
      clarity: "VS1",
      certification: generateCertId(),
      description: "",
      price: 1000,
    },
  });
  
  // Watch form values for 3D preview
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === 'type') {
        setPreviewType(value.type || 'diamond');
        
        // Set default color based on gemstone type
        if (value.type === 'sapphire') setPreviewColor('#0055ff');
        else if (value.type === 'ruby') setPreviewColor('#e60026');
        else if (value.type === 'emerald') setPreviewColor('#0D9E37');
        else if (value.type === 'amethyst') setPreviewColor('#9966CC');
        else setPreviewColor('#3689ff');
      }
    });
    return () => subscription.unsubscribe();
  }, [form.watch]);
  
  // Form submission handler
  async function onSubmit(values: z.infer<typeof listingSchema>) {
    if (!address || !userId) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to list a gemstone.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Generate a unique token ID for the NFT
      const tokenId = `GEM-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
      
      // Prepare the gemstone data
      const gemstoneData = {
        ...values,
        ownerId: userId,
        tokenId,
        listed: true,
        imageUrl: `/gems/${values.type.toLowerCase()}.jpg`, // This would be a placeholder or generated image
        modelUrl: `/models/${values.type.toLowerCase()}.glb`, // This would be a 3D model path if available
      };
      
      // In a real app, this would call the blockchain to mint the NFT
      // For now we'll just use our API to store it
      // For demo purposes, we'll simulate a successful API response
      // In a real app, this would make an API call to store the gemstone
      await new Promise(resolve => setTimeout(resolve, 1000));
      const response = {
        ...gemstoneData,
        id: Math.floor(Math.random() * 10000),
        createdAt: new Date().toISOString()
      };
      
      toast({
        title: "Gemstone Listed Successfully",
        description: `Your ${values.type} '${values.name}' has been listed on the marketplace.`,
      });
      
      // Reset the form
      form.reset();
      
      // Call the success callback if provided
      if (onSuccess) {
        onSuccess(response);
      }
    } catch (error) {
      console.error("Error listing gemstone:", error);
      toast({
        title: "Listing Failed",
        description: "There was an error listing your gemstone. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  const gemstoneTypes = [
    { value: "diamond", label: "Diamond" },
    { value: "sapphire", label: "Sapphire" },
    { value: "ruby", label: "Ruby" },
    { value: "emerald", label: "Emerald" },
    { value: "amethyst", label: "Amethyst" },
    { value: "tanzanite", label: "Tanzanite" },
    { value: "alexandrite", label: "Alexandrite" },
    { value: "spinel", label: "Spinel" },
    { value: "topaz", label: "Topaz" },
    { value: "aquamarine", label: "Aquamarine" },
    { value: "tourmaline", label: "Tourmaline" },
    { value: "garnet", label: "Garnet" },
    { value: "opal", label: "Opal" },
    { value: "peridot", label: "Peridot" },
    { value: "morganite", label: "Morganite" },
  ];
  
  const clarityOptions = [
    { value: "FL", label: "Flawless (FL)" },
    { value: "IF", label: "Internally Flawless (IF)" },
    { value: "VVS1", label: "Very, Very Slightly Included 1 (VVS1)" },
    { value: "VVS2", label: "Very, Very Slightly Included 2 (VVS2)" },
    { value: "VS1", label: "Very Slightly Included 1 (VS1)" },
    { value: "VS2", label: "Very Slightly Included 2 (VS2)" },
    { value: "SI1", label: "Slightly Included 1 (SI1)" },
    { value: "SI2", label: "Slightly Included 2 (SI2)" },
    { value: "I1", label: "Inclusions 1 (I1)" },
    { value: "I2", label: "Inclusions 2 (I2)" },
  ];
  
  const colorGradeOptions = [
    { value: "D", label: "D (Colorless)" },
    { value: "E", label: "E (Colorless)" },
    { value: "F", label: "F (Colorless)" },
    { value: "G", label: "G (Near Colorless)" },
    { value: "H", label: "H (Near Colorless)" },
    { value: "I", label: "I (Near Colorless)" },
    { value: "J", label: "J (Near Colorless)" },
    { value: "K", label: "K (Faint Color)" },
    { value: "L", label: "L (Faint Color)" },
    { value: "M", label: "M (Faint Color)" },
    { value: "Fancy", label: "Fancy (Colored Gemstone)" },
  ];
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>List Your Gemstone</CardTitle>
        <CardDescription>
          List your certified gemstone as an NFT on the marketplace
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gemstone Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Ceylon Blue Sapphire" {...field} />
                      </FormControl>
                      <FormDescription>
                        Create a unique name for your gemstone.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gemstone Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {gemstoneTypes.map((type) => (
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
                    name="caratWeight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Carat Weight</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" min="0.01" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="gradeColor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Color Grade</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select color grade" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {colorGradeOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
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
                    name="clarity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Clarity</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select clarity" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {clarityOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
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
                  name="certification"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certification ID</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>
                        Enter your gemstone's certification number.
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
                          placeholder="Describe your gemstone's unique characteristics, origin, and history..." 
                          {...field} 
                          className="h-24"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (USD)</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" step="1" {...field} />
                      </FormControl>
                      <FormDescription>
                        Set your asking price in USD.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Processing..." : "List Gemstone"}
                </Button>
              </form>
            </Form>
          </div>
          
          <div className="flex flex-col items-center justify-start">
            <h3 className="text-lg font-semibold mb-4">Gemstone Preview</h3>
            <div className="h-64 flex items-center justify-center">
              <Gem3DViewer 
                gemstoneType={previewType}
                color={previewColor}
                caratWeight={form.watch("caratWeight")}
                gradeColor={form.watch("gradeColor")}
                clarity={form.watch("clarity")}
                size="lg"
                showInfo
              />
            </div>
            <div className="mt-4 p-4 bg-card rounded-lg w-full">
              <h4 className="font-medium mb-2 text-center">Certification Details</h4>
              <div className="text-sm space-y-1">
                <p><span className="font-semibold">Name:</span> {form.watch("name") || "Your Gemstone"}</p>
                <p><span className="font-semibold">Type:</span> {form.watch("type") || "Diamond"}</p>
                <p><span className="font-semibold">Carat:</span> {form.watch("caratWeight") || "1.0"} ct</p>
                <p><span className="font-semibold">Color Grade:</span> {form.watch("gradeColor") || "D"}</p>
                <p><span className="font-semibold">Clarity:</span> {form.watch("clarity") || "VS1"}</p>
                <p><span className="font-semibold">Certification:</span> {form.watch("certification")}</p>
                <p><span className="font-semibold">Price:</span> ${form.watch("price") || "1,000"}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}