"use client"

import { Button } from "@/components/ui/button";
import { motion } from '@/lib/motion';
import { Check, ArrowRight } from 'lucide-react';

const tiers = [
  {
    name: "Starter",
    price: "19",
    description: "Perfect for individual investors getting started in African real estate.",
    features: [
      "Access to basic market data",
      "Property price trends",
      "Basic climate risk assessment",
      "Monthly market reports",
      "Email support"
    ],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Professional",
    price: "99",
    description: "Ideal for professional investors and small investment firms.",
    features: [
      "All Starter features",
      "Advanced market analytics",
      "Detailed climate risk modeling",
      "Portfolio optimization tools",
      "Investment opportunity scoring",
      "Weekly market insights",
      "Priority support"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large investment firms requiring comprehensive data and custom solutions.",
    features: [
      "All Professional features",
      "Custom data integration",
      "API access",
      "Advanced portfolio analytics",
      "Custom risk models",
      "Dedicated account manager",
      "24/7 premium support",
      "Quarterly strategy sessions"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-slate-50 dark:bg-slate-900 w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-6">
            Simple, Transparent Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Choose the Right Plan for Your Investment Goals
          </h2>
          <p className="text-lg text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative bg-card rounded-xl p-8 shadow-sm border ${
                tier.popular ? 'border-primary' : 'border-border'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  {tier.price === "Custom" ? (
                    <span className="text-4xl font-bold">Custom</span>
                  ) : (
                    <>
                      <span className="text-sm font-medium">$</span>
                      <span className="text-4xl font-bold">{tier.price}</span>
                      <span className="text-sm text-muted-foreground">/month</span>
                    </>
                  )}
                </div>
                <p className="text-muted-foreground">{tier.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full group ${
                  tier.popular ? '' : 'bg-primary/10 text-primary hover:bg-primary/20'
                }`}
                variant={tier.popular ? 'default' : 'ghost'}
              >
                {tier.cta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            All prices are in USD. Need a custom plan? {" "}
            <a href="#contact" className="text-primary hover:underline">Contact us</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;