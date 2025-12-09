import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './Button';
import { COMPANY_NAME, COMPANY_PHONE } from '../constants';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col">
          <span className="font-heading font-extrabold text-2xl text-brand-black tracking-tight">
            {COMPANY_NAME}
          </span>
          <span className="text-xs font-semibold text-brand-orange tracking-widest uppercase">
            Trusted. Local. Quality. Craftsmanship.
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-medium text-brand-dark hover:text-brand-orange transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href={`tel:${COMPANY_PHONE.replace(/\D/g,'')}`} className="flex items-center gap-2 font-bold text-brand-black hover:text-brand-orange transition-colors">
            <Phone size={18} className="text-brand-orange" />
            {COMPANY_PHONE}
          </a>
          <Button variant="primary" size="sm" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
            REQUEST FREE ESTIMATE
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-brand-black p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl p-4 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-medium text-lg text-brand-dark py-2 border-b border-gray-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href={`tel:${COMPANY_PHONE.replace(/\D/g,'')}`} className="flex items-center gap-2 font-bold text-brand-black py-2">
            <Phone size={18} className="text-brand-orange" />
            {COMPANY_PHONE}
          </a>
          <Button variant="primary" fullWidth onClick={() => {
            setIsMobileMenuOpen(false);
            document.getElementById('contact')?.scrollIntoView();
          }}>
            REQUEST FREE ESTIMATE
          </Button>
        </div>
      )}
    </header>
  );
};