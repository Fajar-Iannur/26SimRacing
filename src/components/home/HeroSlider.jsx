import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    image: "redbull back.jpeg",
    title: "UNLEASH THE RIDER WITHIN",
    subtitle: "CRITICAL PRECISION, PERFORMANCE & FEEL.",
  },
  {
    id: 2,
    image: "Invicta Formula.png",
    title: "BUILD YOUR LEGACY",
    subtitle: "Custom designs & replicas for true enthusiasts.",
  },
  {
    id: 3,
    image: "customwheel2.png",
    title: "DIRECT DRIVE REVOLUTION",
    subtitle: "Feel every bump, every curb, every traction loss.",
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  // Auto Slide
  useEffect(() => {
    const autoSlideTimer = setInterval(() => {
      nextSlide();
    }, 3500); 

    return () => clearInterval(autoSlideTimer);
  }, [current]);

  return (
    <div className="relative w-full h-125 md:h-175 bg-[#050505] overflow-hidden flex items-center justify-center">
      
      {/* Slider Container */}
      <div className="relative w-full max-w-screen-2xl h-full flex items-center justify-center">
        {slides.map((slide, index) => {
          let positionClass = "opacity-0 scale-75 z-0 translate-x-0";
          let imageFilter = "blur-md brightness-50"; 
          let textDisplay = "hidden";

          if (index === current) {
            positionClass = "opacity-100 scale-100 z-20 translate-x-0 shadow-2xl";
            imageFilter = "blur-none brightness-100";
            textDisplay = "flex";
          } else if (index === current - 1 || (current === 0 && index === length - 1)) {
            positionClass = "opacity-40 scale-90 z-10 -translate-x-2/4 md:-translate-x-1/2 cursor-pointer";
          } else if (index === current + 1 || (current === length - 1 && index === 0)) {
            positionClass = "opacity-40 scale-90 z-10 translate-x-2/4 md:translate-x-1/2 cursor-pointer";
          }

          return (
            <div 
              key={slide.id}
              className={`absolute w-4/5 md:w-2/3 h-3/4 md:h-4/5 transition-all duration-700 ease-in-out rounded-xl overflow-hidden ${positionClass}`}
              onClick={() => {
                if (index === current - 1 || (current === 0 && index === length - 1)) prevSlide();
                if (index === current + 1 || (current === length - 1 && index === 0)) nextSlide();
              }}
            >
              <img 
                src={slide.image} 
                alt={slide.title} 
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${imageFilter}`}
              />
              
              <div className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex-col justify-end p-8 md:p-16 text-center ${textDisplay}`}>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide mb-2 md:mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-gray-300 text-sm md:text-lg mb-6 md:mb-8 font-medium">
                  {slide.subtitle}
                </p>
                <div className="flex justify-center gap-4">
                  <Link to="/shop" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-bold transition-colors">
                    Explore Wheels
                  </Link>
                  <Link to="/builder" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-md font-bold transition-all">
                    Custom Builder
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* arrow navigation */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 md:left-12 z-30 p-3 md:p-4 rounded-full bg-black/40 hover:bg-red-600 border border-white/10 text-white backdrop-blur-sm transition-all"
      >
        <ChevronLeft size={32} />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 md:right-12 z-30 p-3 md:p-4 rounded-full bg-black/40 hover:bg-red-600 border border-white/10 text-white backdrop-blur-sm transition-all"
      >
        <ChevronRight size={32} />
      </button>

    </div>
  );
};

export default HeroSlider;