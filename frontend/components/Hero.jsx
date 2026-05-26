"use client";

import React, { useEffect, useState } from "react";
import { Leaf, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {

  const heroImages = [
    "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800",
    "https://images.unsplash.com/photo-1492496913980-501348b61469?w=800",
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 3500); // change every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Background blobs animated by Framer Motion */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -50, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            x: [0, -20, 30, 0],
            y: [0, 40, -30, 0],
            scale: [1, 1.12, 0.92, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            x: [0, 20, -30, 0],
            y: [0, -30, 40, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>






      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
            Grow Your Space
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mt-2">
              With Nature
            </span>
          </h1>

          <motion.p
          >
            Discover healthy flower plants, fruit plants & decorative greenery
            that bring life to your home
          </motion.p>

          {/* <motion.div
            className="flex gap-4"
          >
            <button className="group bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2">
              Explore Plants
              <motion.span
              >
                <ArrowRight size={20} />
              </motion.span>
            </button>

            <button className="border-2 border-green-600 text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-50 hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </motion.div> */}

          {/* Stats */}
          <motion.div
            className="flex gap-8 pt-4"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-green-700">500+</div>
              <div className="text-gray-600 text-sm">Plant Varieties</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-700">2K+</div>
              <div className="text-gray-600 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-700">4.9★</div>
              <div className="text-gray-600 text-sm">Rating</div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT IMAGE SLIDER */}
<motion.div className="relative">
  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl transform rotate-6 scale-105 opacity-20"></div>

  {/* Image switch animation */}
  <AnimatePresence mode="wait">
    <motion.img
      key={currentIndex}
      src={heroImages[currentIndex]}
      alt="Beautiful plants"
      className="relative rounded-3xl shadow-2xl w-full h-[420px] object-cover"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.03, rotate: 1.3 }}
    />
  </AnimatePresence>

  {/* Floating organic badge */}
  <motion.div
    className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl"
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    <div className="flex items-center gap-3">
      <div className="bg-green-100 p-3 rounded-xl">
        <Leaf className="text-green-600" size={24} />
      </div>
      <div>
        <div className="font-bold text-gray-900">100% Organic</div>
        <div className="text-sm text-gray-600">Healthy & Fresh</div>
      </div>
    </div>
  </motion.div>

  {/* Small dots indicator */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
    {heroImages.map((_, idx) => (
      <div
        key={idx}
        className={`h-2 w-2 rounded-full transition ${
          idx === currentIndex ? "bg-green-700" : "bg-white/60"
        }`}
      ></div>
    ))}
  </div>
</motion.div>

      </div>
    </section>
  );
}
