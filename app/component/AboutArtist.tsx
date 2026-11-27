"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutArtist() {
  return (
    <section className="w-full bg-[#e8dfd5] py-20 md:py-28 font-[family-name:var(--font-inter)] text-[#2a1410] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[72px]">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8b1a1a]">
              About the Artist
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-medium leading-[1.4] tracking-wide md:text-5xl lg:text-[52px]">
            Makeup that{" "}
            <span className="inline-block relative h-[40px] w-[70px] md:h-[50px] md:w-[90px] align-middle mx-1 rounded-full overflow-hidden border-2 border-white/50 shadow-sm">
              <Image 
                src="/13.jpg" 
                alt="Applying makeup" 
                fill 
                sizes="90px" 
                className="object-cover" 
              />
            </span>{" "}
            celebrates <span className="italic font-light">you</span> — crafted with care for the{" "}
            <span className="inline-block relative h-[40px] w-[70px] md:h-[50px] md:w-[90px] align-middle mx-1 rounded-full overflow-hidden border-2 border-white/50 shadow-sm">
              <Image 
                src="/2.png" 
                alt="Makeup products" 
                fill 
                sizes="90px" 
                className="object-cover" 
              />
            </span>{" "}
            moments you'll <span className="italic font-light">remember</span> forever{" "}
            <span className="inline-block relative h-[40px] w-[70px] md:h-[50px] md:w-[90px] align-middle mx-1 rounded-full overflow-hidden border-2 border-white/50 shadow-sm">
              <Image 
                src="/16.jpg" 
                alt="Bridal makeup" 
                fill 
                sizes="90px" 
                className="object-cover" 
              />
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 relative h-[400px] w-full md:h-[500px] overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/13.jpg"
              alt="Artist applying makeup"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-4 flex flex-col justify-center px-4 md:px-8"
          >
            <p className="mb-8 text-[15px] leading-relaxed text-[#2a1410]/80">
              I'm Mira Hale, a licensed makeup artist and hairstylist in Austin, TX. Every look starts with skin prep and a conversation about your outfit, the venue lighting and how long you need your look to last — so your makeup and hair feel like you, only more polished, from the first photo to the last dance.
            </p>

            <div className="mb-8">
              <h4 className="font-[family-name:var(--font-playfair)] text-2xl font-medium">Mira Hale</h4>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#2a1410]/60">
                Founder & Lead Makeup Artist
              </p>
            </div>

            <div className="mb-10 flex gap-6 border-y border-[#2a1410]/10 py-6">
              <div>
                <span className="block text-3xl font-semibold">650+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#2a1410]/60">Brides styled</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold">12</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#2a1410]/60">Years of artistry</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold">2,400+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#2a1410]/60">Looks created</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button className="flex h-12 items-center justify-between rounded-full bg-[#4a0e0e] px-6 text-[13px] font-semibold text-white transition-transform hover:scale-105">
                Book a Consultation <ArrowRight size={16} />
              </button>
              <button className="flex h-12 items-center justify-center rounded-full border border-[#2a1410]/20 bg-transparent px-6 text-[13px] font-semibold text-[#2a1410] transition-colors hover:bg-[#2a1410]/5">
                Explore Services
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4 relative h-[400px] w-full md:h-[500px] overflow-hidden rounded-2xl shadow-lg md:translate-y-12"
          >
            <Image
              src="/15.jpg"
              alt="Artist working"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}