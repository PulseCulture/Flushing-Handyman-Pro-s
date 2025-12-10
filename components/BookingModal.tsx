import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { SERVICES } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceId: '',
    date: '',
    timeSlot: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep(2); // Show success state
    }, 1000);
  };

  const resetAndClose = () => {
    setStep(1);
    setFormData({
      serviceId: '',
      date: '',
      timeSlot: '',
      name: '',
      email: '',
      phone: '',
      address: '',
      notes: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={resetAndClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col animate-fadeIn overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
          <h2 className="text-2xl font-heading font-bold text-brand-black">
            {step === 1 ? 'Book Service Online' : 'Booking Confirmed'}
          </h2>
          <button 
            onClick={resetAndClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-brand-black"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Service Selection */}
              <div>
                <label htmlFor="serviceId" className="block text-sm font-semibold text-gray-700 mb-1">Select Service</label>
                <select
                  id="serviceId"
                  name="serviceId"
                  required
                  value={formData.serviceId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none bg-white transition-all"
                >
                  <option value="" disabled>-- Choose a Service --</option>
                  {SERVICES.map(service => (
                    <option key={service.id} value={service.title}>{service.title}</option>
                  ))}
                  <option value="Other">Other / Not Listed</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar size={14} /> Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="timeSlot" className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Clock size={14} /> Preferred Time
                  </label>
                  <select
                    id="timeSlot"
                    name="timeSlot"
                    required
                    value={formData.timeSlot}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none bg-white transition-all"
                  >
                    <option value="" disabled>-- Select Time --</option>
                    <option value="Morning (8am - 12pm)">Morning (8am - 12pm)</option>
                    <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                    <option value="Evening (4pm - 6pm)">Evening (4pm - 6pm)</option>
                  </select>
                </div>
              </div>

              {/* Personal Info */}
              <div className="space-y-4 pt-2 border-t border-gray-100">
                <h3 className="font-bold text-gray-900">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Service Address (Street, City, Zip)"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                />
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Additional notes or details about the job..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary" fullWidth size="lg" className="shadow-lg">
                  CONFIRM BOOKING
                </Button>
                <p className="text-xs text-center text-gray-500 mt-3">
                  We will contact you shortly to confirm the appointment time.
                </p>
              </div>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle size={40} className="text-brand-green" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-brand-black mb-2">Booking Request Sent!</h3>
                <p className="text-gray-600 max-w-xs mx-auto">
                  Thanks, {formData.name}. We have received your request for <strong>{formData.serviceId}</strong> on <strong>{formData.date}</strong>.
                </p>
                <p className="text-gray-500 mt-4 text-sm">
                  We will call you at {formData.phone} within 24 hours to finalize the details.
                </p>
              </div>
              <Button onClick={resetAndClose} variant="outline" className="mt-4 !text-brand-black !border-brand-black hover:!bg-brand-black hover:!text-white">
                Close
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};