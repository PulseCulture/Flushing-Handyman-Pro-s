import React from 'react';
import { Button } from './Button';
import { COMPANY_PHONE } from '../constants';
import { FadeIn } from './FadeIn';

interface HeroProps {
  onBookNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2000&auto=format&fit=crop" 
          alt="Professional white male handyman in 30s or 40s working on home improvement" 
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="accent" 
              size="lg"
              className="w-full sm:w-auto min-w-[160px] shadow-[0_0_20px_rgba(40,167,69,0.4)]"
              onClick={onBookNow}
            >
              BOOK ONLINE
            </Button>

            <a href={`tel:${COMPANY_PHONE.replace(/\D/g,'')}`} className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full min-w-[160px]">
                CALL NOW
              </Button>
            </a>
            
            <Button 
              variant="outline" 
              size="lg"
              className="w-full sm:w-auto min-w-[160px]"
              onClick={() => document.getElementById('services')?.scrollIntoView()}
            >
              VIEW SERVICES
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};