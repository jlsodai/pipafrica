"use client"

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from '@/lib/motion';
import { Brain, ArrowRight, BedDouble, Bath, Ruler, Sparkles } from "lucide-react";
import Image from "next/image";

const properties = [
  {
    id: 1,
    title: "Modern Villa in Lekki",
    location: "Lekki Phase 1, Lagos",
    price: "$850,000",
    image: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg",
    beds: 5,
    baths: 6,
    sqft: 4500,
    aiScore: 92,
    aiInsights: ["High rental yield potential", "Emerging prime location", "Strong appreciation forecast"]
  },
  {
    id: 2,
    title: "Luxury Apartment in Kilimani",
    location: "Kilimani, Nairobi",
    price: "$320,000",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
    beds: 3,
    baths: 3,
    sqft: 2200,
    aiScore: 88,
    aiInsights: ["Growing tech hub proximity", "High expatriate demand", "Stable market growth"]
  },
  {
    id: 3,
    title: "Waterfront Estate in Banana Island",
    location: "Banana Island, Lagos",
    price: "$2,500,000",
    image: "https://images.pexels.com/photos/32870/pexels-photo.jpg",
    beds: 7,
    baths: 8,
    sqft: 8500,
    aiScore: 95,
    aiInsights: ["Premium location value", "Strong luxury market demand", "Excellent appreciation history"]
  }
];

const AiPropertiesSection = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 w-full">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-6">
              <Brain className="h-3.5 w-3.5 mr-1.5" />
              AI-Powered Recommendations
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligent Property Matches
            </h2>
            <p className="text-lg text-muted-foreground">
              Our AI analyzes thousands of properties to find the best investment opportunities based on your preferences and market trends.
            </p>
          </div>
          <Button className="group">
            View All Properties
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group">
                <div className="relative aspect-[4/2.5]">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/75 to-slate-900/50"></div>
                  <div className="absolute top-4 left-4 bg-green-500/80 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm flex items-center">
                      <Sparkles className="h-3 w-3 mr-1" />
                      AI Score: {property.aiScore}%
                    </div>
                  <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                    {property.price}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 shadow-xl">
                    <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
                    <p className="mb-2 text-sm">{property.location}</p>
                    
                    <div className="flex gap-4">
                        <div className="flex items-center gap-1.5">
                        <BedDouble className="h-4 w-4" />
                        <span className="text-sm">{property.beds} beds</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                        <Bath className="h-4 w-4" />
                        <span className="text-sm">{property.baths} baths</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                        <Ruler className="h-4 w-4" />
                        <span className="text-sm">{property.sqft} sqft</span>
                        </div>
                    </div>

                    <div className="space-y-2 transition-all duration-300 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-screen overflow-hidden">
                        <div className="text-sm font-bold mt-6">AI Insights:</div>
                        <div className="grid grid-cols-2 gap-2">
                            {property.aiInsights.map((insight, i) => (
                                <div
                                key={i}
                                className="flex items-center gap-2 text-sm text-primary-foreground whitespace-nowrap overflow-hidden text-ellipsis"
                                >
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 shrink-0"></div>
                                    {insight}
                                </div>
                            ))}
                        </div>
                    </div>

                  </div>

                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiPropertiesSection;