import { 
  Wrench, 
  Zap, 
  Paintbrush, 
  Hammer, 
  Ruler, 
  DoorOpen, 
  Home, 
  AlertCircle,
  ShieldCheck,
  Clock,
  ThumbsUp,
  Award,
  DollarSign,
  Smile,
  CheckCircle
} from 'lucide-react';
import { ServiceItem, PortfolioItem, StatItem, WhyChooseItem, TestimonialItem } from './types';

export const COMPANY_PHONE = "(810) 309-8022";
export const COMPANY_NAME = "Flushing Handyman Pro's";
export const COMPANY_TAGLINE = "Reliable Hometown Solutions";

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Plumbing Repairs',
    description: 'Leaky faucets, running toilets, pipe repairs, and fixture installations done right.',
    icon: Wrench
  },
  {
    id: 's2',
    title: 'Electrical Work',
    description: 'Safe installation of outlets, light fixtures, ceiling fans, and minor troubleshooting.',
    icon: Zap
  },
  {
    id: 's3',
    title: 'Drywall & Painting',
    description: 'Seamless patching, texturing, and professional painting for fresh, clean walls.',
    icon: Paintbrush
  },
  {
    id: 's4',
    title: 'Tile & Flooring',
    description: 'Repairing or installing tile, laminate, and vinyl flooring to upgrade your space.',
    icon: Home
  },
  {
    id: 's5',
    title: 'Carpentry & Shelving',
    description: 'Custom shelving, trim work, molding, and furniture assembly.',
    icon: Ruler
  },
  {
    id: 's6',
    title: 'Door & Window Install',
    description: 'Draft-proofing, lock replacement, and full unit installations.',
    icon: DoorOpen
  },
  {
    id: 's7',
    title: 'General Home Repairs',
    description: 'The "Honey-Do" list expert. If it’s broken, we can probably fix it.',
    icon: Hammer
  },
  {
    id: 's8',
    title: 'Emergency Fixes',
    description: 'Quick response for urgent home repair needs that just can’t wait.',
    icon: AlertCircle
  }
];

export const STATS: StatItem[] = [
  { id: 'st1', label: 'Licensed & Insured', icon: ShieldCheck },
  { id: 'st2', label: '10+ Years Experience', icon: Award },
  { id: 'st3', label: 'Free Estimates', icon: DollarSign },
  { id: 'st4', label: 'Satisfaction Guaranteed', icon: ThumbsUp },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  { id: 'w1', title: 'Local & Family-Owned', description: 'We are your neighbors, committed to serving our community with integrity.' },
  { id: 'w2', title: 'Upfront Pricing', description: 'No hidden fees or surprise charges. You know the cost before we start.' },
  { id: 'w3', title: 'Clean & Respectful', description: 'We treat your home like our own, leaving it cleaner than we found it.' },
  { id: 'w4', title: 'Quality Workmanship', description: 'We use premium materials and proven techniques for lasting results.' },
  { id: 'w5', title: 'Timely & Reliable', description: 'We show up on time, communicate clearly, and finish the job efficiently.' },
];

export const PORTFOLIO: PortfolioItem[] = [
  { 
    id: 'p1', 
    title: 'Luxury Master Bath Overhaul', 
    category: 'Bathroom', 
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 'p2', 
    title: 'Modern Kitchen Transformation', 
    category: 'Kitchen', 
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 'p3', 
    title: 'Deck Renovation', 
    category: 'Exterior', 
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 'p4', 
    title: 'Custom Built-in Shelving', 
    category: 'General', 
    image: 'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 'p5', 
    title: 'Complete Exterior Update', 
    category: 'Exterior', 
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 'p6', 
    title: 'Modern Vanity Installation', 
    category: 'Bathroom', 
    image: 'https://images.unsplash.com/photo-1564540574859-0dfb63985953?q=80&w=2000&auto=format&fit=crop'
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: "I've hired Flushing Handyman Pro's for three different projects now. They are always on time, polite, and do immaculate work. It's so hard to find reliable help these days, but these guys are the real deal.",
    author: "Sarah Jenkins",
    location: "Flushing, MI",
    rating: 5
  },
  {
    id: 't2',
    quote: "We needed our deck repaired before a big family gathering. They squeezed us into their schedule and got it done in one day. The craftsmanship is excellent and the price was exactly what they quoted.",
    author: "Mike Thompson",
    location: "Flushing Township",
    rating: 5
  },
  {
    id: 't3',
    quote: "Professional from start to finish. They fixed a plumbing issue that another contractor couldn't figure out. Cleaned up everything afterwards too. Highly recommended!",
    author: "Emily Rodriguez",
    location: "Swartz Creek, MI",
    rating: 5
  }
];