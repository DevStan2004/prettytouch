
"use client";

import React, { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  title?: string;
}

const categories = ["All", "Bridal", "Hair", "Glam"];

// Updated to use root paths based on your public folder structure
const galleryData: GalleryImage[] = [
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
  { id: 21, src: "/21.png", alt: "Bridal Prep", category: "Bridal" },
  { id: 22, src: "/22.png", alt: "Makeup Brushes", category: "Glam" },
  { id: 23, src: "/23.png", alt: "Textured Updo", category: "Hair" },
  { id: 24, src: "/24.png", alt: "Salon Detail", category: "Glam" },
];

const DEFAULT_HERO: GalleryImage = {
  id: 6,
  src: "/6.jpg",
  alt: "Evening Glam",
  category: "Bridal",
  title: "Evening Glam",
};

interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterPill({ label, active, onClick }: FilterPillProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-[#3D1E1E] text-white"
          : "bg-transparent text-[#3D1E1E]/70 border border-[#3D1E1E]/20 hover:border-[#3D1E1E]/40"
      }`}
    >
      {label}
    </button>
  );
}

interface ThumbnailProps {
  image: GalleryImage;
  isActive: boolean;
  onClick: () => void;
}

function Thumbnail({ image, isActive, onClick }: ThumbnailProps) {
  return (
    <button
      onClick={onClick}
      className={`relative aspect-square w-full overflow-hidden rounded-xl transition-all ${
        isActive ? "ring-2 ring-[#3D1E1E] ring-offset-2 ring-offset-[#E8E2DA]" : ""
      }`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 25vw, 15vw"
      />
    </button>
  );
}

interface HeroImageProps {
  image: GalleryImage;
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

function HeroImage({ image, index, total, onNext, onPrev }: HeroImageProps) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="absolute top-4 left-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3D1E1E" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-white/80">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {image.category}
          </p>
          <h3 className="mt-1 font-serif text-xl text-white">{image.title || image.alt}</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={onNext}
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
  );
}

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [heroImage, setHeroImage] = useState<GalleryImage>(DEFAULT_HERO);

  const filteredThumbnails =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((img) => img.category === activeCategory);

  const currentIndex = galleryData.findIndex((img) => img.id === heroImage.id);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % galleryData.length;
    setHeroImage(galleryData[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    setHeroImage(galleryData[prevIndex]);
  };

  return (
    <section className="min-h-screen bg-[#E8E2DA] px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#3D1E1E]/60 uppercase">Gallery</p>
        <h1 className="mt-2 font-serif text-4xl text-[#3D1E1E] md:text-5xl">
          The Beauty <span className="italic">Gallery</span>
        </h1>

        <div className="mt-8 flex items-center justify-end gap-2">
          {categories.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="hidden lg:block">
            <HeroImage
              image={heroImage}
              index={currentIndex}
              total={galleryData.length}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          </div>

          <div className="grid grid-cols-4 gap-2 content-start">
            {filteredThumbnails.map((img) => (
              <Thumbnail
                key={img.id}
                image={img}
                isActive={img.id === heroImage.id}
                onClick={() => setHeroImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-4">
            <span className="font-serif text-3xl italic text-[#3D1E1E] md:text-4xl">Hair Styling</span>
            <span className="text-[#3D1E1E]/40">·</span>
          </div>
          <div className="relative h-20 w-32 overflow-hidden rounded-full">
            <Image
              src="/26.jpg"
              alt="Hair Styling"
              fill
              className="object-cover"
              sizes="128px"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="font-serif text-3xl italic text-[#3D1E1E] md:text-4xl">Full Glam</span>
            <span className="text-[#3D1E1E]/40">·</span>
          </div>
          <div className="relative h-20 w-32 overflow-hidden rounded-full">
            <Image
              src="/25.jpg"
              alt="Full Glam"
              fill
              className="object-cover"
              sizes="128px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}