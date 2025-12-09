import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Bathroom' | 'Kitchen' | 'Exterior' | 'General';
  image: string;
}

export interface StatItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}