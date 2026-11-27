import React from "react";

const categories = ["All", "Bridal", "Hair", "Glam"];

export default function GalleryHeader() {
  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
          Gallery
        </p>
        <h1 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
          The Beauty <span className="italic">Gallery</span>
        </h1>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, index) => (
          <button
            key={cat}
            className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
              index === 0
                ? "bg-[#2B1114] text-[#F2EBE1]"
                : "border border-[#2B1114]/20 text-[#2B1114]/70 hover:border-[#2B1114]/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}