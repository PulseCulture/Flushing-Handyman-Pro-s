import React from 'react';
import { STATS } from '../constants';
import { FadeIn } from './FadeIn';

export const Stats: React.FC = () => {
  return (
    <section className="bg-brand-light border-b border-gray-200 py-8 relative z-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, index) => (
            <FadeIn key={stat.id} delay={index * 100} direction="up" fullWidth>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-center md:text-left h-full">
                <div className="p-3 bg-white rounded-full shadow-sm border border-gray-100 flex-shrink-0">
                  <stat.icon size={24} className="text-brand-orange" />
                </div>
                <span className="font-semibold text-sm md:text-base text-brand-black">
                  {stat.label}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};