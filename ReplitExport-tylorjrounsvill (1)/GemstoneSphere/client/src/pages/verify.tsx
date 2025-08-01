import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Upload, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import type { VerificationRequest } from "@shared/schema";

const verificationSchema = z.object({
  gemstoneType: z.string().min(1, "Please select a gemstone type"),
  estimatedCarats: z.coerce.number().min(0.1, "Carat weight must be at least 0.1").max(50, "Carat weight must be less than 50"),
});

type VerificationFormData = z.infer<typeof verificationSchema>;

export default function Verify() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: verificationRequests } = useQuery<VerificationRequest[]>({
    queryKey: ["/api/users", user?.id, "verifications"],
    enabled: !!user,
  });

  const form = useForm<VerificationFormData>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      gemstoneType: "",
      estimatedCarats: 0,
    },
  });

  const verificationMutation = useMutation({
    mutationFn: async (data: VerificationFormData) => {
      if (!user) throw new Error("Must be logged in");
      if (selectedFiles.length === 0) throw new Error("Please upload at least one image");

      const formData = new FormData();
      formData.append("userId", user.id.toString());
      formData.append("gemstoneType", data.gemstoneType);
      formData.append("estimatedCarats", data.estimatedCarats.toString());
      
      selectedFiles.forEach((file) => {
        formData.append("images", file);
      });

      const response = await fetch("/api/verifications", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Verification request failed");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Verification started",
        description: "Your gemstone is being analyzed by our AI system",
      });
      form.reset();
      setSelectedFiles([]);
    },
    onError: (error: any) => {
      toast({
        title: "Verification failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files).filter(file => 
        file.type.startsWith("image/")
      );
      setSelectedFiles(prev => [...prev, ...files].slice(0, 5));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files].slice(0, 5));
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: VerificationFormData) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to verify gemstones",
        variant: "destructive",
      });
      return;
    }
    verificationMutation.mutate(data);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Verification Form */}
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">AI-Powered Gemstone Verification</h1>
              <p className="text-gray-600">
                Our advanced AI system analyzes your gemstone's characteristics to provide accurate authentication and grading.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Start Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Label htmlFor="gemstoneType">Gemstone Type</Label>
                    <Select onValueChange={(value) => form.setValue("gemstoneType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gemstone type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="diamond">Diamond</SelectItem>
                        <SelectItem value="ruby">Ruby</SelectItem>
                        <SelectItem value="emerald">Emerald</SelectItem>
                        <SelectItem value="sapphire">Sapphire</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.gemstoneType && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.gemstoneType.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="estimatedCarats">Estimated Carat Weight</Label>
                    <Input
                      {...form.register("estimatedCarats")}
                      type="number"
                      step="0.01"
                      placeholder="2.50"
                    />
                    {form.formState.errors.estimatedCarats && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.estimatedCarats.message}</p>
                    )}
                  </div>

                  <div>
                    <Label>Upload Images</Label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
                        dragActive ? "border-primary bg-primary/5" : "border-gray-300 hover:border-primary"
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById("file-input")?.click()}
                    >
                      <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                      <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB (max 5 files)</p>
                      <input
                        id="file-input"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>

                    {selectedFiles.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Selected files:</p>
                        <div className="space-y-2">
                          {selectedFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                              <span className="text-sm text-gray-600">{file.name}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(index)}
                              >
                                Remove
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={verificationMutation.isPending || !user}
                  >
                    {verificationMutation.isPending ? "Starting Verification..." : "Start AI Verification ($50 fee)"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Process Steps and History */}
          <div className="mt-10 lg:mt-0">
            {/* Process Steps */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Verification Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                      1
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Upload Images</h4>
                      <p className="text-gray-600 text-sm">Submit high-quality photos from multiple angles</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                      2
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">AI Analysis</h4>
                      <p className="text-gray-600 text-sm">Algorithms analyze color, clarity, cut, and carat weight</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                      3
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">NFT Minting</h4>
                      <p className="text-gray-600 text-sm">Receive authenticated NFT certificate and vault storage</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Verification History */}
            {user && verificationRequests && verificationRequests.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Your Verification History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {verificationRequests.map((request) => (
                      <div key={request.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold capitalize">
                            {request.gemstoneType} - {request.estimatedCarats} carats
                          </h4>
                          <div className="flex items-center">
                            {getStatusIcon(request.status)}
                            <span className="ml-2 text-sm capitalize">{request.status}</span>
                          </div>
                        </div>
                        {request.status === "processing" && (
                          <Progress value={60} className="mb-2" />
                        )}
                        {request.aiScore && (
                          <p className="text-sm text-gray-600">
                            AI Confidence Score: <span className="font-medium text-primary">{request.aiScore}%</span>
                          </p>
                        )}
                        <p className="text-xs text-gray-500">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
