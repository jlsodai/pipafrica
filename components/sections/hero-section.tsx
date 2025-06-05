"use client"

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from '@/lib/motion';
import { ArrowRight, Building2, BarChart2, Shield, LineChart } from 'lucide-react';
import { useTypewriter } from '@/hooks/use-typewriter';

const HeroSection = () => {
  const typewriterText = useTypewriter([
    "Make informed, future-proof property investments in Africa.",
    "Access institutional-grade market intelligence and analytics.",
    "Evaluate climate risks and sustainability metrics.",
    "Discover high-potential investment opportunities.",
  ], 50, 30, 3000);

  return (
    <section className="relative w-full overflow-hidden pt-20 lg:pt-0 min-h-screen">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 to-slate-900/70"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 self-center">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-32 md:min-h-screen items-center py-12 lg:py-24">
          <motion.div 
            className="text-white space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400"></span>
              Revolutionizing Property Investment in Africa
            </div>
            
            <h1 className="font-heading text-4xl md:text-4xl lg:text-6xl font-bold leading-tight min-h-[3em] lg:min-h-[2em]">
              {typewriterText}
              <span className="animate-pulse">|</span>
            </h1>
            
            <p className="text-lg text-gray-300 max-w-xl">
              Property Insight Pro gives individual investors the deep market intelligence, financial tools, and climate insights of the pros, along with an AI Assistant to answer all your questions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" variant="outline" className="group bg-green-500/10 text-green-500 border-green-700">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 hover:bg-white/20">
                Book a Demo
              </Button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 max-w-xl">
              {[
                { icon: Building2, text: "15+ African Markets" },
                { icon: BarChart2, text: "200+ Data Points" },
                { icon: Shield, text: "Climate Risk Analysis" }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="rounded-full bg-white/10 p-1.5">
                    <item.icon className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="text-sm text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            className="hidden xl:grid grid-cols-12 gap-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Main Chart */}
            <div className="col-span-7 relative">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 shadow-xl">
                <div className="bg-white rounded-md shadow-sm p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium">Market Growth Potential</h3>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">High</span>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-gray-100 h-32 rounded-md flex items-center justify-center">
                      <div className="w-full px-4">
                        <div className="h-24 flex items-end">
                          {[40, 55, 35, 75, 60, 80, 45].map((height, i) => (
                            <div 
                              key={i}
                              className="w-full mx-0.5 rounded-t-sm bg-[#2e8b57]"
                              style={{ height: `${height}%` }}
                            ></div>
                          ))}
                        </div>
                        <div className="h-4 flex justify-between text-xs text-gray-500 mt-1">
                          <span>Jan</span>
                          <span>Jul</span>
                          <span>Dec</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Lagos, Nigeria</span>
                      <span>+12.4% YoY</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-white">Risk Assessment</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Climate Risk", value: "Low", color: "bg-green-500" },
                      { name: "Market Volatility", value: "Medium", color: "bg-yellow-500" },
                      { name: "ROI Potential", value: "High", color: "bg-green-500" },
                      { name: "Sustainability", value: "Medium", color: "bg-yellow-500" }
                    ].map((item, index) => (
                      <div key={index} className="bg-white/10 backdrop-blur-sm rounded p-2 border border-white/10">
                        <div className="text-xs text-white/80 mb-1">{item.name}</div>
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full ${item.color} mr-1.5`}></div>
                          <span className="text-sm font-medium text-white">{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Chart */}
            <div className="hidden xl:block col-span-5 relative">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 shadow-xl h-full">
                <div className="flex items-center gap-2 mb-4">
                  <LineChart className="h-4 w-4 text-green-400" />
                  <h3 className="text-sm font-medium text-white">Market Performance</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { city: "Lagos", growth: 12.5, volume: "High" },
                    { city: "Nairobi", growth: 8.7, volume: "Medium" },
                    { city: "Accra", growth: 10.2, volume: "High" },
                    { city: "Dar es Salaam", growth: 7.5, volume: "Medium" }
                  ].map((market, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-white/80">
                        <span>{market.city}</span>
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                          market.volume === "High" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                        }`}>
                          {market.volume}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-grow h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                            style={{ width: `${(market.growth / 15) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-white">+{market.growth}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="text-xs text-white/60 mb-2">Trading Volume</div>
                  <div className="grid grid-cols-7 gap-1 h-12">
                    {[65, 40, 85, 55, 70, 45, 90].map((height, i) => (
                      <div key={i} className="relative h-full">
                        <div 
                          className="absolute bottom-0 w-full bg-green-400/20 rounded-sm"
                          style={{ height: `${height}%` }}
                        >
                          <div 
                            className="absolute bottom-0 w-full bg-green-400 rounded-sm"
                            style={{ height: `${height * 0.6}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-white/60 mt-1">
                    <span>Mon</span>
                    <span>Sun</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;