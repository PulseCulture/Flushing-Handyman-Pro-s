import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMPANY_NAME, COMPANY_PHONE } from '../constants';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-fadeIn overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
          <h2 className="text-2xl font-heading font-bold text-brand-black">Privacy Policy</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-brand-black"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto text-gray-600 space-y-6">
           {/* Policy Text */}
           <div>
             <h3 className="text-lg font-bold text-brand-black mb-2">1. Introduction</h3>
             <p className="leading-relaxed">
               At {COMPANY_NAME}, we value your privacy. This policy explains how we collect, use, and protect your personal information when you use our website or services.
             </p>
           </div>
           
           <div>
             <h3 className="text-lg font-bold text-brand-black mb-2">2. Information Collection</h3>
             <p className="leading-relaxed">
               We collect information that you voluntarily provide to us, including your name, phone number, email address, and home address when you request an estimate or schedule a service.
             </p>
           </div>
           
           <div>
             <h3 className="text-lg font-bold text-brand-black mb-2">3. Use of Information</h3>
             <p className="leading-relaxed">
               We use your information solely to:
               <ul className="list-disc pl-5 mt-2 space-y-1">
                 <li>Provide the services you requested.</li>
                 <li>Communicate with you regarding your project, quotes, or appointments.</li>
                 <li>Improve our customer service.</li>
               </ul>
             </p>
           </div>

           <div>
             <h3 className="text-lg font-bold text-brand-black mb-2">4. Data Protection</h3>
             <p className="leading-relaxed">
               We do not sell, trade, or rent your personal identification information to others. We implement appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access.
             </p>
           </div>

           <div>
             <h3 className="text-lg font-bold text-brand-black mb-2">5. Contact Us</h3>
             <p className="leading-relaxed">
               If you have any questions about this Privacy Policy, please contact us at {COMPANY_PHONE}.
             </p>
           </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end z-10">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-orange text-white font-bold rounded hover:bg-orange-700 transition-colors shadow-sm"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
