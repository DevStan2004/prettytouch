"use client";

import React, { useState } from "react";
import Image from "next/image";

const images = [
  { id: 1, src: "/1.jpg", alt: "Natural Glam Portrait", category: "Glam" },
  { id: 2, src: "/2.png", alt: "Soft Bridal Look", category: "Bridal" },
  { id: 3, src: "/3.jpg", alt: "Close-up Glam", category: "Glam" },
  { id: 4, src: "/4.jpg", alt: "Bridal Portrait", category: "Bridal" },
  { id: 5, src: "/5.jpg", alt: "Side Swept Hair", category: "Hair" },
  { id: 6, src: "/6.jpg", alt: "Evening Glam", category: "Glam" },
  { id: 7, src: "/7.jpg", alt: "Elegant Updo", category: "Hair" },
  { id: 8, src: "/8.jpg", alt: "Smokey Eye Glam", category: "Glam" },
  { id: 9, src: "/9.jpg", alt: "Bridal Styling", category: "Bridal" },
  { id: 10, src: "/10.jpg", alt: "Bold Evening Look", category: "Glam" },
  { id: 11, src: "/11.jpg", alt: "Bridesmaids Hair", category: "Bridal" },
  { id: 12, src: "/12.jpg", alt: "Hair Touch-up", category: "Hair" },
  { id: 13, src: "/13.jpg", alt: "Bridal Glow", category: "Bridal" },
  { id: 14, src: "/14.jpg", alt: "Sleek Chignon", category: "Hair" },
  { id: 15, src: "/15.jpg", alt: "Soft Waves", category: "Hair" },
  { id: 16, src: "/16.jpg", alt: "Dark Elegance", category: "Glam" },
  { id: 17, src: "/17.jpg", alt: "Wavy Bridal Hair", category: "Bridal" },
  { id: 18, src: "/18.jpg", alt: "Editorial Glam", category: "Glam" },
  { id: 19, src: "/19.jpg", alt: "Bridal Makeup", category: "Bridal" },
  { id: 20, src: "/20.jpg", alt: "Low Bun", category: "Hair" },
];

export default function GalleryGrid() {
  const [activeImage, setActiveImage] = useState(images[5]);

  const currentIndex = images.findIndex((img) => img.id === activeImage.id);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setActiveImage(images[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setActiveImage(images[prevIndex]);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_2fr]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] lg:aspect-auto lg:h-[600px]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 35vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#2B1114]/80 text-white backdrop-blur-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-white/70 uppercase">
              {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} · {activeImage.category}
            </p>
            <h3 className="mt-1 font-serif text-xl text-white">{activeImage.alt}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 md:gap-4">
        {images.map((img) => (
          <button
            key={img.id}
            onClick={() => setActiveImage(img)}
            className={`relative aspect-square w-full overflow-hidden rounded-[1rem] transition-all ${
              activeImage.id === img.id
                ? "ring-2 ring-[#2B1114] ring-offset-2 ring-offset-[#E8E2DA]"
                : "opacity-80 hover:opacity-100"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 25vw, 15vw"
            />
          </button>
        ))}
      </div>
    </div>
  );
}