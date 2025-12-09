import React from 'react';
import { CheckCircle } from 'lucide-react';
import { WHY_CHOOSE_US } from '../constants';
import { FadeIn } from './FadeIn';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-brand-light overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side - Split Before/After */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px] rounded-2xl shadow-2xl overflow-hidden group">
            <FadeIn direction="right" duration={800} className="h-full w-full">
               {/* Before Container */}
               <div className="absolute inset-0 w-1/2 overflow-hidden bg-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop" 
                    alt="Outdated home interior during construction" 
                    className="w-[200%] max-w-none h-full object-cover grayscale-[20%]"
                  />
                  <div className="absolute top-6 left-6 bg-black/70 backdrop-blur-md text-white px-4 py-2 text-sm font-bold tracking-widest rounded-md border border-white/20">
                    BEFORE
                  </div>
               </div>

               {/* After Container */}
               <div className="absolute inset-0 left-1/2 w-1/2 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
                    alt="Modern luxury home interior transformation" 
                    className="w-[200%] max-w-none h-full object-cover -ml-[100%]"
                  />
                  <div className="absolute bottom-6 right-6 bg-brand-orange text-white px-4 py-2 text-sm font-bold tracking-widest rounded-md shadow-lg">
                    AFTER
                  </div>
               </div>

               {/* Divider Line */}
               <div className="absolute inset-y-0 left-1/2 w-1 bg-white z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
                   <div className="w-2 h-2 bg-brand-orange rounded-full"></div>
                 </div>
               </div>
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
                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-300">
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