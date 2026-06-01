import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80 pt-16 pb-8 border-t border-charcoal/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12 mb-8">
        
        {/* Branding / Details */}
        <div className="space-y-4">
          <a href="#" className="font-serif text-3xl font-bold tracking-tight text-white">
            Florenza<span className="text-primary text-4xl">.</span>
          </a>
          <p className="text-xs text-white/60 leading-relaxed">
            Beautifully designed seasonal arrangements and fresh floral bouquets curated by local expert florists. Delivered fresh to your doorstep.
          </p>
          <div className="space-y-2 pt-2 text-xs text-white/70">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Colombo 7, Colombo</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
              <span>+94 760000000</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              <span>support@Florenzaflowers.com</span>
            </div>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-widest">
            Information
          </h4>
          <ul className="space-y-2 text-xs text-white/60">
            <li><a href="#" className="hover:text-primary transition-colors">About Our Studio</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Our Floral Farms</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers at Florenza</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Press & Media</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Affiliate Program</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-widest">
            Shop Collections
          </h4>
          <ul className="space-y-2 text-xs text-white/60">
            <li><a href="#" className="hover:text-primary transition-colors">Mother's Day Bouquets</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Spring Fields Collection</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Anniversary Flowers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Sympathy Arrangements</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Custom Designer Pick</a></li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-widest">
            Customer Service
          </h4>
          <ul className="space-y-2 text-xs text-white/60">
            <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Shipping & Delivery Info</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Track Your Bouquet</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Frequently Asked Questions</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
        
        {/* Socials & Copyright */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Social Icons */}
          <div className="flex space-x-3 text-white/60">
            <a href="#" className="p-2 bg-white/5 hover:bg-primary hover:text-white rounded-full transition-all" title="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-primary hover:text-white rounded-full transition-all" title="Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-primary hover:text-white rounded-full transition-all" title="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-primary hover:text-white rounded-full transition-all" title="YouTube">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          </div>
          <span>&copy; {new Date().getFullYear()} Florenza. All rights reserved.</span>
        </div>

        {/* Payment Icons */}
        <div className="flex items-center space-x-2">
          {['Visa', 'Mastercard', 'Maestro', 'Amex', 'PayPal'].map((pay) => (
            <span
              key={pay}
              className="px-2 py-1 bg-white/5 rounded border border-white/10 font-sans text-[10px] tracking-wide text-white/60 uppercase font-semibold"
            >
              {pay}
            </span>
          ))}
        </div>

      </div>
    </footer>
  );
}
