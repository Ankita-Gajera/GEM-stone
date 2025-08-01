import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FloatingGemstone } from "@/components/ui/floating-gemstone";
import { 
  Gem, 
  Shield, 
  Coins, 
  Tag, 
  Bot,
  Store,
  Palette,
  DollarSign,
  Gamepad2,
  Play,
  Rocket,
  Twitter,
  MessageCircle,
  Send,
  FileText
} from "lucide-react";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const features = [
    {
      icon: Bot,
      title: "AI-Powered Grading",
      description: "Advanced artificial intelligence analyzes your gemstones with precision, providing detailed grading reports and authenticity verification.",
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/20"
    },
    {
      icon: Tag,
      title: "NFT Minting",
      description: "Transform your authenticated gemstones into unique NFTs, backed by real physical assets and secured on the blockchain.",
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/20"
    },
    {
      icon: Store,
      title: "Global Marketplace",
      description: "Trade your gemstone NFTs in a secure, global marketplace with live auctions and instant transactions.",
      color: "text-purple-400",
      bgColor: "bg-purple-400/20"
    },
    {
      icon: Palette,
      title: "3D Jewelry Designer",
      description: "Design custom jewelry with your gemstones using our advanced 3D modeling tools and AR preview technology.",
      color: "text-pink-400",
      bgColor: "bg-pink-400/20"
    },
    {
      icon: DollarSign,
      title: "NFT-Backed Loans",
      description: "Access instant liquidity by using your gemstone NFTs as collateral for secure, transparent loans.",
      color: "text-blue-400",
      bgColor: "bg-blue-400/20"
    },
    {
      icon: Gamepad2,
      title: "Gaming & Rewards",
      description: "Participate in exclusive games, earn rewards, and compete for rare NFTs including our $100,000 gemstone collection.",
      color: "text-red-400",
      bgColor: "bg-red-400/20"
    }
  ];

  const stats = [
    { value: "50K+", label: "Gemstones Authenticated", color: "text-yellow-400" },
    { value: "$25M+", label: "Total Value Locked", color: "text-emerald-400" },
    { value: "12K+", label: "Active Collectors", color: "text-yellow-400" },
    { value: "99.9%", label: "Authentication Accuracy", color: "text-emerald-400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Gem className="text-yellow-400 w-8 h-8 mr-3" />
              <span className="text-xl font-bold">Classified Rare GemVerse</span>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-8">
              {["Marketplace", "Academy", "Auction", "Portfolio"].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-white hover:text-yellow-400 transition-colors duration-300"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-500 font-semibold">
                Connect Wallet
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Floating Gemstones Background */}
        <FloatingGemstone className="top-20 left-10" color="text-emerald-400" size="lg" />
        <FloatingGemstone className="top-40 right-20" color="text-yellow-400" size="md" delay={1} />
        <FloatingGemstone className="bottom-40 left-20" color="text-blue-400" size="lg" delay={2} />
        <FloatingGemstone className="bottom-20 right-10" color="text-purple-400" size="lg" delay={0.5} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            {/* Animated Gemstone Logo */}
            <motion.div
              variants={itemVariants}
              className="inline-block mb-6"
            >
              <div className="w-32 h-32 mx-auto mb-8 relative">
                <motion.div
                  className="w-full h-full rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 gemstone-glow"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 360]
                  }}
                  transition={{
                    scale: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    rotate: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    }
                  }}
                >
                  <Gem className="w-16 h-16 text-white absolute inset-0 m-auto" />
                </motion.div>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-white">Luxury</span>
              <span className="gold-shimmer bg-clip-text text-transparent ml-4">Gemstone</span>
              <br />
              <span className="text-emerald-400">NFTs</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Discover the future of authenticated luxury. Transform your precious gemstones into{" "}
              <span className="text-yellow-400 font-semibold">asset-backed NFTs</span>{" "}
              with AI-powered grading and blockchain security.
            </motion.p>

            {/* Feature Highlights */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-6 mb-12"
            >
              {[
                { icon: Tag, text: "AI Authentication", color: "text-yellow-400" },
                { icon: Shield, text: "Blockchain Secured", color: "text-emerald-400" },
                { icon: Coins, text: "Asset-Backed Value", color: "text-yellow-400" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.text}
                  className="flex items-center glass-effect px-4 py-2 rounded-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className={`${feature.color} w-5 h-5 mr-2`} />
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to Action */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-500 luxury-shadow"
                size="lg"
                onClick={() => window.location.href = "/auth"}
              >
                <Rocket className="w-5 h-5 mr-2" />
                Get Started
              </Button>
              <Button
                variant="outline"
                className="glass-effect border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20"
                size="lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Revolutionary Features</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Experience the complete ecosystem for luxury gemstone authentication, trading, and investment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass-effect p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`${feature.color} w-8 h-8`} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`text-4xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <Gem className="text-yellow-400 w-8 h-8 mr-3" />
                <span className="text-xl font-bold">Classified Rare GemVerse</span>
              </div>
              <p className="text-slate-400 mb-4">
                The premier platform for luxury gemstone authentication and NFT trading, powered by AI and secured by blockchain technology.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors">
                  <Send className="w-6 h-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors">
                  <FileText className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Marketplace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Academy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auctions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Classified Rare GemVerse. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
