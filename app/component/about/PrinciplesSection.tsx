import React from "react";

interface Principle {
  id: string;
  title: string;
  description: string;
}

const principles: Principle[] = [
  {
    id: "01",
    title: "Skin comes first",
    description: "About 30 minutes of prep is built into every service, matched to your skin type.",
  },
  {
    id: "02",
    title: "Unhurried appointments",
    description: "We schedule real time for each client, so nothing is rushed on your big day.",
  },
  {
    id: "03",
    title: "Clean, safe kits",
    description: "Sanitized tools, single-use applicators and fragrance-free options on request.",
  },
  {
    id: "04",
    title: "Looks that last",
    description: "Long-wear products and proper setting, plus a touch-up guide to take home.",
  },
];

export default function PrinciplesSection() {
  return (
    <section className="bg-[#E3D5C8] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#4A2E2A] uppercase">
              What We Believe
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
              Four things we <span className="italic">never skip</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#4A2E2A]/70 md:pb-2">
            The standards behind every appointment, whether it's a wedding morning or a quick soft glam.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {principles.map((principle) => (
            <div
              key={principle.id}
              className="flex flex-col rounded-[2rem] bg-[#F2ECE4] p-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="font-serif text-3xl text-[#2B1114]">
                {principle.id}
              </span>
              <h3 className="mt-6 text-base font-semibold text-[#2B1114]">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B4A45]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}