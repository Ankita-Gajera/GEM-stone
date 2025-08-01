/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */
import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Info } from "lucide-react";
import { PremiumBadge } from "@/components/ui/badge-premium";

// Define the certification loan form schema
const certificationLoanSchema = z.object({
  gemstoneType: z.string({
    required_error: "Please select a gemstone type",
  }),
  weight: z.coerce.number({
    required_error: "Please enter the weight",
    invalid_type_error: "Weight must be a number",
  }).positive({
    message: "Weight must be a positive number",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters",
  }),
  estimatedValue: z.coerce.number({
    required_error: "Please enter an estimated value",
    invalid_type_error: "Value must be a number",
  }).positive({
    message: "Value must be a positive number",
  }),
  certificationLab: z.string({
    required_error: "Please select a certification lab",
  }),
  shippingAddress: z.string().min(10, {
    message: "Please enter a valid shipping address",
  }),
  phoneNumber: z.string().min(10, {
    message: "Please enter a valid phone number",
  }),
  revenueShare: z.coerce.number().min(5).max(50),
});

// Define the interface for the component props
interface CertificationLoanFormProps {
  onSubmit?: (data: CertificationLoanApplication) => void;
}

// Define the interface for certification loan applications
export interface CertificationLoanApplication {
  id?: number;
  gemstoneType: string;
  weight: number;
  description: string;
  estimatedValue: number;
  certificationLab: string;
  shippingAddress: string;
  phoneNumber: string;
  revenueShare: number;
  status?: 'pending' | 'approved' | 'rejected' | 'completed';
  createdAt?: string;
  updatedAt?: string;
  certificationCost?: number;
  estimatedCompletionDate?: string;
}

