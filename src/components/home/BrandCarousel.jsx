import React from 'react';

const brands = [
  { id: 1, name: 'MOZA Racing', logo: '/logo/moza1.jpg' },
  { id: 2, name: 'Fanatec', logo: '/logo/fanateclogo.jpg' },
  { id: 3, name: 'Simagic', logo: '/logo/simagic.png' },
  { id: 4, name: 'Asetek SimSports', logo: '/logo/asetek-simsports-logo.jpg' },
  { id: 5, name: 'Cube Controls', logo: '/logo/Cube-Controls-logo.png' }
];

const BrandCarousel = () => {
  return (
    <div className="w-full bg-[#0a0a0a] border-y border-white/5 py-8 md:py-12 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <p className="text-center text-gray-500 text-sm font-semibold tracking-widest uppercase mb-6 md:mb-8">
          Trusted and Supported Brands
        </p>
        
        {/* logo container */}
        <div className="flex items-center justify-start md:justify-center gap-12 md:gap-24 overflow-x-auto hide-scrollbar snap-x snap-mandatory px-4 md:px-0">
          {brands.map((brand) => (
            <div 
              key={brand.id} 
              className="shrink-0 snap-center flex items-center justify-center group"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="h-8 md:h-12 w-auto max-w-37.5 object-contain transition-all duration-300 ease-in-out brightness-[0.7] 
                           group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 group-hover:scale-110"
                // Fallback 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              {/* Fallback text */}
              <span className="hidden text-xl font-bold text-gray-400 group-hover:text-white transition-colors duration-300">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BrandCarousel;