import React from 'react';
import { SERVICES } from '../constants';
import { SectionTitle } from './SectionTitle';
import { FadeIn } from './FadeIn';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Our Expert Handyman & Home Services"
          subtitle="No job is too big or too small. We provide reliable solutions for your entire home."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.id} delay={index * 100} fullWidth>
              <div 
                className="group relative p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-2xl hover:border-brand-orange/30 transition-all duration-300 hover:-translate-y-2 h-full overflow-hidden"
              >
                {/* Decorative background icon that appears on hover */}
                <div className="absolute -right-4 -top-4 opacity-0 group-hover:opacity-5 transition-all duration-500 transform group-hover:scale-110 pointer-events-none">
                   <service.icon size={100} />
                </div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-brand-light rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors duration-300 shadow-sm group-hover:shadow-md">
                    <service.icon size={28} className="text-brand-orange group-hover:text-white transition-colors duration-300 group-hover:animate-subtle-bounce" />
                  </div>
                  
                  <h3 className="font-heading font-bold text-xl mb-3 text-brand-black group-hover:text-brand-orange transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};