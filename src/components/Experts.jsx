import React from 'react';

const experts = [
  {
    id: 1,
    name: 'Emma Morrison',
    role: 'Lead Florist',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    id: 2,
    name: 'Hannah Lee',
    role: 'Event Coordinator',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    id: 3,
    name: 'Sarah Smith',
    role: 'Senior Florist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    id: 4,
    name: 'Ashley Davis',
    role: 'Gift Designer',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80'
  }
];

export default function Experts() {
  return (
    <section className="py-16 md:py-24 bg-white max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      <div className="text-center space-y-3">
        <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
          Flower Experts
        </h2>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Meet our highly talented and creative florists who handcraft each bouquet to perfection.
        </p>
        <div className="w-12 h-0.5 bg-primary/30 mx-auto" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {experts.map((expert) => (
          <div key={expert.id} className="text-center group flex flex-col items-center">
            {/* Image Circle Container */}
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-cream shadow-md relative mb-4">
              <img
                src={expert.image}
                alt={expert.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-xs bg-primary px-3 py-1.5 rounded-full shadow-lg">
                  View Profile
                </span>
              </div>
            </div>

            {/* Details */}
            <h4 className="font-serif text-base font-semibold text-charcoal group-hover:text-primary transition-colors">
              {expert.name}
            </h4>
            <p className="text-xs text-sage font-medium uppercase tracking-wider mt-1">
              {expert.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
