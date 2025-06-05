"use client"

import { motion } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const stages = [
  {
    title: "Discovery & Analysis",
    subtitle: "Start Your Investment Journey",
    description: "Begin by exploring African real estate markets with our comprehensive data platform.",
    image: "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg",
    features: [
      "Access detailed market reports",
      "Explore property listings",
      "View neighborhood analytics",
      "Compare market performance"
    ],
    stats: [
      { label: "Markets Covered", value: "15+" },
      { label: "Data Points", value: "200K+" },
      { label: "Monthly Updates", value: "4x" }
    ]
  },
  {
    title: "Risk Assessment",
    subtitle: "Evaluate Investment Safety",
    description: "Understand potential risks and challenges with our advanced assessment tools.",
    image: "https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg",
    features: [
      "Climate risk analysis",
      "Market volatility assessment",
      "Regulatory compliance check",
      "Environmental impact study"
    ],
    stats: [
      { label: "Risk Factors", value: "50+" },
      { label: "Historical Data", value: "10 Years" },
      { label: "Accuracy Rate", value: "95%" }
    ]
  },
  {
    title: "AI-Powered Insights",
    subtitle: "Get Smart Recommendations",
    description: "Leverage artificial intelligence to identify the best investment opportunities.",
    image: "https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg",
    features: [
      "Personalized property matches",
      "Growth potential prediction",
      "Investment timing suggestions",
      "Portfolio optimization"
    ],
    stats: [
      { label: "AI Models", value: "5+" },
      { label: "Success Rate", value: "89%" },
      { label: "Daily Predictions", value: "1000+" }
    ]
  },
  {
    title: "Investment Execution",
    subtitle: "Make Informed Decisions",
    description: "Execute your investment strategy with confidence using our comprehensive tools.",
    image: "https://images.pexels.com/photos/5849577/pexels-photo-5849577.jpeg",
    features: [
      "ROI calculator",
      "Document preparation",
      "Legal requirement check",
      "Transaction monitoring"
    ],
    stats: [
      { label: "Success Rate", value: "92%" },
      { label: "Avg. Time Saved", value: "60%" },
      { label: "Support Time", value: "24/7" }
    ]
  }
];

const ProcessSection = () => {
  return (
    <section className="w-full bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="py-20">
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-6">
              Our Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Journey to Successful Property Investment
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow our proven process to make informed, data-driven investment decisions in African real estate markets.
            </p>
          </div>

          <div className="space-y-32">
            {stages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-12 items-center`}
              >
                <div className="w-full lg:w-1/2 space-y-6 lg:px-32">
                  {/* <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                    Stage {index + 1}
                  </div> */}
                  
                  <div>
                    <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
                      {stage.subtitle}
                    </h3>
                    <h2 className="text-3xl font-bold mb-4">{stage.title}</h2>
                    <p className="text-lg text-muted-foreground mb-8">
                      {stage.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {stage.stats.map((stat, i) => (
                      <div key={i} className="bg-background rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold mb-1">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {stage.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button className="group mt-8">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>

                <div className="w-full lg:w-1/2">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                    <Image
                      src={stage.image}
                      alt={stage.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-multiply"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;