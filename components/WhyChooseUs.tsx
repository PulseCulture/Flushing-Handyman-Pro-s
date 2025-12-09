import React from 'react';
import { CheckCircle } from 'lucide-react';
import { WHY_CHOOSE_US } from '../constants';
import { FadeIn } from './FadeIn';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-brand-light overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <FadeIn direction="right" duration={800}>
              <div className="absolute top-4 -left-4 w-full h-full border-4 border-brand-orange rounded-lg z-0 hidden md:block"></div>
              <img 
                src="https://picsum.photos/id/305/600/700" 
                alt="Professional Handyman Owner" 
                className="relative z-10 w-full h-auto rounded-lg shadow-xl object-cover"
              />
            </FadeIn>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <FadeIn direction="left" duration={800}>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-brand-black">
                Why Hometown Homeowners <br/> <span className="text-brand-orange">Choose Us</span>
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                We know inviting a contractor into your home requires trust. That's why we've built our business on transparency, reliability, and good old-fashioned hard work.
              </p>

              <div className="space-y-6">
                {WHY_CHOOSE_US.map((item, index) => (
                  <FadeIn key={item.id} delay={index * 100} direction="left">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle className="text-brand-green" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-brand-black mb-1">
                          {item.title}
                        </h4>
                        <p className="text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};