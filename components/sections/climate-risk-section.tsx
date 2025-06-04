"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from '@/lib/motion';
import { CloudRain, Thermometer, Wind } from "lucide-react";

const ClimateRiskSection = () => {
  return (
    <section id="climate-risk" className="py-20  bg-slate-50 dark:bg-slate-900 w-full">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Climate Risk Assessment
          </h2>
          <p className="text-lg text-muted-foreground">
            Make informed decisions with our comprehensive climate risk analysis tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-blue-500/10 text-blue-500">
                  <CloudRain className="h-6 w-6" />
                </div>
                <CardTitle className="!mt-0">Flood Risk Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Assess property vulnerability to flooding with historical data and future projections
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-red-500/10 text-red-500">
                  <Thermometer className="h-6 w-6" />
                </div>
                <CardTitle className="!mt-0">Heat Stress Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Evaluate the effects of rising temperatures on property value and maintenance costs
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-yellow-500/10 text-yellow-500">
                  <Wind className="h-6 w-6" />
                </div>
                <CardTitle className="!mt-0">Extreme Weather Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Monitor and predict the likelihood of severe weather incidents affecting your investments
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ClimateRiskSection;