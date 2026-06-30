"use client";

import { useState } from "react";

export default function Hero() {
  const [propertyType, setPropertyType] = useState("all");
  const [bedrooms, setBedrooms] = useState("any");
  const [priceRange, setPriceRange] = useState("any");

  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-manor-house-in-a-hilly-orchard-8603-large.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="https://picsum.photos/seed/realestate1/1920/1080"
        />
        <div className="absolute inset-0 bg-stone-900/55" />
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
        <p className="text-[#b8986a] text-sm font-medium tracking-widest uppercase mb-4">
          Premium Real Estate
        </p>
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-light leading-tight max-w-3xl mb-6">
          Find Your Perfect{" "}
          <span className="font-semibold">Property</span>
        </h1>
        <p className="text-stone-300 text-lg max-w-xl mb-12 leading-relaxed">
          We invest, develop, and manage high-quality real estate. Discover
          exceptional homes and investment opportunities.
        </p>

        {/* Search box */}
        <div className="w-full max-w-3xl bg-white rounded-sm shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
            {/* Property type */}
            <div className="flex flex-col px-6 py-4">
              <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="text-stone-800 text-sm font-medium bg-transparent border-none focus:ring-0 cursor-pointer p-0"
              >
                <option value="all">All Properties</option>
                <option value="villa">Villa</option>
                <option value="apartment">Apartment</option>
                <option value="penthouse">Penthouse</option>
                <option value="townhouse">Townhouse</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div className="flex flex-col px-6 py-4">
              <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">
                Bedrooms
              </label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="text-stone-800 text-sm font-medium bg-transparent border-none focus:ring-0 cursor-pointer p-0"
              >
                <option value="any">Any</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            {/* Price range */}
            <div className="flex flex-col px-6 py-4 sm:pr-2">
              <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">
                Price Range
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="flex-1 text-stone-800 text-sm font-medium bg-transparent border-none focus:ring-0 cursor-pointer p-0"
                >
                  <option value="any">Any Price</option>
                  <option value="300k">Up to €300k</option>
                  <option value="500k">Up to €500k</option>
                  <option value="1m">Up to €1M</option>
                  <option value="1m+">€1M+</option>
                </select>
                <button
                  onClick={() => {
                    const el = document.getElementById("properties");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="shrink-0 px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-sm hover:bg-stone-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/40" />
        </div>
      </div>
    </section>
  );
}
