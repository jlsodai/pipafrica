"use client"

import { useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion } from '@/lib/motion';
import { BarChart3, TrendingUp, LineChart, ArrowUpRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const InsightsSection = () => {
  return (
    <section id="insights" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-6">
              <BarChart3 className="h-3.5 w-3.5 mr-1.5" />
              Market Intelligence
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
              Make Data-Driven <br />Investment Decisions
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Access comprehensive market analytics previously only available to institutional investors. Our platform aggregates and analyzes data from multiple sources to provide actionable insights.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                { title: "Price Trends Analysis", description: "Track historical price movements and predict future trends with advanced modeling." },
                { title: "Supply & Demand Indicators", description: "Understand market dynamics with real-time supply and demand metrics." },
                { title: "Rental Yield Calculators", description: "Calculate potential rental returns across different property types and locations." }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="h-6 w-6 mt-0.5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="group">
              Explore Our Market Data
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </motion.div>
          
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Tabs defaultValue="lagos" className="w-full">
              <div className="flex items-center justify-between mb-4">
                <TabsList className="grid grid-cols-3 h-9">
                  <TabsTrigger value="lagos">Lagos</TabsTrigger>
                  <TabsTrigger value="nairobi">Nairobi</TabsTrigger>
                  <TabsTrigger value="accra">Accra</TabsTrigger>
                </TabsList>
                <div className="text-xs text-muted-foreground">Data updated: May 2025</div>
              </div>
              
              {["lagos", "nairobi", "accra"].map((city) => (
                <TabsContent key={city} value={city} className="mt-0">
                  <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-border bg-muted/30">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium capitalize">{city} Market Overview</h3>
                        <Button variant="ghost" size="sm" className="h-8 gap-1">
                          <LineChart className="h-3.5 w-3.5" />
                          Full Report
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <div className="aspect-[4/3] relative rounded-md overflow-hidden mb-4">
                        <Image 
                          src={`https://images.pexels.com/photos/${
                            city === "lagos" ? "1722183" : 
                            city === "nairobi" ? "2363/pexels-photo-2363.jpeg" : 
                            "2404046"
                          }/pexels-photo-${
                            city === "lagos" ? "1722183" : 
                            city === "nairobi" ? "2363.jpeg" : 
                            "2404046"
                          }.jpeg`}
                          alt={`${city} real estate market`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-4 text-white">
                          <div className="flex items-center space-x-2">
                            <div className="bg-green-500 rounded-full h-2.5 w-2.5"></div>
                            <span className="text-sm font-medium">Growing Market</span>
                          </div>
                          <div className="text-2xl font-bold mt-1">+{city === "lagos" ? "11.5" : city === "nairobi" ? "9.3" : "12.7"}% YoY</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        {[
                          { label: "Avg. Price (per sqm)", value: city === "lagos" ? "$1,250" : city === "nairobi" ? "$980" : "$1,100" },
                          { label: "Avg. Rental Yield", value: city === "lagos" ? "7.2%" : city === "nairobi" ? "6.8%" : "7.5%" },
                          { label: "Occupancy Rate", value: city === "lagos" ? "86%" : city === "nairobi" ? "91%" : "83%" },
                          { label: "New Developments", value: city === "lagos" ? "72" : city === "nairobi" ? "58" : "64" }
                        ].map((item, index) => (
                          <div key={index} className="bg-muted/30 rounded-md p-3">
                            <div className="text-sm text-muted-foreground">{item.label}</div>
                            <div className="text-lg font-medium mt-1">{item.value}</div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="bg-muted/30 rounded-md p-3">
                        <div className="text-sm text-muted-foreground mb-2">Hot Areas</div>
                        <div className="flex flex-wrap gap-2">
                          {(city === "lagos" ? 
                            ["Victoria Island", "Ikoyi", "Lekki", "Ikeja GRA"] : 
                            city === "nairobi" ? 
                            ["Kilimani", "Karen", "Westlands", "Runda"] : 
                            ["Cantonments", "Airport Residential", "East Legon", "Labone"]
                          ).map((area, index) => (
                            <div key={index} className="bg-background rounded-full px-3 py-1 text-xs font-medium">
                              {area}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;