import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { Eye, ShoppingBag, Heart, Star } from 'lucide-react';

export default function Products() {
  const { addToCart, setSelectedProduct } = useCart();
  const [activeTab, setActiveTab] = useState('all');
  const [wishlist, setWishlist] = useState([]);
  const [animatingTab, setAnimatingTab] = useState(false);

  // New Products: Filter items with "new" tag
  const newProducts = products.filter((p) => p.tags.includes('new')).slice(0, 4);

  // Featured Items: Filter items by active tab
  const getFeaturedProducts = () => {
    if (activeTab === 'all') return products.slice(0, 8); // top 8 items
    return products.filter((p) => p.category === activeTab);
  };

  const handleTabChange = (tabId) => {
    setAnimatingTab(true);
    setTimeout(() => {
      setActiveTab(tabId);
      setAnimatingTab(false);
    }, 250); // Matches transition time
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Product Card Component (reusable)
  const ProductCard = ({ product }) => {
    const isLiked = wishlist.includes(product.id);
    return (
      <div className="group flex flex-col items-center text-center animate-fade-in relative">
        {/* Card Thumbnail Container */}
        <div className="w-full aspect-square relative rounded-2xl overflow-hidden bg-cream mb-4 border border-cream shadow-xs">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col space-y-2 z-15">
            {product.tags.includes('new') && (
              <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-sage text-white rounded-full">
                New
              </span>
            )}
            {product.originalPrice && (
              <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-primary text-white rounded-full">
                Sale
              </span>
            )}
          </div>

          {/* Actions Hover Overlay */}
          <div className="absolute inset-0 bg-charcoal/20 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-10">
            {/* Add to Wishlist */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-full shadow-md transition-all duration-300 hover:scale-110 active:scale-95 ${
                isLiked
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-500 hover:text-primary'
              }`}
              title="Add to Wishlist"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>

            {/* Quick View */}
            <button
              onClick={() => setSelectedProduct(product)}
              className="p-3 bg-white text-gray-500 hover:text-primary rounded-full shadow-md transition-all duration-300 hover:scale-110 active:scale-95"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(product, 1)}
              className="p-3 bg-primary hover:bg-primary-hover text-white rounded-full shadow-md transition-all duration-300 hover:scale-110 active:scale-95"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div className="px-2">
          {/* Rating */}
          <div className="flex justify-center text-gold mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 fill-current ${
                  i < Math.floor(product.rating) ? 'text-gold' : 'text-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Name */}
          <h4
            onClick={() => setSelectedProduct(product)}
            className="font-serif text-base font-medium text-charcoal hover:text-primary cursor-pointer transition-colors line-clamp-1 mb-1"
          >
            {product.name}
          </h4>

          {/* Price */}
          <div className="flex items-center justify-center space-x-2">
            <span className="font-semibold text-primary text-sm">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="products-section" className="py-16 md:py-24 space-y-24 bg-white max-w-7xl mx-auto px-6 md:px-12">
      
      {/* 1. New Products Section */}
      <div className="space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
            New Products
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Discover our latest handcrafted seasonal flower bouquets freshly made to order.
          </p>
          <div className="w-12 h-0.5 bg-primary/30 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* 2. Featured Items Section */}
      <div className="space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
            Featured Items
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Explore our curated collections of standard bouquets, best sellers, and special design models.
          </p>
          <div className="w-12 h-0.5 bg-primary/30 mx-auto mb-6" />

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-3 pt-4">
            {[
              { id: 'all', label: 'All Collection' },
              { id: 'bouquets', label: 'Bouquets' },
              { id: 'special', label: 'Special Occasions' },
              { id: 'sellers', label: 'Best Sellers' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-2 px-5 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'border-primary bg-primary text-white shadow-md shadow-primary/10'
                    : 'border-gray-200 hover:border-gray-400 text-gray-500 bg-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Products Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 transition-opacity duration-300 ${
            animatingTab ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {getFeaturedProducts().map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

    </section>
  );
}
