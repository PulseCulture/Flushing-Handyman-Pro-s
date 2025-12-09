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
import { ServiceItem, PortfolioItem, StatItem, WhyChooseItem } from './types';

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
  { id: 'p1', title: 'Modern Bath Refresh', category: 'Bathroom', imageUrl: 'https://picsum.photos/id/102/800/600' },
  { id: 'p2', title: 'Kitchen Backsplash', category: 'Kitchen', imageUrl: 'https://picsum.photos/id/1080/800/600' },
  { id: 'p3', title: 'Deck Restoration', category: 'Exterior', imageUrl: 'https://picsum.photos/id/124/800/600' },
  { id: 'p4', title: 'Custom Shelving Unit', category: 'General', imageUrl: 'https://picsum.photos/id/145/800/600' },
  { id: 'p5', title: 'Exterior Painting', category: 'Exterior', imageUrl: 'https://picsum.photos/id/235/800/600' },
  { id: 'p6', title: 'Vanity Installation', category: 'Bathroom', imageUrl: 'https://picsum.photos/id/250/800/600' },
];