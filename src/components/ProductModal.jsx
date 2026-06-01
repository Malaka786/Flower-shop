import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, Star, Heart, Plus, Minus, ShoppingBag } from 'lucide-react';

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('Standard');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
      setQuantity(1);
      setSize('Standard');
      setIsWishlisted(false);
      setAddedMessage(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  // Price modifiers based on size
  const priceModifier = {
    'Standard': 0,
    'Deluxe': 10.00,
    'Premium': 20.00
  };
  const activePrice = selectedProduct.price + priceModifier[size];

  const handleAddToCart = () => {
    const productWithMod = {
      ...selectedProduct,
      price: activePrice
    };
    addToCart(productWithMod, quantity, size);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      setSelectedProduct(null);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="fixed inset-0"
        onClick={() => setSelectedProduct(null)}
      />
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-cream z-10 flex flex-col md:flex-row animate-scale-up max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-charcoal hover:bg-gray-100 rounded-full transition-colors z-20"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Product Image */}
        <div className="w-full md:w-1/2 h-[350px] md:h-[500px] relative bg-cream">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="w-full h-full object-cover"
          />
          {selectedProduct.originalPrice && (
            <span className="absolute top-6 left-6 px-3 py-1 text-xs font-semibold bg-primary text-white uppercase tracking-wider rounded-full">
              Sale
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            {/* Category / Tags */}
            <span className="text-xs text-sage uppercase font-semibold tracking-widest block mb-2">
              {selectedProduct.category}
            </span>
            
            {/* Title */}
            <h2 className="font-serif text-3xl font-medium text-charcoal mb-3">
              {selectedProduct.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 fill-current ${
                      i < Math.floor(selectedProduct.rating) ? 'text-gold' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-charcoal">{selectedProduct.rating}</span>
              <span className="text-xs text-gray-400 border-l border-gray-200 pl-2">
                12 reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-3 mb-6">
              <span className="text-3xl font-bold text-primary">
                ${activePrice.toFixed(2)}
              </span>
              {selectedProduct.originalPrice && size === 'Standard' && (
                <span className="text-lg text-gray-400 line-through">
                  ${selectedProduct.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Divider */}
            <hr className="border-gray-100 my-4" />

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {selectedProduct.description}
            </p>

            {/* Flower details */}
            <div className="bg-cream/50 rounded-2xl p-4 mb-6">
              <span className="text-xs font-semibold text-charcoal uppercase block mb-1">
                Stem Composition:
              </span>
              <span className="text-sm italic text-gray-600">
                {selectedProduct.flowers}
              </span>
            </div>

            {/* Size Options */}
            <div className="mb-6">
              <span className="text-xs font-semibold text-charcoal uppercase tracking-wider block mb-3">
                Select Arrangement Size:
              </span>
              <div className="grid grid-cols-3 gap-3">
                {['Standard', 'Deluxe', 'Premium'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold uppercase transition-all ${
                      size === sz
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-gray-200 hover:border-gray-400 text-gray-500'
                    }`}
                  >
                    <div>{sz}</div>
                    <div className="text-[10px] font-normal lowercase text-gray-400 mt-0.5">
                      {sz === 'Standard' ? 'Base price' : `+$${priceModifier[sz].toFixed(2)}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div>
            <div className="flex items-center space-x-4">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-200 rounded-xl bg-white">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-3 text-gray-500 hover:text-charcoal hover:bg-gray-50 transition-colors rounded-l-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-semibold text-charcoal select-none">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-3 text-gray-500 hover:text-charcoal hover:bg-gray-50 transition-colors rounded-r-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={addedMessage}
                className={`flex-1 py-4 px-6 rounded-xl flex items-center justify-center font-semibold text-sm uppercase tracking-wider shadow-lg shadow-primary/20 transition-all ${
                  addedMessage
                    ? 'bg-sage text-white shadow-none'
                    : 'bg-primary hover:bg-primary-hover text-white active:scale-95'
                }`}
              >
                {addedMessage ? (
                  <span>Added successfully!</span>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 border rounded-xl transition-all ${
                  isWishlisted
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-gray-400 text-gray-400 hover:text-charcoal'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
