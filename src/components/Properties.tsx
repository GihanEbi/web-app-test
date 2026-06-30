"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { properties, statusConfig } from "@/lib/properties";

const filters = ["All", "Villa", "Apartment", "Penthouse", "Townhouse"];

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section id="properties" className="py-24 px-6 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#b8986a] text-xs font-semibold tracking-widest uppercase mb-3">
              Our Portfolio
            </p>
            <h2 className="text-stone-900 text-3xl sm:text-4xl font-light leading-tight">
              Featured <span className="font-semibold">Properties</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-colors ${
                  activeFilter === f
                    ? "bg-stone-900 text-white border-stone-900"
                    : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Property grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => {
            const status = statusConfig[property.status];
            return (
              <Link
                key={property.id}
                href={`/projects/${property.slug}`}
                className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer block"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.class}`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-sm px-2 py-1">
                    <span className="text-stone-700 text-xs font-medium">
                      {property.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-stone-900 font-semibold text-base mb-1">
                    {property.name}
                  </h3>
                  <p className="text-stone-500 text-sm mb-3 flex items-center gap-1">
                    <svg
                      className="w-3.5 h-3.5 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                    {property.location}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-stone-500 text-xs mb-4">
                    <span className="flex items-center gap-1">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
                        />
                      </svg>
                      {property.bedrooms} bed
                    </span>
                    <span>{property.bathrooms} bath</span>
                    <span>{property.sqm} m²</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <span className="text-stone-900 font-semibold text-lg">
                      {property.price}
                    </span>
                    <span className="text-[#b8986a] text-sm font-medium group-hover:text-[#9a7d55] transition-colors flex items-center gap-1">
                      View Details
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View all CTA */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border border-stone-300 text-stone-700 text-sm font-medium rounded-sm hover:bg-stone-50 hover:border-stone-400 transition-colors">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
}
