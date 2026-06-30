"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-stone-900 rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm leading-none">O</span>
            </div>
            <span className="text-stone-900 font-semibold text-lg tracking-tight">
              Oaklane
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#properties"
              className="text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors"
            >
              Properties
            </a>
            <a
              href="#services"
              className="text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Us
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-sm hover:bg-stone-700 transition-colors"
            >
              Inquire Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-stone-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {["#properties", "#services", "#about", "#contact"].map((href) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="text-stone-700 text-sm font-medium py-1 capitalize"
              >
                {href.replace("#", "")}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-sm text-center"
            >
              Inquire Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
