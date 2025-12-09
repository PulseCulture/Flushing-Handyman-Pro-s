import React from 'react';
import { FadeIn } from './FadeIn';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ 
  title, 
  subtitle, 
  align = 'center',
  light = false 
}) => {
  return (
    <FadeIn direction="up" className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`} fullWidth>
      <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-brand-black'}`}>
        {title}
      </h2>
      <div className={`h-1 w-20 bg-brand-orange mb-4 ${align === 'center' ? 'mx-auto' : ''}`}></div>
      <p className={`text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-gray-300' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    </FadeIn>
  );
};