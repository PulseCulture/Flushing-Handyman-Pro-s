import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { SectionTitle } from './SectionTitle';
import { FadeIn } from './FadeIn';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-brand-light">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="What Our Neighbors Are Saying" 
          subtitle="We take pride in our reputation. Here's what local homeowners have to say about our work."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <FadeIn key={testimonial.id} delay={index * 150} fullWidth>
              <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col relative border border-gray-100">
                <Quote className="text-brand-orange/20 absolute top-6 right-6" size={48} />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-brand-orange text-brand-orange" />
                  ))}
                </div>

                <p className="text-gray-600 mb-6 italic flex-grow relative z-10 font-medium">
                  "{testimonial.quote}"
                </p>

                <div className="mt-auto border-t border-gray-100 pt-4">
                  <h4 className="font-bold text-brand-black text-lg">{testimonial.author}</h4>
                  <p className="text-gray-400 text-sm font-medium">{testimonial.location}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};