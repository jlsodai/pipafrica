"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from '@/lib/motion';
import { ChartBar, LineChart, ShieldCheck, Building2, Globe, Coins, ArrowUpRight, BarChart3, MapPin } from "lucide-react";

const features = [
  {
    icon: ChartBar,
    title: "Market Performance Analytics",
    description: "Track historical performance and forecast future trends across African real estate markets with precision.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Climate Risk Assessment",
    description: "Evaluate property vulnerability to climate change impacts including flooding, heat stress, and extreme weather events.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Building2,
    title: "Portfolio Diversification",
    description: "Optimize your property portfolio across different markets, property types, and risk profiles.",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    icon: Globe,
    title: "Pan-African Coverage",
    description: "Access data from major urban centers across 15+ African countries with detailed market insights.",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: LineChart,
    title: "Opportunity Scoring",
    description: "Identify high-potential properties with our proprietary scoring algorithm combining market and sustainability factors.",
    color: "bg-rose-500/10 text-rose-500",
  },
  {
    icon: Coins,
    title: "ROI Projections",
    description: "Forecast potential returns with sophisticated financial models tailored to African market conditions.",
    color: "bg-emerald-500/10 text-emerald-500",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900 w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Powerful Tools for Smart Investments
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform combines market intelligence with climate data to help you make informed, sustainable investment decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border border-border bg-card hover:shadow-md transition-shadow h-full">
                <CardHeader className="pb-2 flex-row items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl font-medium flex items-center mt-0 leading-none">
                    {feature.title}
                    <ArrowUpRight className="h-4 w-4 ml-1 opacity-50" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center rounded-full border border-muted bg-muted/20 px-4 py-1.5 text-sm">
            <MapPin className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
            <span className="text-muted-foreground">Currently covering major cities in Nigeria, Kenya, Ghana, South Africa, and 11 other countries</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;