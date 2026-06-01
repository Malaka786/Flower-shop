import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { X, Search, ShoppingBag } from 'lucide-react';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, setSelectedProduct, addToCart } = useCart();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.flowers.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-cream animate-scale-up">
        {/* Search Header */}
        <div className="flex items-center px-6 py-4 border-b border-gray-100">
          <Search className="w-6 h-6 text-gray-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for bouquets, roses, tulips, peonies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-charcoal placeholder-gray-400 text-lg border-0 focus:ring-0 focus:outline-none"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-gray-400 hover:text-charcoal hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-6">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-gray-500">
              <p className="font-serif italic text-lg mb-2">What are you looking for today?</p>
              <p className="text-sm">Try searching for "peony", "tulip", "vase", or "sale"</p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-4">
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                Search Results ({results.length})
              </p>
              {results.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 hover:bg-cream rounded-xl transition-all group"
                >
                  <div
                    className="flex items-center space-x-4 cursor-pointer flex-1"
                    onClick={() => {
                      setSelectedProduct(product);
                      setIsSearchOpen(false);
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <h4 className="font-medium text-charcoal group-hover:text-primary transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs text-gray-500 italic mt-0.5">{product.flowers}</p>
                      <p className="text-sm font-semibold text-primary mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="p-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl transition-all"
                    title="Add to Cart"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="font-serif italic text-lg mb-2">No bouquets found</p>
              <p className="text-sm">We couldn't find anything matching "{query}". Try checking the spelling.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
