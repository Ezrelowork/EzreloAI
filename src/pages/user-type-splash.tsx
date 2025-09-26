import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, ArrowRight, Building2, ArrowUpRight } from "lucide-react";
import { useLocation } from "wouter";
import CyberpunkBackground from "@/components/cyberpunk-background";

export default function UserTypeSplash() {
  const [, setLocation] = useLocation();
  
  const handleConsumerPath = () => {
    setLocation("/client-dashboard");
  };

  const handleAgentPath = () => {
    console.log("🚀 Navigating to agent dashboard...");
    setLocation("/agent-dashboard");
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <CyberpunkBackground />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="Ezrelo Logo" className="h-12 w-auto" />
              <h1 className="text-5xl font-futuristic-main">
                <span className="text-cyan-400">EZRELO</span> <span className="text-white">AI PLATFORM</span>
              </h1>
            </div>
            <p className="text-white text-lg font-futuristic-sub mb-2">
              // SELECT <span className="text-orange-400">YOUR ACCESS LEVEL</span>
            </p>
            <p className="text-white text-lg font-futuristic-body">
              Why spend hours researching your move when you can do it in minutes with Ezrelo?
            </p>
          </div>

          {/* User Type Selection */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Consumer Path */}
            <div className="card-cyan p-8 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer group h-full">
              <div className="text-center h-full flex flex-col">
                <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-400/30 transition-all">
                  <Users className="w-8 h-8 text-cyan-400" />
                </div>
                <h2 className="text-2xl font-card-title text-white mb-4">GENERATE MY GUIDE</h2>
                <p className="text-white mb-4 text-sm leading-relaxed text-left font-card-body">
                Purchase your personalized moving guide and save valuable time researching moving companies, rentals, utility companies, internet providers and more. Delivered to your inbox.
                </p>
                <div className="space-y-2 text-xs text-white text-left mb-6 font-card-body">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full"></div><span>100% legit providers</span></div>
                  <div className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full"></div><span>Localized to your move</span></div>
                  <div className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full"></div><span>Downloadable PDF/HTML</span></div>
                  <div className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full"></div><span>Ready in 60 seconds</span></div>
                </div>
                <Button
                  onClick={handleConsumerPath}
                  className="w-full bg-cyan-400 hover:bg-cyan-400/80 text-black font-bold group-hover:shadow-lg group-hover:shadow-cyan-400/30 transition-all mt-auto py-3"
                >
                  GENERATE MY GUIDE
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Agent Path - Coming Soon */}
            <div className="card-orange p-8 relative h-full">
              <div className="absolute top-4 right-4 z-10">
                <div className="px-3 py-1 bg-yellow-500 text-yellow-900 text-xs font-semibold rounded-full">
                  Coming Soon
                </div>
              </div>
              <div className="text-center h-full flex flex-col">
                <div className="w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="w-8 h-8 text-orange-400" />
                </div>
                <h2 className="text-2xl font-card-title text-white mb-4">AGENT ACCESS</h2>
                <p className="text-white mb-2 text-sm leading-relaxed text-left font-card-body">
                  Professional-grade tools for real estate agents and multifamily property management.
                </p>
                <p className="text-orange-400 mb-6 text-sm font-semibold text-left font-card-body">
                  Available in Q3 2025
                </p>
                <div className="space-y-2 text-xs text-white mb-6 text-left font-card-body">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Professional PDF Generation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Client Profile Management</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Bulk discounts on guides</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>Professional Analytics</span>
                  </div>
                </div>
                <Button
                  disabled={true}
                  className="w-full bg-yellow-500/20 text-yellow-400 border border-orange-400 cursor-not-allowed font-bold mt-auto py-3"
                >
                  COMING SOON
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xs text-white font-mono">
              // SECURE ACCESS • REAL-TIME DATA • AI-POWERED INTELLIGENCE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
