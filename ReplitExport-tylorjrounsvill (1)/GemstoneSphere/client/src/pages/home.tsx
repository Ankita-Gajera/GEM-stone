import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { GemstoneCard } from "@/components/gemstone/gemstone-card";
import { StatsCard } from "@/components/ui/stats-card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Shield, Zap, Database, DollarSign, Package, TrendingUp, Users } from "lucide-react";
import type { Gemstone } from "@shared/schema";

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: featuredGemstones, isLoading: gemstonesLoading } = useQuery<Gemstone[]>({
    queryKey: ["/api/gemstones", { listed: true }],
    queryFn: async () => {
      const response = await fetch("/api/gemstones?listed=true");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI-Verified Gemstone
              <span className="text-primary"> NFT Marketplace</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Authenticate, tokenize, and trade precious gemstones with blockchain technology.
              Secure vault storage with NFT certificates backed by AI verification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/verify">Verify Your Gemstone</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900"
                asChild
              >
                <Link href="/marketplace">Browse Marketplace</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {statsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-8 bg-gray-200 rounded shimmer"></div>
                  <div className="h-4 bg-gray-200 rounded shimmer"></div>
                </div>
              ))
            ) : (
              <>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stats?.verified || 0}</div>
                  <div className="text-sm text-gray-500">Verified Gemstones</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stats?.nfts || 0}</div>
                  <div className="text-sm text-gray-500">NFTs Minted</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stats?.volume || 0} ETH</div>
                  <div className="text-sm text-gray-500">Trading Volume</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stats?.users || 0}</div>
                  <div className="text-sm text-gray-500">Active Users</div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Featured Gemstones */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Gemstones</h2>
              <p className="text-gray-600">Discover authenticated gemstones available for purchase</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/marketplace">View All Gemstones</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {gemstonesLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200">
                    <div className="h-48 bg-gray-200 rounded-t-xl shimmer"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-5 bg-gray-200 rounded shimmer"></div>
                      <div className="h-4 bg-gray-200 rounded shimmer"></div>
                      <div className="h-8 bg-gray-200 rounded shimmer"></div>
                    </div>
                  </div>
                ))
              : featuredGemstones?.slice(0, 4).map((gemstone) => (
                  <GemstoneCard key={gemstone.id} gemstone={gemstone} showActions={false} />
                ))}
          </div>
        </div>
      </section>

      {/* AI Verification Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">AI-Powered Gemstone Verification</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our advanced AI system analyzes your gemstone's characteristics using machine learning
                to provide accurate authentication and grading before minting your NFT certificate.
              </p>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                    1
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">Upload Images</h4>
                    <p className="text-gray-600">Submit high-quality photos of your gemstone from multiple angles</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                    2
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">AI Analysis</h4>
                    <p className="text-gray-600">Advanced algorithms analyze color, clarity, cut, and carat weight</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                    3
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">NFT Minting</h4>
                    <p className="text-gray-600">Receive your authenticated NFT certificate and vault storage</p>
                  </div>
                </div>
              </div>

              <Button className="mt-8" asChild>
                <Link href="/verify">Start Verification</Link>
              </Button>
            </div>

            <div className="mt-10 lg:mt-0">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Why Choose GemVault?</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Shield className="w-6 h-6 text-primary mr-3" />
                    <span>Bank-grade security and insurance</span>
                  </div>
                  <div className="flex items-center">
                    <Zap className="w-6 h-6 text-primary mr-3" />
                    <span>Instant AI verification results</span>
                  </div>
                  <div className="flex items-center">
                    <Database className="w-6 h-6 text-primary mr-3" />
                    <span>Secure blockchain NFT certificates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vault Security Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Secure Vault Storage</h2>
            <p className="text-xl text-gray-300">Your physical gemstones are stored in our state-of-the-art security facility</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StatsCard
              title="Bank-Grade Security"
              value="24/7"
              icon={<Shield className="w-6 h-6 text-white" />}
              iconColor="bg-primary"
            />
            <StatsCard
              title="Full Insurance"
              value="100%"
              icon={<Database className="w-6 h-6 text-white" />}
              iconColor="bg-primary"
            />
            <StatsCard
              title="Instant Redemption"
              value="Anytime"
              icon={<Zap className="w-6 h-6 text-white" />}
              iconColor="bg-primary"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
