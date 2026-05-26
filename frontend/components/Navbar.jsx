"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Leaf, Phone, MapPin, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scrolling when menu open
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => (document.body.style.overflow = "auto");
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 ? "bg-white/90 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl transform group-hover:rotate-12 transition-transform duration-300">
            <Leaf className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent">
            GreenLeaf
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {["Home", "Our Plants", "About Us", "Contact"].map((item, index) => {
            const href =
              item === "Home"
                ? "/"
                : item === "Our Plants"
                ? "/plants"
                : item === "About Us"
                ? "/about"
                : "/contact";
            return (
              <Link
                key={index}
                href={href}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
              >
                {item}
              </Link>
            );
          })}
        </div>

        {/* Desktop Contact Buttons */}
        <div className="hidden md:flex gap-3 items-center">
          <a
            href="tel:+94771234567"
            className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors duration-300"
          >
            <Phone size={18} />
            <span className="font-medium">+94 77 123 4567</span>
          </a>

          <Link
            href="/visit"
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <MapPin size={18} />
            <span className="font-semibold">Visit Us</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 hover:text-green-600 transition-colors duration-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } bg-white/95 backdrop-blur-lg border-t border-gray-200`}
      >
        <div className="px-6 py-4 space-y-4">
          <Link
            href="/"
            className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            href="/plants"
            className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Our Plants
          </Link>

          <Link
            href="/about"
            className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

          <a
            href="tel:+94771234567"
            className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors duration-300"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={18} />
            <span className="font-medium">+94 77 123 4567</span>
          </a>

          <Link
            href="/visit"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 w-full"
            onClick={() => setMenuOpen(false)}
          >
            <MapPin size={18} />
            <span className="font-semibold">Visit Us</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
