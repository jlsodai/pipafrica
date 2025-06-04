"use client"

import { Button } from "@/components/ui/button";
import { motion } from '@/lib/motion';
import { ArrowRight, Building2 } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="py-20 bg-primary w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Real Estate Investment Strategy?
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Join thousands of investors using Property Insight Pro to make data-driven decisions in African real estate markets.
            </p>
          </motion.div>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button size="lg" variant="secondary" className="group">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/20 bg-green-500/10 text-green-500 border-green-700 hover:bg-green-500/20 hover:text-green-700">
              Schedule Demo
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;