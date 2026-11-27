"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const portfolio = [
  { id: 1, title: "Gala Night", image: "/10.jpg" },
  { id: 2, title: "Finger Waves", image: "/2.png" },
  { id: 3, title: "Lash Lift Finish", image: "/16.jpg" },
  { id: 4, title: "Braided Crown", image: "/15.jpg" },
  { id: 5, title: "Bouncy Blowout", image: "/9.jpg" },
];

export default function PortfolioCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % portfolio.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + portfolio.length) % portfolio.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#2a1410] py-24 font-[family-name:var(--font-inter)] text-white">
      
      <div className="mx-auto mb-16 flex max-w-[1440px] flex-col justify-between gap-6 px-6 md:flex-row md:items-end lg:px-[72px]">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8dfd5]/60">
              Our Work
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl text-[#f4ebe1]">
            Our Signature <span className="italic font-light text-[#e8dfd5]/80">Portfolio</span>
          </h2>
        </div>
        
        <p className="max-w-sm text-[14px] leading-relaxed text-[#e8dfd5]/60">
          Wedding, event and everyday looks — each one built on proper skin prep. Filter by service or let the slider play.
        </p>
      </div>

      <div className="relative flex h-[500px] w-full items-center justify-center">
        <div className="relative flex h-full w-full max-w-[1200px] items-center justify-center">
          
          {portfolio.map((item, index) => {
            const offset = index - activeIndex;
            
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isFarLeft = offset <= -2;
            const isFarRight = offset >= 2;

            let xPos = 0;
            let scale = 1;
            let zIndex = 10;
            let opacity = 1;

            if (isCenter) {
              xPos = 0;
              scale = 1.15;
              zIndex = 30;
            } else if (isLeft) {
              xPos = -240;
              scale = 0.9;
              zIndex = 20;
              opacity = 0.7;
            } else if (isRight) {
              xPos = 240;
              scale = 0.9;
              zIndex = 20;
              opacity = 0.7;
            } else if (isFarLeft) {
              xPos = -400;
              scale = 0.7;
              zIndex = 10;
              opacity = 0.3;
            } else if (isFarRight) {
              xPos = 400;
              scale = 0.7;
              zIndex = 10;
              opacity = 0.3;
            }

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                animate={{
                  x: xPos,
                  scale: scale,
                  zIndex: zIndex,
                  opacity: opacity,
                }}
                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                className="absolute flex h-[350px] w-[260px] cursor-pointer flex-col overflow-hidden rounded-2xl shadow-2xl md:h-[450px] md:w-[320px]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 260px, 320px"
                  className="object-cover"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {isCenter && (
                  <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                    {item.title}
                  </div>
                )}

                <div className="absolute bottom-6 left-0 w-full px-6 text-center">
                  <h3 className={`font-[family-name:var(--font-playfair)] text-2xl font-medium text-white ${
                    isCenter ? "scale-110" : "scale-100"
                  } transition-transform duration-500`}>
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>

      <div className="mt-12 flex items-center justify-center gap-6">
        <button 
          onClick={handlePrev}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-colors hover:bg-white/10"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="text-[13px] font-medium tracking-widest text-white/70">
          {String(activeIndex + 1).padStart(2, '0')} / {String(portfolio.length).padStart(2, '0')}
        </div>

        <button 
          onClick={handleNext}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-colors hover:bg-white/10"
        >
          <ArrowRight size={20} />
        </button>
      </div>

    </section>
  );
}