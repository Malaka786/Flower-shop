import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    tagline: 'Collection Mother\'s Day',
    title: 'HAPPY MOTHER\'S DAY!',
    description: 'Buy ready-made bouquets with delivery to make her day unforgettable.',
    image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=1200&q=80',
    btnText: 'Shop Now'
  },
  {
    id: 2,
    tagline: 'Spring Collection 2026',
    title: 'EMBRACE THE SPRING BLOOMS',
    description: 'Fresh field flowers and vibrant lilies handcrafted by local artisans.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80',
    btnText: 'Explore Spring'
  },
  {
    id: 3,
    tagline: 'Exclusive Weddings',
    title: 'ELEGANCE FOR YOUR SPECIAL DAY',
    description: 'Tailored floral decorations, table centerpieces, and bridal bouquets.',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1200&q=80',
    btnText: 'Wedding Consultation'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    if (animating) return;
    setAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setAnimating(false), 8000);
  };

  const handleNext = () => {
    if (animating) return;
    setAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setAnimating(false), 8000);
  };

  return (
    <section className="relative w-full bg-cream h-[500px] md:h-[650px] overflow-hidden flex items-center">
      {/* Slides Container */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background image overlay */}
            <div className="absolute inset-0 md:left-1/2 w-full md:w-1/2 h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-transparent z-10 md:block hidden" />
              <div className="absolute inset-0 bg-cream/70 z-10 md:hidden block" />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center transform scale-105 animate-pulse-slow"
              />
            </div>

            {/* Slide Text Content */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex flex-col justify-center relative z-20 w-full md:w-1/2 md:mr-auto">
              <div className="space-y-4 md:space-y-6">
                <span className="text-xs md:text-sm font-semibold tracking-widest text-primary uppercase inline-block animate-slide-up">
                  {slide.tagline}
                </span>
                <h1 className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal leading-tight animate-slide-up delay-100">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-lg text-gray-600 max-w-md leading-relaxed animate-slide-up delay-200">
                  {slide.description}
                </p>
                <div className="pt-2 animate-slide-up delay-300">
                  <a
                    href="#products-section"
                    className="inline-block px-8 py-4 bg-primary hover:bg-primary-hover text-white text-xs md:text-sm font-bold uppercase tracking-wider rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                  >
                    {slide.btnText}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-charcoal/10 bg-white/70 hover:bg-white text-charcoal hover:shadow-md transition-all active:scale-90"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-charcoal/10 bg-white/70 hover:bg-white text-charcoal hover:shadow-md transition-all active:scale-90"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-primary w-6' : 'bg-charcoal/20 hover:bg-charcoal/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
