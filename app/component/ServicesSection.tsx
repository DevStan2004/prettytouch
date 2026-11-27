"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Wedding Day Bride",
    description: "Long-wear bridal makeup and hair, timed around your photographer and built to last from the first look to the last dance.",
    price: "$375",
    time: "2.5 hours",
    image: "/15.jpg",
    thumb: "/15.jpg",
  },
  {
    id: "02",
    title: "Bridal Trial",
    description: "A full makeup and hair trial to test the look, take photos, and make any adjustments before the big day.",
    price: "$260",
    time: "2 hours",
    image: "/16.jpg",
    thumb: "/16.jpg",
  },
  {
    id: "03",
    title: "Bridal Party",
    description: "Makeup and hair for bridesmaids, mothers, and family members. Group rates available for parties of 4 or more.",
    price: "from $95",
    time: "45 mins / person",
    image: "/2.png",
    thumb: "/2.png",
  },
  {
    id: "04",
    title: "Soft Glam",
    description: "A refined, skin-first look with soft definition. Perfect for engagements, showers, or a night out.",
    price: "$110",
    time: "1 hour",
    image: "/9.jpg",
    thumb: "/9.jpg",
  },
  {
    id: "05",
    title: "Full Glam",
    description: "Defined eyes, sculpted skin, and long-wear products for maximum impact and longevity.",
    price: "$135",
    time: "1.5 hours",
    image: "/18.jpg",
    thumb: "/18.jpg",
  },
  {
    id: "06",
    title: "Headshot & Photoshoot",
    description: "Camera-ready makeup designed specifically for studio lighting or outdoor natural light.",
    price: "$120",
    time: "1 hour",
    image: "/10.jpg",
    thumb: "/10.jpg",
  },
  {
    id: "07",
    title: "Hair Styling",
    description: "Blowouts, curls, sleek styles, or updos. Add hair styling to any makeup service.",
    price: "from $65",
    time: "45 mins",
    image: "/1.jpg",
    thumb: "/1.jpg",
  },
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const activeService = services[activeTab];

  return (
    <section className="w-full bg-[#e8dfd5] py-20 md:py-28 font-[family-name:var(--font-inter)] text-[#2a1410]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[72px]">
        
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8b1a1a]">
                Services
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              Our <span className="italic font-light">Services</span>
            </h2>
          </div>
          
          <p className="max-w-md text-[15px] leading-relaxed text-[#2a1410]/80">
            Makeup and hair for weddings, events and photoshoots — every service includes a skin consultation, full skin prep and long-wear products chosen for your skin type.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-start">
          
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#2a1410] shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <Image
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-[12px] font-bold tracking-widest text-[#2a1410] shadow-sm backdrop-blur-md">
              {activeService.id} / 07
            </div>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#2a1410]/60 p-6 backdrop-blur-md md:inset-x-6 md:bottom-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="mb-2 font-[family-name:var(--font-playfair)] text-3xl font-medium text-white md:text-4xl">
                    {activeService.title}
                  </h3>
                  <p className="mb-6 max-w-md text-[13px] leading-relaxed text-white/80 md:text-[14px]">
                    {activeService.description}
                  </p>
                  
                  <div className="flex items-end justify-between">
                    <div className="flex gap-6">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">Starting from</span>
                        <span className="text-xl font-semibold text-white">{activeService.price}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">Time</span>
                        <span className="text-xl font-semibold text-white">{activeService.time}</span>
                      </div>
                    </div>
                    
                    <button className="flex h-10 items-center gap-2 rounded-full bg-[#f4ebe1] px-5 text-[12px] font-semibold text-[#2a1410] transition-transform hover:scale-105">
                      Book now <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {services.map((service, index) => {
              const isActive = index === activeTab;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(index)}
                  className={`group flex w-full items-center justify-between rounded-full p-2 pr-4 transition-all duration-300 md:pr-6 ${
                    isActive ? "bg-white shadow-md" : "bg-transparent hover:bg-white/50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 transition-colors md:h-14 md:w-14 ${
                      isActive ? "border-[#2a1410]" : "border-transparent"
                    }`}>
                      <Image
                        src={service.thumb}
                        alt={service.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-3 text-left">
                      <span className={`text-[12px] font-bold ${isActive ? "text-[#8b1a1a]" : "text-[#2a1410]/50"}`}>
                        {service.id}
                      </span>
                      <span className={`font-[family-name:var(--font-playfair)] text-lg md:text-xl ${
                        isActive ? "font-medium text-[#2a1410]" : "text-[#2a1410]/70"
                      }`}>
                        {service.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="hidden text-[13px] font-medium text-[#2a1410]/60 md:block">
                      {service.price}
                    </span>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors md:h-10 md:w-10 ${
                      isActive 
                        ? "border-[#2a1410] bg-[#2a1410] text-white" 
                        : "border-[#2a1410]/20 text-[#2a1410]/50 group-hover:border-[#2a1410]/40"
                    }`}>
                      {isActive ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}