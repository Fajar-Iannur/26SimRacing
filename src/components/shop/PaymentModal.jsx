import React, { useState } from 'react';
import { X, CheckCircle2, ChevronRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext'; 

const PaymentModal = ({ isOpen, onClose }) => {
  const [sliderValue, setSliderValue] = useState(0);
  const [isPaid, setIsPaid] = useState(false);
  
  const { totalCartPrice, totalItems, clearCart } = useCart();

  if (!isOpen) return null;

  const handleSlide = (e) => {
    const value = e.target.value;
    setSliderValue(value);

    if (value >= 100) {
      setIsPaid(true);
      setTimeout(() => {
        onClose();
        setTimeout(() => {
          setIsPaid(false);
          setSliderValue(0);
          clearCart(); 
        }, 500);
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-md p-6 md:p-8 relative animate-in fade-in slide-in-from-bottom-4 duration-300 shadow-2xl">
        
        {!isPaid && (
          <button onClick={onClose} className="absolute top-5 right-5 text-gray-500 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        )}

        {isPaid ? (
          <div className="text-center py-8 animate-in zoom-in duration-500">
            <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
            <h2 className="text-2xl font-extrabold text-white mb-2 uppercase tracking-tight">Payment Complete!</h2>
            <p className="text-gray-400 text-sm">Your racing gear order is being processed. Get ready to hit the track!</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart className="text-red-500" size={28} />
              <h2 className="text-2xl font-extrabold text-white uppercase tracking-tight">Checkout</h2>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Complete this mock-up payment to see our interactive checkout features.
            </p>

            <div className="space-y-5">
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-lg border border-white/10">
                <span className="text-gray-300 font-medium text-sm">Total Belanja ({totalItems} Item)</span>
                <span className="text-red-500 font-extrabold">€{(totalCartPrice || 0).toFixed(2)}</span>
              </div>

              {/* SLIDE TO PAY */}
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
                    <div className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-red-600">
                      <ChevronRight size={20} className="font-extrabold" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default PaymentModal;