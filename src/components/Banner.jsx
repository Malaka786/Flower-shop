import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Banner() {
  return (
    <section className="bg-cream/40 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Banner Image */}
        <div className="w-full h-[350px] md:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-cream relative group">
          <img
            src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
            alt="Flower arrangement workshop"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply" />
        </div>

        {/* Banner Text Details */}
        <div className="space-y-6 md:space-y-8">
          <span className="text-xs text-primary uppercase font-bold tracking-widest block">
            Premium Arrangement Service
          </span>
          <h2 className="font-serif text-3.5xl md:text-5xl font-medium tracking-tight text-charcoal leading-tight">
            Express Your Love!<br />Let Us Arrange a Smile For Her.
          </h2>
          <p className="text-sm md:text-base text-gray-500 leading-relaxed">
            Every arrangement we create is hand-made from scratch with love, using only the freshest daily cuts. Share your emotions with our premium arrangements designed for every occasion.
          </p>

          {/* Bullet checklist */}
          <ul className="space-y-3 pt-2">
            {[
              'Artisanal hand-crafted wrap designs & card options',
              '100% fresh flowers guarantee direct from growers',
              'Climate-controlled delivery to ensure pristine blossoms'
            ].map((text, i) => (
              <li key={i} className="flex items-start space-x-3 text-sm text-charcoal">
                <CheckCircle2 className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <a
              href="#products-section"
              className="inline-block px-8 py-4 bg-primary hover:bg-primary-hover text-white text-xs md:text-sm font-bold uppercase tracking-wider rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
            >
              Order Custom Design
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
