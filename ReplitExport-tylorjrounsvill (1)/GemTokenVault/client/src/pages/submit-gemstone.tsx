import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { gemstoneSubmissionSchema } from "@shared/schema";
import { z } from "zod";
import { 
  Gem, 
  Upload, 
  Camera, 
  Sparkles, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Shield,
  Award,
  Zap,
  ArrowLeft,
  Eye,
  RotateCcw,
  Bot
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

type GemstoneForm = z.infer<typeof gemstoneSubmissionSchema>;

interface GradingResult {
  aiGradeOverall: string;
  aiGradeColor: number;
  aiGradeClarity: number;
  aiGradeCut: number;
  aiAuthenticityScore: number;
  aiEstimatedValue: string;
  aiCertified: boolean;
  aiGradingDate: string;
}

export default function SubmitGemstone() {
  const [currentStep, setCurrentStep] = useState<'form' | 'grading' | 'results'>('form');
  const [submittedGemstone, setSubmittedGemstone] = useState<any>(null);
  const [gradingProgress, setGradingProgress] = useState(0);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const form = useForm<GemstoneForm>({
    resolver: zodResolver(gemstoneSubmissionSchema),
    defaultValues: {
      name: "",
      type: "",
      weight: "",
      color: "",
      clarity: "",
      cut: "",
      origin: "",
      description: "",
      imageUrl: "",
    },
  });

  const submitGemstone = useMutation({
    mutationFn: async (data: GemstoneForm) => {
      const response = await fetch("/api/gemstones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Submission failed");
      }
      
      return response.json();
    },
    onSuccess: (gemstone) => {
      setSubmittedGemstone(gemstone);
      setCurrentStep('grading');
      startGradingProcess(gemstone.id);
    },
    onError: (error: any) => {
      toast({
        title: "Submission failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const gradeGemstone = useMutation({
    mutationFn: async (gemstoneId: number) => {
      const response = await fetch(`/api/gemstones/${gemstoneId}/grade`, {
        method: "POST",
        credentials: "include",
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Grading failed");
      }
      
      return response.json();
    },
    onSuccess: (gradedGemstone) => {
      setSubmittedGemstone(gradedGemstone);
      setCurrentStep('results');
      queryClient.invalidateQueries({ queryKey: ["/api/gemstones"] });
      toast({
        title: "AI Grading Complete!",
        description: `Your ${gradedGemstone.name} has been authenticated and graded.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Grading failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const startGradingProcess = (gemstoneId: number) => {
    setGradingProgress(0);
    
    // Simulate AI processing with progress updates
    const progressInterval = setInterval(() => {
      setGradingProgress((prev) => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          // Trigger actual grading after progress completes
          setTimeout(() => gradeGemstone.mutate(gemstoneId), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  const onSubmit = (data: GemstoneForm) => {
    submitGemstone.mutate(data);
  };

  const resetForm = () => {
    setCurrentStep('form');
    setSubmittedGemstone(null);
    setGradingProgress(0);
    form.reset();
  };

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

  const gemstoneTypes = [
    "Diamond", "Ruby", "Sapphire", "Emerald", "Topaz", "Amethyst", 
    "Garnet", "Pearl", "Opal", "Turquoise", "Aquamarine", "Citrine"
  ];

  const clarityOptions = [
    "Flawless (FL)", "Internally Flawless (IF)", "Very Very Slightly Included (VVS1)", 
    "Very Very Slightly Included (VVS2)", "Very Slightly Included (VS1)", 
    "Very Slightly Included (VS2)", "Slightly Included (SI1)", "Slightly Included (SI2)",
    "Included (I1)", "Included (I2)", "Included (I3)"
  ];

  const cutOptions = [
    "Excellent", "Very Good", "Good", "Fair", "Poor"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-emerald-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-yellow-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-blue-400" size="md" delay={2} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            AI Gemstone Authentication
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Submit your gemstone for professional AI-powered authentication and grading
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {currentStep === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-effect border-white/20 bg-black/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Gem className="w-6 h-6 mr-2 text-yellow-400" />
                    Gemstone Details
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Provide detailed information about your gemstone for accurate AI analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Gemstone Name</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="e.g., Blue Sapphire"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="type"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Gemstone Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue placeholder="Select gemstone type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {gemstoneTypes.map((type) => (
                                    <SelectItem key={type} value={type}>
                                      {type}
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
                          name="weight"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Weight (Carats)</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="e.g., 2.5"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="color"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Color</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="e.g., Deep Blue"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="clarity"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Clarity Grade</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue placeholder="Select clarity grade" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {clarityOptions.map((clarity) => (
                                    <SelectItem key={clarity} value={clarity}>
                                      {clarity}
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
                          name="cut"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Cut Quality</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                    <SelectValue placeholder="Select cut quality" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {cutOptions.map((cut) => (
                                    <SelectItem key={cut} value={cut}>
                                      {cut}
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
                          name="origin"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Origin (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="e.g., Ceylon, Burma"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="imageUrl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Image URL (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="url"
                                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                                  placeholder="https://example.com/gemstone.jpg"
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Provide a high-quality image URL for better AI analysis
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Description (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 min-h-[100px]"
                                placeholder="Describe any unique characteristics, history, or special features..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-yellow-400 text-slate-900 hover:bg-yellow-500 font-semibold py-3"
                        disabled={submitGemstone.isPending}
                      >
                        {submitGemstone.isPending ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 mr-2"
                          >
                            <Sparkles className="w-5 h-5" />
                          </motion.div>
                        ) : (
                          <Upload className="w-5 h-5 mr-2" />
                        )}
                        {submitGemstone.isPending ? "Submitting..." : "Submit for AI Authentication"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 'grading' && (
            <motion.div
              key="grading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-effect border-white/20 bg-black/20 text-center">
                <CardContent className="p-12">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 360],
                    }}
                    transition={{
                      scale: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotate: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }
                    }}
                    className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center"
                  >
                    <Bot className="w-12 h-12 text-slate-900" />
                  </motion.div>

                  <h2 className="text-3xl font-bold text-white mb-4">
                    AI Authentication in Progress
                  </h2>
                  <p className="text-slate-400 mb-8 text-lg">
                    Our advanced AI is analyzing your {submittedGemstone?.name}...
                  </p>

                  <div className="max-w-md mx-auto mb-8">
                    <Progress value={gradingProgress} className="h-2 mb-2" />
                    <p className="text-sm text-slate-400">
                      {Math.round(gradingProgress)}% Complete
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <Sparkles className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                      <p className="text-slate-400">Authenticity</p>
                    </div>
                    <div className="text-center">
                      <Eye className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-slate-400">Visual Analysis</p>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                      <p className="text-slate-400">Grading</p>
                    </div>
                    <div className="text-center">
                      <Shield className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-slate-400">Certification</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 'results' && submittedGemstone && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Success Header */}
              <Card className="glass-effect border-green-500/30 bg-green-500/10">
                <CardContent className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Authentication Complete!
                  </h2>
                  <p className="text-slate-400">
                    Your {submittedGemstone.name} has been successfully analyzed and graded
                  </p>
                </CardContent>
              </Card>

              {/* Grading Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Overall Grade */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Award className="w-5 h-5 mr-2 text-yellow-400" />
                      Overall Grade
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-yellow-400 mb-2">
                        {submittedGemstone.aiGradeOverall}
                      </div>
                      <Badge variant={submittedGemstone.aiCertified ? "default" : "secondary"} 
                             className={submittedGemstone.aiCertified ? "bg-green-600" : ""}>
                        {submittedGemstone.aiCertified ? "Certified Authentic" : "Not Certified"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Estimated Value */}
                <Card className="glass-effect border-white/20 bg-black/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-emerald-400" />
                      Estimated Value
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-emerald-400 mb-2">
                        {submittedGemstone.aiEstimatedValue}
                      </div>
                      <p className="text-slate-400 text-sm">
                        {submittedGemstone.aiAuthenticityScore}% Authenticity Score
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Grades */}
              <Card className="glass-effect border-white/20 bg-black/20">
                <CardHeader>
                  <CardTitle className="text-white">Detailed Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400 mb-1">
                        {submittedGemstone.aiGradeColor}/10
                      </div>
                      <p className="text-slate-400">Color Quality</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">
                        {submittedGemstone.aiGradeClarity}/10
                      </div>
                      <p className="text-slate-400">Clarity Grade</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400 mb-1">
                        {submittedGemstone.aiGradeCut}/10
                      </div>
                      <p className="text-slate-400">Cut Quality</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => navigate("/dashboard")}
                >
                  <Gem className="w-4 h-4 mr-2" />
                  View in Portfolio
                </Button>
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={resetForm}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Submit Another Gemstone
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}