import React, { useState } from 'react';
import { PORTFOLIO } from '../constants';
import { SectionTitle } from './SectionTitle';
import { FadeIn } from './FadeIn';

type Category = 'All' | 'Bathroom' | 'Kitchen' | 'Exterior' | 'General';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');

  const filteredItems = filter === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === filter);

  const categories: Category[] = ['All', 'Bathroom', 'Kitchen', 'Exterior', 'General'];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Recent Projects in Flushing Township" 
          subtitle="See the quality of our work firsthand. From small fixes to major upgrades."
        />

        {/* Filter Buttons */}
        <FadeIn delay={200} className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-brand-black text-white shadow-lg' 
                  : 'bg-brand-light text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <FadeIn key={item.id} delay={index * 100} fullWidth>
              <div 
                className="group relative overflow-hidden rounded-lg shadow-md aspect-[4/3] cursor-pointer"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-brand-orange font-bold text-sm uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-white font-heading font-bold text-xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};