"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Pkg = {
  id: number;
  name: string;
  price: string;
  image: string;
  features: string[];
  featured?: boolean;
  badge?: string;
  position?: string;
};

const packages: Pkg[] = [
  {
    id: 1,
    name: "Event Glam",
    price: "$135",
    image: "/6.jpg",
    features: [
      "Skin prep and long-wear base",
      "Soft glam or full glam eyes",
      "Lashes included",
      "Blow-dry, curls or sleek hairstyle",
    ],
  },
  {
    id: 2,
    name: "Signature Bride",
    price: "$375",
    image: "/16.jpg",
    featured: true,
    badge: "Signature",
    features: [
      "Bridal trial session",
      "Long-wear HD bridal base",
      "Full eye look with lashes",
      "Bridal hairstyle with veil placement",
      "Touch-up kit for the day",
    ],
  },
  {
    id: 3,
    name: "Complete Wedding",
    price: "$1,200",
    image: "/9.jpg",
    features: [
      "Rehearsal dinner and wedding-day looks",
      "Bridal trial session",
      "Hairstyling for every event",
      "Bridesmaid and mother add-ons",
    ],
  },
];

export default function PackagesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-[#e0d5c7] py-20 font-[family-name:var(--font-inter)] md:py-28">
      <div className="mx-auto max-w-[1100px] px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-12 md:mb-14"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a1f26]">
            Packages
          </span>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-normal leading-[1.1] tracking-tight text-[#3a1219] md:text-5xl">
              Choose Your <span className="italic">Package</span>
            </h2>
            <p className="max-w-[300px] text-[13px] leading-relaxed text-[#3a1219]/65">
              Pick a starting point. Every package is tailored after your consultation.
            </p>
          </div>
        </motion.div>

        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.li
              key={pkg.id}
              initial={reduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              className={`group flex flex-col rounded-[28px] p-4 ${
                pkg.featured
                  ? "bg-gradient-to-b from-[#4f1623] to-[#3a0b14] shadow-[0_30px_60px_-30px_rgba(58,11,20,0.7)]"
                  : "border border-[#d6cabb] bg-[#f7f3ee]"
              }`}
            >
              <div className="relative h-[210px] w-full overflow-hidden rounded-[20px] bg-[#2a1410]">
                <Image
                  src={pkg.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  style={{ objectPosition: pkg.position ?? "center" }}
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                {pkg.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#dccbbd] px-3 py-1 text-[11px] font-medium text-[#3a1219]">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
                <h3
                  className={`font-[family-name:var(--font-playfair)] text-2xl font-medium ${
                    pkg.featured ? "text-white" : "text-[#3a1219]"
                  }`}
                >
                  {pkg.name}
                </h3>

                <p
                  className={`mt-5 text-[11px] ${
                    pkg.featured ? "text-white/70" : "text-[#3a1219]/65"
                  }`}
                >
                  Starting from
                </p>
                <p
                  className={`font-[family-name:var(--font-playfair)] text-4xl font-medium leading-tight ${
                    pkg.featured ? "text-white" : "text-[#3a1219]"
                  }`}
                >
                  {pkg.price}
                </p>

                <ul className="m-0 mt-5 flex flex-1 list-none flex-col gap-3 p-0">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span
                        className={`flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[3px] ${
                          pkg.featured ? "bg-[#c9ad8f]" : "bg-[#4a0e1a]"
                        }`}
                      >
                        <Check
                          size={10}
                          strokeWidth={3.5}
                          className={pkg.featured ? "text-[#3a0b14]" : "text-white"}
                        />
                      </span>
                      <span
                        className={`text-[12.5px] leading-snug ${
                          pkg.featured ? "text-[#f3e8de]" : "text-[#3a1219]/85"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 flex h-12 items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ad8f] focus-visible:ring-offset-2 ${
                    pkg.featured
                      ? "bg-[#e0d5c7] text-[#3a1219] focus-visible:ring-offset-[#3a0b14]"
                      : "bg-gradient-to-r from-[#5e1f2c] to-[#3a0b14] text-white focus-visible:ring-offset-[#f7f3ee]"
                  }`}
                >
                  Choose {pkg.name}
                </a>
              </div>
            </motion.li>
          ))}
        </ul>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 text-center text-[12px] leading-relaxed text-[#3a1219]/60"
        >
          Final quote depends on date, location and number of people. On-location travel within
          30 miles of Austin from $75.
        </motion.p>
      </div>
    </section>
  );
}