import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <section className="bg-sage text-white py-16 relative overflow-hidden">
      {/* Decorative leaf SVGs or circles */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
        <span className="text-[10px] uppercase font-bold tracking-widest bg-white/10 text-white/95 px-3 py-1 rounded-full">
          Get 10% Off Your First Order
        </span>
        <h2 className="font-serif text-3.5xl md:text-5xl font-medium tracking-tight">
          Join The Colorful Bunch!
        </h2>
        <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed">
          Subscribe to our newsletter to receive design tips, exclusive seasonal bouquets releases, and VIP promotions.
        </p>

        {submitted ? (
          <div className="bg-white/10 border border-white/20 rounded-2xl p-4 max-w-md mx-auto animate-scale-up flex items-center justify-center space-x-2">
            <Check className="w-5 h-5 text-white animate-bounce" />
            <span className="text-sm font-semibold">Welcome to the bunch! Check your inbox.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-charcoal placeholder-white/60 focus:placeholder-gray-400 border border-white/20 focus:border-white transition-all text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-4 bg-white text-sage hover:bg-cream font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span>Subscribing...</span>
              ) : (
                <>
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
