import React from "react";
import Image from "next/image";

const categories = [
  { label: "Hair Styling", image: "/26.jpg" },
  { label: "Full Glam", image: "/25.jpg" },
  { label: "Bridal", image: "/11.jpg" },
  { label: "Natural", image: "/1.jpg" },
];

export default function CategoryMarquee() {
  return (
    <div className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-10">
      {categories.map((cat, index) => (
        <React.Fragment key={cat.label}>
          <div className="flex items-center gap-6">
            <span className="font-serif text-3xl italic text-[#2B1114] md:text-5xl">
              {cat.label}
            </span>
            <div className="relative h-24 w-40 overflow-hidden rounded-full md:h-32 md:w-56">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 160px, 224px"
              />
            </div>
          </div>
          {index !== categories.length - 1 && (
            <span className="hidden text-4xl text-[#2B1114]/30 md:inline">·</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}