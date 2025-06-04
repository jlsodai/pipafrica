import HeroSection from '@/components/sections/hero-section';
import FeaturesSection from '@/components/sections/features-section';
import InsightsSection from '@/components/sections/insights-section';
import ClimateRiskSection from '@/components/sections/climate-risk-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import PricingSection from '@/components/sections/pricing-section';
import CtaSection from '@/components/sections/cta-section';
import AiPropertiesSection from '@/components/sections/ai-properties-section';

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      <HeroSection />
      <FeaturesSection />
      <AiPropertiesSection />
      <InsightsSection />
      <ClimateRiskSection />
      <TestimonialsSection />
      <PricingSection />
      <CtaSection />
    </div>
  );
}