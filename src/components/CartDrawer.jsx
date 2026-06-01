import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, CreditCard, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        clearCart();
        setIsCartOpen(false);
      }, 2000);
    }, 1500);
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-cream animate-slide-in-right">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="font-serif text-2xl font-medium text-charcoal">Your Cart</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-charcoal hover:bg-cream rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Content / Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {checkoutComplete ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-sage-light text-sage flex items-center justify-center rounded-full text-3xl animate-bounce">
                  🌸
                </div>
                <h3 className="font-serif text-2xl font-medium text-charcoal">Order Placed!</h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  Thank you for shopping with Florenza. Your beautiful arrangement is being prepared with fresh blooms.
                </p>
              </div>
            ) : cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <span className="text-5xl text-gray-300">🥀</span>
                <h3 className="font-serif text-xl font-medium text-charcoal">Your cart is empty</h3>
                <p className="text-sm text-gray-400 max-w-xs">
                  It looks like you haven't added any flowers to your cart yet. Let's find something beautiful!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 text-sm font-semibold uppercase tracking-wider text-primary hover:text-primary-hover border-b border-primary pb-0.5"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex space-x-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl bg-cream flex-shrink-0"
                    />

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-charcoal text-sm leading-tight">
                            {item.name}
                          </h4>
                          <span className="text-sm font-semibold text-primary pl-2">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-sage font-medium uppercase tracking-wider mt-1">
                          Size: {item.size}
                        </p>
                        <p className="text-xs text-gray-400 italic mt-0.5">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>

                      {/* Quantity & Delete Controls */}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-gray-100 rounded-lg bg-gray-50 scale-90">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="p-1.5 text-gray-500 hover:text-charcoal transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-charcoal select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="p-1.5 text-gray-500 hover:text-charcoal transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-gray-400 hover:text-primary transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Block */}
          {!checkoutComplete && cart.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-cream/40 space-y-4">
              <div className="flex justify-between text-base font-semibold text-charcoal">
                <span>Subtotal</span>
                <span className="text-lg text-primary">${cartTotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 leading-normal">
                Shipping and taxes calculated at checkout. Free shipping applies to orders over $50.00!
              </p>
              <div className="space-y-2">
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className={`w-full py-4 px-6 rounded-xl flex items-center justify-center font-semibold text-sm uppercase tracking-wider text-white shadow-lg transition-all ${
                    checkingOut
                      ? 'bg-sage shadow-none'
                      : 'bg-primary hover:bg-primary-hover shadow-primary/10 active:scale-95'
                  }`}
                >
                  {checkingOut ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing Order...
                    </span>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Checkout Now
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
