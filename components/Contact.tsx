import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from './Button';
import { SectionTitle } from './SectionTitle';
import { COMPANY_PHONE } from '../constants';
import { FadeIn } from './FadeIn';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your request has been received. We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', description: '' });
  };

  return (
    <section id="contact" className="py-20 bg-brand-light overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Tell us about your project. We'll provide a clear timeline and a fair quote."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-xl shadow-lg overflow-hidden">
          
          {/* Left: Contact Form */}
          <FadeIn direction="right" duration={800} className="h-full" fullWidth>
            <div className="p-8 md:p-12 h-full">
              <h3 className="font-heading font-bold text-2xl mb-6 text-brand-black">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                      placeholder="(810) 555-0123"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Project Details</label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Describe what you need help with..."
                  ></textarea>
                </div>
                <Button type="submit" variant="primary" fullWidth size="lg">
                  SUBMIT REQUEST
                </Button>
              </form>
            </div>
          </FadeIn>

          {/* Right: Info & Map */}
          <FadeIn direction="left" duration={800} className="h-full" fullWidth>
            <div className="bg-brand-black text-white p-8 md:p-12 flex flex-col justify-between h-full">
              <div>
                <h3 className="font-heading font-bold text-2xl mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-brand-orange flex-shrink-0" size={24} />
                    <div>
                      <h5 className="font-bold text-lg mb-1">Service Area</h5>
                      <p className="text-gray-300">Proudly serving Flushing, MI and the surrounding Genesee County communities.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-brand-orange flex-shrink-0" size={24} />
                    <div>
                      <h5 className="font-bold text-lg mb-1">Call Us</h5>
                      <p className="text-gray-300">{COMPANY_PHONE}</p>
                      <p className="text-sm text-gray-400 mt-1">Mon - Fri: 8am - 6pm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="text-brand-orange flex-shrink-0" size={24} />
                    <div>
                      <h5 className="font-bold text-lg mb-1">Email Us</h5>
                      <p className="text-gray-300">flushinghandymanpros@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Authentic Google Map */}
              <div className="mt-12 w-full h-64 bg-gray-800 rounded-lg overflow-hidden relative border border-gray-700 shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46777.42436214532!2d-83.91094622285514!3d43.06457303102434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8823770476483161%3A0xe9637c35a8157771!2sFlushing%2C%20MI!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map of Flushing, MI Service Area"
                  className="w-full h-full opacity-90 hover:opacity-100 transition-opacity"
                ></iframe>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};