import React from 'react';
import { Button } from './Button';
import { FadeIn } from './FadeIn';

export const CtaBanner: React.FC = () => {
  return (
    <section className="bg-brand-orange py-16">
      <div className="container mx-auto px-4 text-center">
        <FadeIn direction="up">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-black mb-4">
            Ready to Bring Your Vision to Life?
          </h2>
          <p className="text-brand-black/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-medium">
            Contact us today for a free, no-obligation estimate. We're here to help make your home works for you.
          </p>
          <Button 
            variant="secondary" 
            size="lg" 
            className="shadow-xl"
            onClick={() => document.getElementById('contact')?.scrollIntoView()}
          >
            GET YOUR FREE QUOTE
          </Button>
        </FadeIn>
      </div>
    </section>
  );
};