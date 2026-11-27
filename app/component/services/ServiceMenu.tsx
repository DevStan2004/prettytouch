'use client'
import React, { useState } from "react";


interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
}

const services: Service[] = [
  {
    id: "soft-glam",
    name: "Soft Glam Makeup",
    description: "Skin-first base, softly defined eyes and lashes included. Our most-booked look for events and dinners.",
    price: 110,
    duration: 60,
  },
  {
    id: "full-glam",
    name: "Full Glam Makeup",
    description: "Sculpted base, smoky or cut-crease eye and strip lashes, built to last through a long night.",
    price: 135,
    duration: 75,
  },
  {
    id: "natural",
    name: "Natural Makeup",
    description: "Even skin, groomed brows and a fresh flush — you, just well rested.",
    price: 90,
    duration: 45,
  },
  {
    id: "photoshoot",
    name: "Headshot & Photoshoot Makeup",
    description: "A camera-ready satin finish that reads well under studio lights and outdoors.",
    price: 120,
    duration: 60,
  },
  {
    id: "mature",
    name: "Mature Skin Makeup",
    description: "Extra hydration and light, flexible layers that won't settle into fine lines.",
    price: 115,
    duration: 60,
  },
];

const categories = ["Makeup", "Hair", "Bridal", "Add-ons"];

const prepSteps = [
  "Skin check and product match for your skin type",
  "Cleanse, hydrate and de-puff under the eyes",
  "Primer chosen for dry, oily or sensitive skin",
  "Brows set, lashes curled, lips prepped",
  "Setting spray and a quick touch-up guide",
];

export default function ServiceMenu() {
  const [activeCategory, setActiveCategory] = useState("Makeup");

  return (
    <section className="bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
              Service Menu
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
              Choose your <span className="italic">service</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#4A2E2A]/70 md:pb-2">
            Pick a category to see every service, how long it takes and what it costs.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-[#2B1114] text-[#F2EBE1]"
                  : "border border-[#2B1114]/20 text-[#2B1114]/70 hover:border-[#2B1114]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px] lg:gap-20">
          <div className="flex flex-col">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between gap-4 border-b border-[#2B1114]/10 py-6 md:flex-row md:items-start"
              >
                <div className="max-w-xl">
                  <h3 className="text-lg font-medium text-[#2B1114]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A2E2A]/70">
                    {service.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-start gap-12 md:text-right">
                  <div className="flex flex-col items-start md:items-end">
                    <span className="font-serif text-2xl text-[#2B1114]">
                      ${service.price}
                    </span>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#6B4A45]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {service.duration} min
                    </div>
                  </div>
                  <button className="mt-1 text-[11px] font-bold tracking-wide text-[#2B1114] underline decoration-[#2B1114]/30 underline-offset-4 transition-colors group-hover:text-[#6B4A45] group-hover:decoration-[#6B4A45]">
                    Book this
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[2rem] bg-[#3D1E1E] p-8 text-[#F2EBE1]">
              <p className="text-[10px] font-bold tracking-[0.15em] text-[#E8E2DA]/70 uppercase">
                Every Makeup Service
              </p>
              <h3 className="mt-4 font-serif text-2xl leading-snug">
                Starts with about 30 minutes of skin prep
              </h3>
              <ul className="mt-6 flex flex-col gap-3">
                {prepSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3 text-xs leading-relaxed text-[#E8E2DA]/90">
                    <svg className="mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {step}
                  </li>
                ))}
              </ul>
              <button className="mt-8 rounded-full bg-[#E8E2DA] px-6 py-2.5 text-xs font-semibold text-[#2B1114] transition-colors hover:bg-[#F2EBE1]">
                See the prep routine
              </button>
            </div>

            <div className="rounded-[2rem] bg-[#F2ECE4] p-8">
              <h3 className="font-serif text-2xl text-[#2B1114]">
                Not sure what to book?
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#4A2E2A]/70">
                Tell us the event, your outfit and how long you need the look to last, and we'll recommend the right service.
              </p>
              <button className="mt-6 rounded-full border border-[#2B1114]/20 px-6 py-2.5 text-xs font-semibold text-[#2B1114] transition-colors hover:bg-[#2B1114]/5">
                Ask for a recommendation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}