export default function CertificationLoanForm({ onSubmit }: CertificationLoanFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Setup form with default values
  const form = useForm<z.infer<typeof certificationLoanSchema>>({
    resolver: zodResolver(certificationLoanSchema),
    defaultValues: {
      gemstoneType: "",
      weight: 1.0,
      description: "",
      estimatedValue: 1000,
      certificationLab: "",
      shippingAddress: "",
      phoneNumber: "",
      revenueShare: 20,
    },
  });
  
  // Calculate estimated certification costs based on gemstone type and weight
  const calculateCertificationCost = (type: string, weight: number): number => {
    const baseCosts: Record<string, number> = {
      "diamond": 150,
      "sapphire": 120,
      "ruby": 120,
      "emerald": 120,
      "alexandrite": 200,
      "paraiba": 200,
      "spinel": 100,
      "garnet": 80,
      "tourmaline": 90,
      "tanzanite": 100,
      "opal": 100,
      "other": 100,
    };
    
    const baseRate = baseCosts[type.toLowerCase()] || 100;
    let weightMultiplier = 1.0;
    
    if (weight > 5) {
      weightMultiplier = 2.5;
    } else if (weight > 3) {
      weightMultiplier = 2.0;
    } else if (weight > 1) {
      weightMultiplier = 1.5;
    }
    
    return Math.round(baseRate * weightMultiplier);
  };
  
  // Calculate lab fees based on selected lab
  const calculateLabFees = (lab: string): number => {
    const labFees: Record<string, number> = {
      "gia": 1.5,
      "igi": 1.0,
      "ags": 1.3,
      "grs": 1.6,
      "agl": 1.2,
      "other": 1.0,
    };
    
    return labFees[lab.toLowerCase()] || 1.0;
  };
  
  // Calculate current values
  const gemstoneType = form.watch("gemstoneType");
  const weight = form.watch("weight");
  const certificationLab = form.watch("certificationLab");
  const revenueShare = form.watch("revenueShare");
  const estimatedValue = form.watch("estimatedValue");
  
  // Calculate the certification cost
  const certificationCost = gemstoneType && weight 
    ? calculateCertificationCost(gemstoneType, weight) * calculateLabFees(certificationLab) 
    : 0;
  
  // Calculate the revenue share amount
  const revenueShareAmount = (estimatedValue * (revenueShare / 100));
  
  // Handle form submission
  const handleSubmitForm = (values: z.infer<typeof certificationLoanSchema>) => {
    setIsSubmitting(true);
    
    try {
      // In a production environment, this would call an API endpoint
      const application: CertificationLoanApplication = {
        ...values,
        id: Date.now(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        certificationCost,
        estimatedCompletionDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      };
      
      // Call onSubmit callback if provided
      if (onSubmit) {
        onSubmit(application);
      }
      
      // Show success toast
      toast({
        title: "Application Submitted",
        description: "Your certification loan application has been submitted. We'll review it shortly.",
      });
      
      // Reset form
      form.reset();
    } catch (error) {
      console.error("Error submitting certification loan application:", error);
      toast({
        title: "Submission Error",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-muted/30 border border-primary/10 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Info className="h-5 w-5 text-primary" />
          <h3 className="font-medium">Certification Loan Program</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Our certification loan program covers the upfront costs of professional gemstone certification.
          In exchange, you agree to a revenue share percentage of the certified NFT value. Once your revenue share is paid, 
          you can retrieve your physical gemstone or trade the NFT freely in the marketplace.
        </p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmitForm)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left column - Gemstone details */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium tracking-tight">Gemstone Details</h3>
              
              <FormField
                control={form.control}
                name="gemstoneType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gemstone Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gemstone type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="diamond">Diamond</SelectItem>
                        <SelectItem value="sapphire">Sapphire</SelectItem>
                        <SelectItem value="ruby">Ruby</SelectItem>
                        <SelectItem value="emerald">Emerald</SelectItem>
                        <SelectItem value="alexandrite">Alexandrite</SelectItem>
                        <SelectItem value="paraiba">Paraiba Tourmaline</SelectItem>
                        <SelectItem value="spinel">Spinel</SelectItem>
                        <SelectItem value="garnet">Garnet</SelectItem>
                        <SelectItem value="tourmaline">Tourmaline</SelectItem>
                        <SelectItem value="tanzanite">Tanzanite</SelectItem>
                        <SelectItem value="opal">Opal</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Carat Weight *</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" min="0.01" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the weight of your gemstone in carats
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
                    <FormLabel>Description *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Please describe your gemstone's appearance, color, clarity, and any known history..."
                        className="resize-none h-24"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="estimatedValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Value (USD) *</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" step="1" {...field} />
                    </FormControl>
                    <FormDescription>
                      Your best estimate of the gemstone's current market value
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="certificationLab"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Certification Lab *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select certification lab" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="gia">GIA - Gemological Institute of America</SelectItem>
                        <SelectItem value="igi">IGI - International Gemological Institute</SelectItem>
                        <SelectItem value="ags">AGS - American Gem Society</SelectItem>
                        <SelectItem value="grs">GRS - Gem Research Swiss</SelectItem>
                        <SelectItem value="agl">AGL - American Gemological Laboratories</SelectItem>
                        <SelectItem value="other">Other Laboratory</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* Right column - Contact info and revenue share */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium tracking-tight">Contact & Revenue Share</h3>
              
              <FormField
                control={form.control}
                name="shippingAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shipping Address *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Enter your full shipping address for gemstone return after certification..."
                        className="resize-none h-20"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This address will be used to return your physical gemstone if requested
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number *</FormLabel>
                    <FormControl>
                      <Input placeholder="+1 (555) 123-4567" {...field} />
                    </FormControl>
                    <FormDescription>
                      For shipping updates and certification notifications
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="revenueShare"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Revenue Share (%) *</FormLabel>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Lower share rate (5%)</span>
                        <span>Higher share rate (50%)</span>
                      </div>
                      <FormControl>
                        <Slider 
                          defaultValue={[field.value]} 
                          min={5} 
                          max={50} 
                          step={1} 
                          onValueChange={(values) => field.onChange(values[0])}
                        />
                      </FormControl>
                      <div className="flex justify-between items-center">
                        <FormDescription>
                          Higher % = faster approval, quicker processing
                        </FormDescription>
                        <PremiumBadge variant="premium">
                          {field.value}%
                        </PremiumBadge>
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Separator className="my-2" />
              
              {/* Summary of terms */}
              <Card className="bg-muted/30 border-primary/10 mt-8">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Certification Loan Summary</CardTitle>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Certification Cost:</span>
                      <span className="font-medium">${certificationCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Gemstone Value:</span>
                      <span className="font-medium">${estimatedValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Your Revenue Share:</span>
                      <span className="font-medium">{revenueShare}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Platform's Share Amount:</span>
                      <span className="font-medium text-primary">${revenueShareAmount.toLocaleString()}</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Processing Time:</span>
                      <span className="font-medium">10-14 days</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground pt-0">
                  Note: You can reclaim your physical gemstone after your revenue share obligation is satisfied.
                </CardFooter>
              </Card>
            </div>
          </div>
          
          <div className="flex justify-end space-x-4">
            <Button variant="outline" type="button" onClick={() => form.reset()}>
              Reset Form
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Apply for Certification Loan"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}