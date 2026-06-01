import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    quote: "I've been ordering flowers from Florenza for years, and they always deliver fresh, beautiful, and artistic bouquets. Their attention to wrapper details and prompt delivery makes them the best florist in town. Highly recommended!",
    author: "Sophia Lee",
    role: "Verified Customer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: 2,
    quote: "The bridal bouquets and wedding arrangements Florenza created for our special day were absolute masterpieces! The team was super helpful during consultation and made our floral vision come alive beautifully.",
    author: "Emily Watson",
    role: "Wedding Client",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: 3,
    quote: "Exceptional same-day delivery service. I ordered a bouquet of pink tulips for my mother's birthday in the morning, and it arrived in a gorgeous climate-controlled box right on time. She loved them so much!",
    author: "Oliver Brown",
    role: "Regular Buyer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section className="bg-cream/30 py-20 relative overflow-hidden">
      {/* Decorative foliage elements */}
      <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
        <Quote className="w-12 h-12 text-primary/30 mx-auto transform rotate-180" />
        
        {/* Carousel Items Container */}
        <div className="h-[220px] md:h-[180px] flex items-center justify-center">
          {reviews.map((rev, index) => (
            <div
              key={rev.id}
              className={`space-y-6 transition-all duration-700 absolute max-w-2xl px-4 ${
                index === active
                  ? 'opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <p className="font-serif italic text-lg md:text-xl text-charcoal/80 leading-relaxed">
                "{rev.quote}"
              </p>
              
              <div className="flex justify-center text-gold space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-gold" />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Profile / Details */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
            <img
              src={reviews[active].avatar}
              alt={reviews[active].author}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="font-serif font-bold text-charcoal text-base">
              {reviews[active].author}
            </h4>
            <p className="text-xs text-sage font-medium uppercase tracking-wider mt-0.5">
              {reviews[active].role}
            </p>
          </div>
        </div>

        {/* Arrow Navigation */}
        <div className="flex justify-center items-center space-x-4 pt-4">
          <button
            onClick={handlePrev}
            className="p-2 border border-charcoal/10 rounded-full hover:bg-white text-gray-500 hover:text-charcoal hover:shadow-sm transition-all active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 border border-charcoal/10 rounded-full hover:bg-white text-gray-500 hover:text-charcoal hover:shadow-sm transition-all active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
