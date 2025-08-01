import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft,
  BookOpen,
  Video,
  Award,
  Clock,
  Users,
  Star,
  Play,
  CheckCircle,
  Lock,
  Search,
  Filter,
  GraduationCap,
  Lightbulb,
  TrendingUp,
  Shield,
  Gem,
  Palette,
  Calculator,
  Globe,
  FileText,
  Headphones
} from "lucide-react";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { useLocation } from "wouter";
import { getQueryFn } from "@/lib/queryClient";

interface Course {
  id: number;
  title: string;
  description: string;
  category: "gemology" | "blockchain" | "investing" | "design" | "trading";
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: number; // in minutes
  lessons: number;
  rating: number;
  students: number;
  instructor: string;
  price: "free" | "premium";
  thumbnail: string;
  completed: boolean;
  progress: number;
  locked: boolean;
}

interface Article {
  id: number;
  title: string;
  category: string;
  readTime: number;
  author: string;
  publishDate: string;
  excerpt: string;
  featured: boolean;
  tags: string[];
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function Academy() {
  const [activeTab, setActiveTab] = useState("courses");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  
  const [, navigate] = useLocation();

  // Check authentication
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  // Mock courses data
  const courses: Course[] = [
    {
      id: 1,
      title: "Gemstone Fundamentals",
      description: "Learn the basics of gemstone identification, properties, and classification systems.",
      category: "gemology",
      difficulty: "beginner",
      duration: 120,
      lessons: 8,
      rating: 4.8,
      students: 2456,
      instructor: "Dr. Sarah Chen",
      price: "free",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      completed: true,
      progress: 100,
      locked: false
    },
    {
      id: 2,
      title: "Blockchain for Beginners",
      description: "Understand blockchain technology, NFTs, and how they apply to digital assets.",
      category: "blockchain",
      difficulty: "beginner",
      duration: 90,
      lessons: 6,
      rating: 4.6,
      students: 1876,
      instructor: "Alex Rodriguez",
      price: "free",
      thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
      completed: false,
      progress: 33,
      locked: false
    },
    {
      id: 3,
      title: "Advanced Gemstone Grading",
      description: "Master professional grading techniques using industry-standard methods.",
      category: "gemology",
      difficulty: "advanced",
      duration: 180,
      lessons: 12,
      rating: 4.9,
      students: 543,
      instructor: "Prof. Michael Stone",
      price: "premium",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      completed: false,
      progress: 0,
      locked: true
    },
    {
      id: 4,
      title: "Investment Strategies for Rare Gems",
      description: "Learn how to evaluate, invest in, and trade rare gemstones profitably.",
      category: "investing",
      difficulty: "intermediate",
      duration: 150,
      lessons: 10,
      rating: 4.7,
      students: 892,
      instructor: "Emma Williams",
      price: "premium",
      thumbnail: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400",
      completed: false,
      progress: 0,
      locked: false
    },
    {
      id: 5,
      title: "3D Jewelry Design Mastery",
      description: "Create stunning jewelry designs using professional 3D modeling techniques.",
      category: "design",
      difficulty: "intermediate",
      duration: 240,
      lessons: 15,
      rating: 4.8,
      students: 1234,
      instructor: "Lisa Thompson",
      price: "premium",
      thumbnail: "https://images.unsplash.com/photo-1615655406736-3daa026aae58?w=400",
      completed: false,
      progress: 20,
      locked: false
    },
    {
      id: 6,
      title: "NFT Marketplace Trading",
      description: "Master the art of buying, selling, and trading NFTs on various marketplaces.",
      category: "trading",
      difficulty: "intermediate",
      duration: 135,
      lessons: 9,
      rating: 4.5,
      students: 756,
      instructor: "James Park",
      price: "free",
      thumbnail: "https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=400",
      completed: false,
      progress: 0,
      locked: false
    }
  ];

  // Mock articles data
  const articles: Article[] = [
    {
      id: 1,
      title: "The Complete Guide to Diamond Grading",
      category: "Gemology",
      readTime: 12,
      author: "Dr. Sarah Chen",
      publishDate: "2024-01-15",
      excerpt: "Understanding the 4 Cs and advanced diamond grading techniques used by professionals worldwide.",
      featured: true,
      tags: ["diamonds", "grading", "certification"]
    },
    {
      id: 2,
      title: "NFT Royalties: A Creator's Guide",
      category: "Blockchain",
      readTime: 8,
      author: "Alex Rodriguez",
      publishDate: "2024-01-12",
      excerpt: "How to set up and maximize royalty earnings from your NFT collections.",
      featured: false,
      tags: ["nft", "royalties", "creators"]
    },
    {
      id: 3,
      title: "Market Trends: Colored Gemstones in 2024",
      category: "Investing",
      readTime: 15,
      author: "Emma Williams",
      publishDate: "2024-01-10",
      excerpt: "Analysis of current market trends and future predictions for colored gemstone investments.",
      featured: true,
      tags: ["market-trends", "colored-gems", "investment"]
    },
    {
      id: 4,
      title: "3D Printing in Jewelry Manufacturing",
      category: "Design",
      readTime: 10,
      author: "Lisa Thompson",
      publishDate: "2024-01-08",
      excerpt: "How 3D printing technology is revolutionizing custom jewelry production.",
      featured: false,
      tags: ["3d-printing", "jewelry", "manufacturing"]
    },
    {
      id: 5,
      title: "Smart Contract Security for NFTs",
      category: "Blockchain",
      readTime: 18,
      author: "Security Team",
      publishDate: "2024-01-05",
      excerpt: "Essential security practices for NFT smart contracts and marketplace interactions.",
      featured: false,
      tags: ["security", "smart-contracts", "nft"]
    }
  ];

  // Mock quiz questions
  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "What are the 4 Cs used in diamond grading?",
      options: ["Cut, Color, Clarity, Carat", "Cut, Clarity, Cost, Certificate", "Color, Clarity, Carat, Certificate", "Cut, Color, Cost, Carat"],
      correctAnswer: 0,
      explanation: "The 4 Cs are Cut, Color, Clarity, and Carat weight - the universal standard for evaluating diamond quality."
    },
    {
      id: 2,
      question: "What does NFT stand for?",
      options: ["New Financial Token", "Non-Fungible Token", "Network File Transfer", "National Finance Technology"],
      correctAnswer: 1,
      explanation: "NFT stands for Non-Fungible Token, representing unique digital assets on a blockchain."
    },
    {
      id: 3,
      question: "Which gemstone is the hardest on the Mohs scale?",
      options: ["Ruby", "Sapphire", "Diamond", "Emerald"],
      correctAnswer: 2,
      explanation: "Diamond is the hardest natural substance with a Mohs hardness rating of 10."
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = searchQuery === "" || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || course.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-600";
      case "intermediate": return "bg-yellow-600";
      case "advanced": return "bg-red-600";
      default: return "bg-slate-600";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "gemology": return Gem;
      case "blockchain": return Shield;
      case "investing": return TrendingUp;
      case "design": return Palette;
      case "trading": return Calculator;
      default: return BookOpen;
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === quizQuestions[index].correctAnswer) {
        correct++;
      }
    });
    return (correct / quizQuestions.length) * 100;
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 text-yellow-400"
        >
          <GraduationCap className="w-8 h-8" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Floating Gemstones Background */}
      <FloatingGemstone className="top-20 left-20" color="text-blue-400" size="md" />
      <FloatingGemstone className="top-40 right-20" color="text-emerald-400" size="sm" delay={1} />
      <FloatingGemstone className="bottom-40 left-10" color="text-purple-400" size="md" delay={2} />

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
            GemVerse Academy
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Master gemology, blockchain technology, and digital asset trading with expert-led courses
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/20 border border-white/20">
            <TabsTrigger value="courses" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="articles" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <FileText className="w-4 h-4 mr-2" />
              Articles
            </TabsTrigger>
            <TabsTrigger value="quiz" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Lightbulb className="w-4 h-4 mr-2" />
              Quiz
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Award className="w-4 h-4 mr-2" />
              Certificates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            {/* Filters */}
            <Card className="glass-effect border-white/20 bg-black/20">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-white/10 border-white/20 text-white"
                    />
                  </div>
                  
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
                  >
                    <option value="all">All Categories</option>
                    <option value="gemology">Gemology</option>
                    <option value="blockchain">Blockchain</option>
                    <option value="investing">Investing</option>
                    <option value="design">Design</option>
                    <option value="trading">Trading</option>
                  </select>

                  <select 
                    value={selectedDifficulty} 
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
                  >
                    <option value="all">All Levels</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>

                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => {
                const CategoryIcon = getCategoryIcon(course.category);
                
                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className={`glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      course.locked ? "opacity-60" : ""
                    }`}>
                      {course.locked && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                          <div className="text-center">
                            <Lock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <p className="text-slate-400 text-sm">Complete prerequisites</p>
                          </div>
                        </div>
                      )}

                      <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                        <CategoryIcon className="w-12 h-12 text-blue-400" />
                      </div>

                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-white line-clamp-2">{course.title}</h3>
                          {course.price === "premium" && (
                            <Badge className="bg-yellow-600 text-white ml-2">Premium</Badge>
                          )}
                        </div>

                        <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                          {course.description}
                        </p>

                        <div className="flex items-center space-x-2 mb-3">
                          <Badge variant="secondary" className={`${getDifficultyColor(course.difficulty)} text-white`}>
                            {course.difficulty}
                          </Badge>
                          <span className="text-slate-400 text-sm">{course.lessons} lessons</span>
                          <span className="text-slate-400 text-sm">{course.duration}min</span>
                        </div>

                        <div className="flex items-center space-x-4 mb-3 text-sm text-slate-400">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 mr-1" />
                            {course.rating}
                          </div>
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {course.students.toLocaleString()}
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-slate-400 text-sm mb-1">by {course.instructor}</p>
                        </div>

                        {course.progress > 0 && (
                          <div className="mb-3">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                          </div>
                        )}

                        <Button 
                          className={`w-full ${
                            course.completed 
                              ? "bg-green-600 hover:bg-green-700" 
                              : course.progress > 0 
                                ? "bg-blue-600 hover:bg-blue-700" 
                                : "bg-slate-600 hover:bg-slate-700"
                          }`}
                          disabled={course.locked}
                        >
                          {course.completed ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Completed
                            </>
                          ) : course.progress > 0 ? (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Continue
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Start Course
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="articles" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className={`glass-effect border-white/20 bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer ${
                    article.featured ? "border-yellow-500/30 bg-yellow-500/5" : ""
                  }`}>
                    {article.featured && (
                      <div className="bg-yellow-500 text-slate-900 px-3 py-1 text-sm font-semibold">
                        Featured Article
                      </div>
                    )}
                    
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <Badge variant="secondary" className="bg-blue-600 text-white">
                          {article.category}
                        </Badge>
                        <div className="flex items-center text-slate-400 text-sm">
                          <Clock className="w-3 h-3 mr-1" />
                          {article.readTime} min read
                        </div>
                      </div>

                      <h3 className="font-semibold text-white mb-2 line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {article.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs border-slate-600 text-slate-400">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="text-slate-400 text-sm">
                          by {article.author} • {article.publishDate}
                        </div>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Read
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quiz" className="space-y-6">
            <Card className="glass-effect border-white/20 bg-black/20 max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Lightbulb className="w-6 h-6 mr-2 text-yellow-400" />
                  Gemstone Knowledge Quiz
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Test your knowledge and earn certificates
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!showResults ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">
                        Question {currentQuestion + 1} of {quizQuestions.length}
                      </span>
                      <Progress 
                        value={((currentQuestion + 1) / quizQuestions.length) * 100} 
                        className="w-32 h-2"
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-white">
                        {quizQuestions[currentQuestion].question}
                      </h3>

                      <div className="space-y-3">
                        {quizQuestions[currentQuestion].options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className={`w-full justify-start text-left border-white/20 ${
                              selectedAnswers[currentQuestion] === index 
                                ? "bg-blue-600 border-blue-600 text-white" 
                                : "text-white hover:bg-white/10"
                            }`}
                            onClick={() => handleQuizAnswer(index)}
                          >
                            {option}
                          </Button>
                        ))}
                      </div>

                      <div className="flex justify-end">
                        <Button
                          onClick={nextQuestion}
                          disabled={selectedAnswers[currentQuestion] === undefined}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {currentQuestion === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question"}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Award className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-white">
                      Quiz Completed!
                    </h3>

                    <div className="bg-slate-800/50 rounded-lg p-6">
                      <div className="text-3xl font-bold text-yellow-400 mb-2">
                        {calculateScore()}%
                      </div>
                      <div className="text-slate-400">
                        You scored {selectedAnswers.filter((answer, index) => answer === quizQuestions[index].correctAnswer).length} out of {quizQuestions.length} questions correctly
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button
                        onClick={() => {
                          setCurrentQuestion(0);
                          setSelectedAnswers([]);
                          setShowResults(false);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 mr-2"
                      >
                        Retake Quiz
                      </Button>
                      {calculateScore() >= 80 && (
                        <Button className="bg-green-600 hover:bg-green-700">
                          Claim Certificate
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-effect border-emerald-500/30 bg-emerald-500/10">
                <CardContent className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Award className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Gemstone Fundamentals
                  </h3>
                  <p className="text-slate-400 mb-4">
                    Completed on January 15, 2024
                  </p>
                  <Badge className="bg-emerald-600 text-white mb-4">
                    Verified Certificate
                  </Badge>
                  <div className="flex space-x-2 justify-center">
                    <Button size="sm" variant="outline" className="border-white/20 text-white">
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white">
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20 bg-black/20">
                <CardContent className="p-6 text-center">
                  <Lock className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-400 mb-2">
                    Blockchain Mastery
                  </h3>
                  <p className="text-slate-400 mb-4">
                    Complete the blockchain course to unlock
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Start Course
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}