import React from 'react';
import { Button } from './Button';
import { COMPANY_PHONE } from '../constants';
import { FadeIn } from './FadeIn';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=2940&auto=format&fit=crop" 
          alt="Professional handyman with tool belt installing fixture in a luxury home" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 sm:bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white max-w-4xl">
        <FadeIn direction="down" duration={800}>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight drop-shadow-md">
            Your Trusted Hometown Handyman <br className="hidden md:block"/> for Every Project.
          </h1>
        </FadeIn>
        
        <FadeIn delay={200} duration={800}>
          <p className="text-lg md:text-xl mb-10 text-brand-light font-light max-w-2xl mx-auto drop-shadow-sm">
            Quality repairs, renovations, and home solutions. Serving Flushing and surrounding areas with pride.
          </p>
        </FadeIn>
        
        <FadeIn delay={400} duration={800} direction="up">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('services')?.scrollIntoView()}
            >
              VIEW OUR SERVICES
            </Button>
            <a href={`tel:${COMPANY_PHONE.replace(/\D/g,'')}`}>
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                CALL NOW: {COMPANY_PHONE}
              </Button>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};