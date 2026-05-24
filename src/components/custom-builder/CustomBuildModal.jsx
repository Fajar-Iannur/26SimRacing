import React, { useState } from 'react';
import { X } from 'lucide-react';

const CustomBuildModal = ({ isOpen, onClose, product }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [concept, setConcept] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Consultation request sent! Admin will contact you soon.`);
    onClose();
    // Reset form setelah sukses submit
    setName('');
    setEmail('');
    setConcept('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-lg p-6 md:p-8 relative animate-in fade-in slide-in-from-bottom-4 duration-300">
        
        {/* Tombol Close */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-extrabold text-white mb-2 uppercase tracking-tight">Start Your Build</h2>
        <p className="text-gray-400 text-sm mb-6">Leave your contact, and our admin will contact you soon to discuss the specifications of your dream steering wheel.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg p-3 focus:ring-red-600 focus:border-red-600 outline-none transition-colors" 
              placeholder="Full Name or Nickname" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">WhatsApp / Email</label>
            <input 
              type="text" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg p-3 focus:ring-red-600 focus:border-red-600 outline-none transition-colors" 
              placeholder="WhatsApp or Active Email" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Build Concept (Optional)</label>
            <textarea 
              rows="3" 
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              className="w-full bg-black/50 border border-white/10 text-white rounded-lg p-3 focus:ring-red-600 focus:border-red-600 outline-none transition-colors" 
              placeholder="For example: I want a GT3 style steering wheel with suede grips."
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-lg mt-2 transition-all active:scale-95 uppercase tracking-widest text-sm"
          >
            Send
          </button>
        </form>

      </div>
    </div>
  );
};

export default CustomBuildModal;