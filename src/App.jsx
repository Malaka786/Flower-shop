import React from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import Banner from './components/Banner';
import Testimonials from './components/Testimonials';
import Experts from './components/Experts';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

// Global Overlay Modals
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import SearchModal from './components/SearchModal';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white flex flex-col font-sans select-none antialiased">
        {/* Navigation & Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-grow">
          {/* Hero Banner Carousel */}
          <Hero />

          {/* Core Perks Strip */}
          <Features />

          {/* Products Catalogues (New & Featured tabbed sections) */}
          <Products />

          {/* Express Love Banner */}
          <Banner />

          {/* Testimonial Quote slider */}
          <Testimonials />

          {/* Expert Florists */}
          <Experts />

          {/* blog Articles */}
          <Blog />

          {/* email capture */}
          <Newsletter />
        </main>

        {/* Footer */}
        <Footer />

        {/* Global Slide-overs & Overlay Modals */}
        <CartDrawer />
        <ProductModal />
        <SearchModal />
      </div>
    </CartProvider>
  );
}
