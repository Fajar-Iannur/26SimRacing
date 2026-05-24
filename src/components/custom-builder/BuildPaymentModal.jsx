import React, { useState } from 'react';
import { X, CheckCircle2, ChevronRight } from 'lucide-react';

const BuildPaymentModal = ({ isOpen, onClose, product }) => {
  const [email, setEmail] = useState('');
  const [sliderValue, setSliderValue] = useState(0);
  const [isPaid, setIsPaid] = useState(false);

  if (!isOpen) return null;

  const handleSlide = (e) => {
    const value = e.target.value;
    setSliderValue(value);

    if (value >= 100) {
      setIsPaid(true);
      
      setTimeout(() => {
        onClose();l
        setTimeout(() => {
          setIsPaid(false);
          setSliderValue(0);
          setEmail('');
        }, 500);
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-md p-6 md:p-8 relative animate-in fade-in slide-in-from-bottom-4 duration-300 shadow-2xl">
        
        {/* Close Button*/}
        {!isPaid && (
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors"
          >
            <X size={24} />
          </button>
        )}

        {isPaid ? (
          <div className="text-center py-8 animate-in zoom-in duration-500">
            <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
            <h2 className="text-2xl font-extrabold text-white mb-2 uppercase tracking-tight">Payment Complete!</h2>
            <p className="text-gray-400 text-sm">
              Ini adalah mock payment. Di dunia nyata, email {email || 'kamu'} akan menerima invoice, dan admin kami akan segera menghubungimu.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-extrabold text-white mb-2 uppercase tracking-tight">Checkout Build</h2>
            <p className="text-gray-400 text-sm mb-6">
              Amankan slot antrean custom build-mu. Masukkan email untuk koordinasi desain dengan admin.
            </p>

            <form className="space-y-5">
              {/* product informationt */}
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-lg border border-white/10">
                <span className="text-gray-300 font-medium text-sm">{product?.name || 'Custom Plate'}</span>
                <span className="text-red-500 font-extrabold">€{(product?.price || 0).toFixed(2)}</span>
              </div>

              {/* Input Email */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 text-white rounded-lg p-3 focus:ring-red-600 focus:border-red-600 outline-none transition-colors" 
                  placeholder="name@example.com" 
                  required
                />
              </div>

              {/* MOCK SLIDE TO PAY */}
              <div className="pt-4">
                <div className="relative w-full h-14 bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center border border-white/5 group">
                  
                  <span className={`absolute z-0 text-sm font-bold tracking-widest uppercase transition-opacity duration-300 ${sliderValue > 10 ? 'opacity-0' : 'text-gray-500 group-hover:text-white'}`}>
                    Slide to Mock Pay
                  </span>
                  
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderValue}
                    onChange={handleSlide}
                    className="absolute z-20 w-full h-full opacity-0 cursor-pointer"
                  />

                  <div
                    className="absolute left-0 top-0 h-full bg-red-600 pointer-events-none transition-all duration-75 flex items-center justify-end pr-2"
                    style={{ width: `${Math.max(sliderValue, 15)}%` }}
                  >
                    {/* white button */}
                    <div className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-red-600">
                      <ChevronRight size={20} className="font-extrabold" />
                    </div>
                  </div>

                </div>
              </div>

            </form>
          </>
        )}

      </div>
    </div>
  );
};

export default BuildPaymentModal;