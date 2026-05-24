import React, { useState } from 'react';
import HeroSlider from '../components/home/HeroSlider';
import ProductCard from '../components/shop/ProductCard';
import { products } from '../data/mockProducts';
import BuildPaymentModal from '../components/custom-builder/BuildPaymentModal';
import CustomBuildModal from '../components/custom-builder/CustomBuildModal';
import { X } from 'lucide-react';

const Builder = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const customWheelData = products.find(product => product.brand === "26SIMRACING" || product.id === 6);

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col pb-24 relative">

      <HeroSlider />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-16 md:mt-24">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight uppercase mb-4">
            Bespoke Engineering
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Every racer has a unique style. Start with a single carbon blank, and let's design the ultimate weapon, precisely tailored to your hand.
          </p>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-full max-w-md">
            {customWheelData ? (
              <ProductCard product={customWheelData} onBuildClick={() => setIsModalOpen(true)} />
            ) : (
              <p className="text-white text-center">Custom product data not found.</p>
            )}
          </div>
        </div>
      </div>

      {/* --- (POP-UP FORM) --- */}
      <CustomBuildModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={customWheelData}
      />

    </div>
  );
};

export default Builder;