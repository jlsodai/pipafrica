"use client"

import { motion } from '@/lib/motion';
import { Search, LineChart, Shield, ArrowRight, Brain } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Market Research",
    description: "Input your investment criteria and location preferences. Our platform analyzes thousands of properties across African markets.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: LineChart,
    title: "Data Analysis",
    description: "Access comprehensive market data, price trends, and growth projections powered by advanced analytics.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Shield,
    title: "Risk Assessment",
    description: "Evaluate climate risks, market volatility, and other potential challenges with our detailed risk analysis tools.",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Receive personalized investment recommendations based on your goals, risk tolerance, and market conditions.",
    color: "bg-purple-500/10 text-purple-500",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 w-full">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How Property Insight Pro Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform simplifies the property investment process with data-driven insights and AI-powered recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(100%_-_1rem)] w-full h-[2px] bg-gradient-to-r from-border to-transparent">
                  <ArrowRight className="absolute right-0 -top-[9px] h-5 w-5 text-border" />
                </div>
              )}
              
              <div className="bg-card rounded-lg p-6 border border-border h-full">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${step.color} mb-4`}>
                  <step.icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm">
            <span className="text-primary">
              Start making smarter investment decisions today with our comprehensive platform
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;