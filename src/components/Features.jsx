import React from 'react';
import { Truck, PhoneCall, ShieldCheck, RefreshCw } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Truck,
    title: 'Free Shipping',
    description: 'On all orders above $50.00',
    color: 'bg-rose-50 text-primary'
  },
  {
    id: 2,
    icon: PhoneCall,
    title: 'Support 24/7',
    description: 'Call us anytime for questions',
    color: 'bg-emerald-50 text-sage'
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: 'Safe Payment',
    description: '100% secure checkout systems',
    color: 'bg-indigo-50 text-indigo-600'
  },
  {
    id: 4,
    icon: RefreshCw,
    title: 'Return & Exchange',
    description: '30-day money-back guarantee',
    color: 'bg-amber-50 text-amber-600'
  }
];

export default function Features() {
  return (
    <section className="py-12 bg-white max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feat) => {
          const IconComponent = feat.icon;
          return (
            <div
              key={feat.id}
              className="flex items-center space-x-4 p-6 rounded-2xl border border-cream hover:shadow-lg hover:shadow-cream/50 hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className={`p-4 rounded-xl ${feat.color} group-hover:scale-110 transition-transform duration-300`}>
                <IconComponent className="w-6 h-6" />
              </div>

              {/* Text */}
              <div>
                <h3 className="font-semibold text-charcoal text-sm uppercase tracking-wider">
                  {feat.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1 leading-tight">
                  {feat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
