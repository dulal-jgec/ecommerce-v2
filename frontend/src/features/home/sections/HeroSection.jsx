// src/features/home/sections/HeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ServerCrash, Clock } from "lucide-react";

// ⚠️ EKHANE CHANGE KORO:
// true = Maintenance mode on (backend down)
// false = Normal Summer Sale mode
const IS_BACKEND_DOWN = true;

const HeroSection = () => {
  if (IS_BACKEND_DOWN) {
    return (
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500/20 rounded-full mb-6">
            <ServerCrash className="w-10 h-10 text-yellow-500" />
          </div>

          <span className="inline-block px-4 py-1.5 bg-yellow-500/20 backdrop-blur-sm rounded-full text-sm font-medium tracking-wider uppercase border border-yellow-500/30 text-yellow-500 mb-4">
            Scheduled Maintenance
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl mx-auto">
            We&apos;ll be right back!
          </h1>

          <p className="text-lg md:text-xl text-white/80 mt-6 max-w-2xl mx-auto">
            Our backend servers are currently undergoing a major infrastructure
            upgrade. We expect to be back online within the next <b>3-4 days</b>
            .
          </p>

          <div className="mt-8 flex justify-center items-center gap-2 text-sm text-white/60">
            <Clock className="w-4 h-4" />
            <span>We are working hard to bring the store back online.</span>
          </div>
        </div>
      </section>
    );
  }

  // Normal Summer Sale Hero
  return (
    <section className="relative bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-white/5"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium tracking-wider uppercase border border-white/30 mb-4">
            Summer Sale
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Premium Lifestyle <br />
            <span className="text-yellow-300">Products</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mt-4 max-w-lg">
            Sustainably sourced - Ethically made - Planet approved
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
          >
            Shop Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
