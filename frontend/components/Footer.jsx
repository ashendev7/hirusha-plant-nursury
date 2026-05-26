import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-900 via-emerald-900 to-green-800 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-green-700/50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold">Stay Connected 🌿</h3>
              <p className="text-green-100">
                Subscribe to get special offers, plant care tips, and updates!
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-green-600/30 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
              />
              <button className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2">
                <Send size={18} />
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-2 rounded-xl transform group-hover:rotate-12 transition-transform duration-300">
                <Leaf size={28} />
              </div>
              <span className="text-2xl font-bold">Hirusha</span>
            </div>
            <p className="text-green-100 leading-relaxed">
              Your trusted partner for fresh, healthy plants. Bringing nature to your doorstep since 2020.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-green-500 hover:scale-110 transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-green-500 hover:scale-110 transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-green-500 hover:scale-110 transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-green-300">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Shop Plants', 'Plant Care Guide', 'Delivery Info', 'Track Order'].map((link, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className="text-green-100 hover:text-white hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-green-300">Categories</h4>
            <ul className="space-y-3">
              {['Flower Plants', 'Fruit Plants', 'Decorative Plants', 'Indoor Plants', 'Outdoor Plants', 'Seeds & Bulbs'].map((category, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className="text-green-100 hover:text-white hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-green-300">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin size={20} className="text-green-400 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-green-100">
                  123 Green Street,<br />
                  Negombo, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone size={20} className="text-green-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-green-100">+94 77 123 4567</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail size={20} className="text-green-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-green-100">info@hirusha.lk</span>
              </li>
            </ul>

            {/* Store Hours */}
            <div className="mt-6 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-green-600/30">
              <h5 className="font-semibold text-green-300 mb-2">Store Hours</h5>
              <p className="text-sm text-green-100">Mon - Sat: 8:00 AM - 7:00 PM</p>
              <p className="text-sm text-green-100">Sunday: 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-700/50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-green-200">
            <p>© 2024 Hirusha Plant Nursery. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                Return Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}