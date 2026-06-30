"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  name: string;
};

export default function PropertyGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      {/* Gallery grid */}
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px] sm:h-[500px] bg-stone-100">
        {/* Main large image */}
        <div
          className="col-span-4 sm:col-span-2 row-span-2 relative cursor-pointer overflow-hidden"
          onClick={() => { setActive(0); setLightbox(true); }}
        >
          <Image
            src={images[0]}
            alt={name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
            priority
          />
        </div>

        {/* Thumbnails */}
        {images.slice(1, 5).map((src, i) => (
          <div
            key={i}
            className="relative hidden sm:block cursor-pointer overflow-hidden"
            onClick={() => { setActive(i + 1); setLightbox(true); }}
          >
            <Image
              src={src}
              alt={`${name} ${i + 2}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
            {/* "View all" overlay on last thumbnail */}
            {i === 3 && images.length > 5 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  +{images.length - 5} more
                </span>
              </div>
            )}
          </div>
        ))}

        {/* View all photos button */}
        <button
          onClick={() => { setActive(0); setLightbox(true); }}
          className="absolute bottom-4 right-4 bg-white text-stone-900 text-xs font-medium px-3 py-1.5 rounded-sm shadow hover:bg-stone-50 transition-colors hidden sm:flex items-center gap-1.5"
          style={{ position: "absolute" }}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          All photos
        </button>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(false)}
        >
          <button
            onClick={() => setLightbox(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length); }}
            className="absolute left-4 text-white/70 hover:text-white p-2"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-4xl h-[75vh] mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active]}
              alt={`${name} ${active + 1}`}
              fill
              className="object-contain"
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); setActive((active + 1) % images.length); }}
            className="absolute right-4 text-white/70 hover:text-white p-2"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {active + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
