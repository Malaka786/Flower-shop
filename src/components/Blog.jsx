import React from 'react';

const posts = [
  {
    id: 1,
    title: 'How to Keep Your Cut Flowers Fresh for Weeks',
    excerpt: 'Simple steps and hacks to extend the life of your fresh arrangements at home.',
    category: 'Flower Care',
    date: 'May 18, 2026',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    title: 'Trending Wedding Floral Colors for This Summer',
    excerpt: 'Explore the hottest floral color palettes and combinations for upcoming brides.',
    category: 'Wedding Inspiration',
    date: 'May 12, 2026',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    title: 'Choosing the Perfect Bouquet for Mother\'s Day',
    excerpt: 'A complete guide to matching flower types to your mom\'s unique personality.',
    category: 'Gift Guides',
    date: 'May 06, 2026',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80'
  }
];

export default function Blog() {
  return (
    <section className="py-16 md:py-24 bg-cream/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
            From Our Blog
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Read up on florist advice, flower care tips, and bridal inspiration from our design studio.
          </p>
          <div className="w-12 h-0.5 bg-primary/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden border border-cream hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Blog Image */}
              <div className="h-56 overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider text-sage px-3 py-1 rounded-full border border-cream">
                  {post.category}
                </span>
              </div>

              {/* Blog Content */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                    {post.date}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-charcoal group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-50">
                  <a
                    href="#"
                    className="text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-hover transition-colors inline-flex items-center space-x-1"
                  >
                    <span>Read More</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
