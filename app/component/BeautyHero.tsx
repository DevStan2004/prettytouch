"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import gsap from "gsap";

const galleryImages = [
  { id: 0, title: "Artistic Edge", image: "/1.jpg" },
  { id: 1, title: "Bold Editorial", image: "/10.jpg" },
  { id: 2, title: "The Application", image: "/16.jpg" },
];

const textContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 40, rotateX: -20 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function BeautyHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRevealed(true);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isRevealed) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isRevealed]);

  useEffect(() => {
    if (!isRevealed) return;

    const ctx = gsap.context(() => {
      floatRefs.current.forEach((el, index) => {
        if (!el) return;
        gsap.to(el, {
          y: index % 2 === 0 ? -20 : 20,
          x: index % 3 === 0 ? 15 : -15,
          rotation: index % 2 === 0 ? 3 : -3,
          duration: 5 + index,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isRevealed]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#e8dfd5] p-4 font-[family-name:var(--font-inter)] md:p-6"
    >
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-60">
        <div
          ref={(el) => { floatRefs.current[0] = el; }}
          className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-gradient-to-tr from-[#d4b4a8] to-transparent blur-[80px]"
        />
        <div
          ref={(el) => { floatRefs.current[1] = el; }}
          className="absolute bottom-[20%] right-[15%] h-96 w-96 rounded-full bg-gradient-to-bl from-[#b88a7c] to-transparent blur-[100px]"
        />
        <div
          ref={(el) => { floatRefs.current[2] = el; }}
          className="absolute left-[40%] top-[40%] h-80 w-80 rounded-full bg-gradient-to-t from-[#e5d3c8] to-transparent blur-[90px]"
        />
      </div>

      <div className="relative z-10 h-[95vh] w-full max-w-[1600px] overflow-hidden rounded-[2rem] bg-[#1a110d] shadow-2xl">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={isRevealed ? currentIndex : "initial"}
              initial={{ opacity: 0, scale: 1.15, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
              transition={{ duration: 1.5, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={galleryImages[isRevealed ? currentIndex : 0].image}
                alt={galleryImages[isRevealed ? currentIndex : 0].title}
                fill
                priority
                className="object-cover object-[center_30%]"
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="relative z-10 flex h-full w-full flex-col justify-between p-8 md:p-12 lg:p-16">
          <div className="flex justify-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-md"
            >
              <Sparkles size={14} className="text-[#e5d3c8]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                Austin, TX · Est. 2014
              </span>
            </motion.div>
          </div>

          <motion.div
            variants={textContainer}
            initial="hidden"
            animate={isRevealed ? "show" : "hidden"}
            className="max-w-2xl"
          >
            <motion.h1
              variants={textItem}
              className="font-[family-name:var(--font-playfair)] text-[52px] leading-[1.1] tracking-tight text-[#f4ebe1] md:text-[70px] lg:text-[90px]"
            >
              Beauty for Every <br />
              <span className="italic font-light text-[#d4b4a8]">Celebration</span>
            </motion.h1>
            
            <motion.p
              variants={textItem}
              className="mt-6 max-w-[420px] text-[15px] font-medium leading-relaxed text-white/80"
            >
              Makeup and hair for weddings, events and everyday glam — every appointment starts with full skin prep, so your look wears all day and photographs beautifully.
            </motion.p>

            <motion.div variants={textItem} className="mt-8 flex items-center gap-4">
              <button className="group flex h-14 items-center gap-3 rounded-full bg-[#f4ebe1] px-8 text-[14px] font-semibold text-[#2a1410] transition-all hover:scale-105 hover:bg-white">
                Book Your Date
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10">
                <ArrowUpRight size={20} />
              </button>
            </motion.div>
          </motion.div>

          <div className="mt-12 flex w-full items-end justify-end gap-3 pb-4 md:gap-4">
            {galleryImages.map((item, index) => {
              const isActive = index === (isRevealed ? currentIndex : -1);
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setCurrentIndex(index)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1, ease: EASE }}
                  className={`group relative flex cursor-pointer flex-col gap-2 transition-all duration-500 ${
                    isActive ? "scale-105 opacity-100" : "opacity-60 hover:scale-105 hover:opacity-100"
                  }`}
                >
                  <span
                    className={`pb-1 text-center text-[11px] font-medium tracking-wide transition-colors ${
                      isActive ? "text-white" : "text-white/70"
                    }`}
                  >
                    {item.title}
                  </span>
                  
                  <div className="relative h-[120px] w-[100px] overflow-hidden rounded-xl border border-white/10 shadow-lg md:h-[180px] md:w-[150px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 transition-colors ${
                        isActive ? "bg-transparent" : "bg-black/40 group-hover:bg-black/20"
                      }`}
                    />
                  </div>

                  <div
                    className={`absolute left-1/2 top-[55%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? "scale-110 opacity-100"
                        : "opacity-0 group-hover:scale-110 group-hover:opacity-100"
                    }`}
                  >
                    <ArrowUpRight size={18} className="text-white" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}