'use client'
import React, { useState } from "react";
import Image from "next/image";
interface HairStyle {
  id: string;
  name: string;
  description: string;
  image: string;
  lengths: string[];
  hold: number;
  duration: number;
  price: number;
}

const hairStyles: HairStyle[] = [
  {
    id: "soft-waves",
    name: "Soft Waves",
    description: "Loose, brushed-out waves with movement",
    image: "/5.jpg",
    lengths: ["Medium", "Long"],
    hold: 3,
    duration: 45,
    price: 75,
  },
  {
    id: "hollywood-waves",
    name: "Hollywood Glam Waves",
    description: "Sculpted, high-shine S-waves on a deep side part",
    image: "/13.jpg",
    lengths: ["Medium", "Long"],
    hold: 4,
    duration: 60,
    price: 95,
  },
  {
    id: "sleek-low-bun",
    name: "Sleek Low Bun",
    description: "Polished center or side part, smooth all over",
    image: "/14.jpg",
    lengths: ["Medium", "Long"],
    hold: 5,
    duration: 50,
    price: 95,
  },
  {
    id: "textured-updo",
    name: "Textured Updo",
    description: "Soft, romantic updo with face-framing pieces",
    image: "/4.jpg",
    lengths: ["Medium", "Long"],
    hold: 5,
    duration: 60,
    price: 110,
  },
  {
    id: "half-up",
    name: "Half-Up Half-Down",
    description: "Volume at the crown, waves through the length",
    image: "/24.png",
    lengths: ["Medium", "Long"],
    hold: 4,
    duration: 50,
    price: 90,
  },
  {
    id: "braided-crown",
    name: "Braided Crown",
    description: "Braids woven around the head, finished soft",
    image: "/2.png",
    lengths: ["Medium", "Long"],
    hold: 5,
    duration: 60,
    price: 95,
  },
  {
    id: "bouncy-blowout",
    name: "Bouncy Blowout",
    description: "Round-brush volume with a glossy finish",
    image: "/7.jpg",
    lengths: ["Short", "Medium", "Long"],
    hold: 3,
    duration: 45,
    price: 65,
  },
  {
    id: "finger-waves",
    name: "Finger Waves & Pin Curls",
    description: "Vintage polish designed for shorter cuts",
    image: "/16.jpg",
    lengths: ["Short"],
    hold: 4,
    duration: 40,
    price: 70,
  },
];

const filters = ["All lengths", "Short hair", "Medium hair", "Long hair"];

export default function HairStylesSection() {
  const [activeFilter, setActiveFilter] = useState("All lengths");

  const filteredStyles = hairStyles.filter((style) => {
    if (activeFilter === "All lengths") return true;
    if (activeFilter === "Short hair") return style.lengths.includes("Short");
    if (activeFilter === "Medium hair") return style.lengths.includes("Medium");
    if (activeFilter === "Long hair") return style.lengths.includes("Long");
    return true;
  });

  return (
    <section className="bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            Hair Style Options
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
            Find the style that <span className="italic">suits your hair</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#4A2E2A]/70">
            Filter by your hair length. Each style shows how long it takes, how firm the hold is and where pricing starts.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-[#2B1114] text-[#F2EBE1]"
                  : "border border-[#2B1114]/20 text-[#2B1114]/70 hover:border-[#2B1114]/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredStyles.map((style) => (
            <div
              key={style.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-[#F2ECE4]"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={style.image}
                  alt={style.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl text-[#2B1114]">
                  {style.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4A2E2A]/70">
                  {style.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {style.lengths.map((len) => (
                    <span
                      key={len}
                      className="rounded-full bg-[#E3D5C8] px-2.5 py-1 text-[10px] font-medium text-[#4A2E2A]"
                    >
                      {len}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#2B1114]/10 pt-4">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-[#6B4A45]">Hold</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 w-1.5 rounded-full ${
                            i < style.hold ? "bg-[#2B1114]" : "bg-[#2B1114]/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-[#6B4A45]">
                    {style.duration} min
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-serif text-lg text-[#2B1114]">
                    from ${style.price}
                  </span>
                  <button className="rounded-full border border-[#2B1114]/20 px-4 py-1.5 text-[10px] font-semibold text-[#2B1114] transition-colors hover:bg-[#2B1114]/5">
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}