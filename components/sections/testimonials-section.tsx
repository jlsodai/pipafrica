"use client"

import { motion } from '@/lib/motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: "Sarah Okonjo",
    role: "Real Estate Portfolio Manager",
    company: "Lagos Investment Partners",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    content: "Property Insight Pro has transformed how we evaluate investment opportunities. The climate risk analysis has been particularly valuable in making future-proof investment decisions.",
    rating: 5
  },
  {
    name: "David Kimani",
    role: "Property Developer",
    company: "Nairobi Heights Development",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    content: "The market intelligence provided by this platform is unparalleled. We've been able to identify emerging neighborhoods and optimize our development strategy.",
    rating: 5
  },
  {
    name: "Aisha Mensah",
    role: "Investment Director",
    company: "Accra Real Estate Fund",
    image: "https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg",
    content: "The ROI projections and market analysis tools have helped us make data-driven decisions. Our portfolio performance has improved significantly since using the platform.",
    rating: 5
  }
];

const companyLogos = [
  // {
  //   name: "Lagos Investment Partners",
  //   logo: "https://images.pexels.com/photos/2581337/pexels-photo-2581337.jpeg"
  // },
  {
    name: "Nairobi Heights Development",
    logo: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg"
  },
  {
    name: "Accra Real Estate Fund",
    logo: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"
  },
  {
    name: "Property Masters Africa",
    logo: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg"
  },
  {
    name: "East African Properties",
    logo: "https://images.pexels.com/photos/273209/pexels-photo-273209.jpeg"
  },
  {
    name: "Sahara Ventures",
    logo: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg"
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary mb-6">
            <Star className="h-3.5 w-3.5 mr-1.5" />
            Trusted by Leading African Real Estate Companies
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Join hundreds of real estate professionals who are making smarter investment decisions with Property Insight Pro.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-xl p-6 shadow-sm border border-border relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-6 right-6">
                <Quote className="h-8 w-8 text-primary/10" />
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-foreground mb-6">
                "{testimonial.content}"
              </blockquote>
              
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full overflow-hidden mr-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          className="rounded-2xl bg-muted/50 p-8 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="text-center text-sm text-muted-foreground mb-8">
            Trusted by Africa's leading real estate companies
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-muted/50 to-transparent z-10" />
            <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-muted/50 to-transparent z-10" />
            <motion.div 
              className="flex gap-8 items-center"
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {[...companyLogos, ...companyLogos].map((company, index) => (
                <div 
                  key={index} 
                  className="flex-shrink-0 w-32 h-20 relative rounded-lg overflow-hidden"
                >
                  <Image
                    src={company.logo}
                    alt={company.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default TestimonialsSection;