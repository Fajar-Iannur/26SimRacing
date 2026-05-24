import React from 'react';
import { Link } from 'react-router-dom';
import { Settings2 } from 'lucide-react';

const BuilderCTA = () => {
  return (
    <div className="relative w-full py-24 md:py-32 bg-[#050505] overflow-hidden flex items-center justify-center border-t border-white/10">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/carbonfiber.jpg"
          alt="Custom Builder Workshop" 
          className="w-full h-full object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#050505] via-black/50 to-[#050505]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center">
        <div className="bg-white/10 p-4 rounded-full mb-6 border border-white/20 backdrop-blur-md">
          <Settings2 size={40} className="text-red-500" />
        </div>
        
        <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight uppercase mb-6 drop-shadow-xl">
          Create Your <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-500">Custom Legacy</span>
        </h2>
        
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl font-medium">
          Can't find the perfect wheel? Build it from scratch. Choose your plate, grips, encoders, and switches. We'll assemble the ultimate weapon for your rig.
        </p>
        
        <Link 
          to="/builder" 
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600"
        >
          START CUSTOM BUILDER
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>

    </div>
  );
};

export default BuilderCTA;