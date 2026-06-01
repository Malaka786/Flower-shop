import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

export default function Header() {
  const { setIsCartOpen, setIsSearchOpen, cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full z-40 relative">
      {/* Top Banner */}
      <div className="bg-charcoal text-white text-center py-2 px-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300">
        Free shipping on all arrangements over $50.00!
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full py-4 px-6 md:px-12 flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'fixed top-0 left-0 right-0 glass shadow-md py-3 border-b border-cream animate-slide-down'
            : 'bg-white border-b border-gray-50'
        }`}
      >
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-charcoal hover:bg-cream rounded-xl transition-all"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <div className="flex items-center">
          <a href="#" className="font-serif text-3xl font-bold tracking-tight text-charcoal flex items-center">
            Florenza<span className="text-primary text-4xl leading-none">.</span>
          </a>
        </div>

        {/* Desktop Menu Links */}
        <ul className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-widest uppercase text-charcoal/70">
          <li>
            <a href="#" className="hover:text-primary transition-colors text-primary font-bold">
              Home
            </a>
          </li>
          <li className="relative group">
            <a href="#" className="hover:text-primary transition-colors flex items-center">
              Shop
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-primary transition-colors">
              Pages
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-primary transition-colors">
              Blog
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-primary transition-colors">
              Contact
            </a>
          </li>
        </ul>

        {/* Icon Controls */}
        <div className="flex items-center space-x-4 md:space-x-6">
          {/* Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-charcoal hover:text-primary hover:bg-cream rounded-full transition-all"
            title="Search Products"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* User Button */}
          <button
            className="p-2 text-charcoal hover:text-primary hover:bg-cream rounded-full transition-all"
            title="User Profile"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Cart Icon with count badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-2 text-charcoal hover:text-primary hover:bg-cream rounded-full transition-all relative"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-white border-b border-cream shadow-xl z-30 animate-fade-in p-6">
          <ul className="flex flex-col space-y-4 text-sm font-bold tracking-widest uppercase text-charcoal">
            <li>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors text-primary block py-2 border-b border-gray-50"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors block py-2 border-b border-gray-50"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors block py-2 border-b border-gray-50"
              >
                Pages
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors block py-2 border-b border-gray-50"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors block py-2"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
