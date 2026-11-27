"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Testimonial = {
  id: number;
  name: string;
  service: string;
  city: string;
  quote: string;
  image: string;
  position?: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Lauren K.",
    service: "Hair Styling",
    city: "San Marcos, TX",
    quote:
      "My half-up curls lasted all night and through the dancing. She showed me how to pin them back up if anything slipped.",
    image: "/24.png",
  },
  {
    id: 2,
    name: "Priya S.",
    service: "Bridal Makeup",
    city: "Austin, TX",
    quote:
      "The trial session took all the stress out of the morning. My makeup looked flawless in every photo, even at golden hour.",
    image: "/4.jpg",
  },
  {
    id: 3,
    name: "Danielle W.",
    service: "Event Glam",
    city: "Round Rock, TX",
    quote:
      "I booked her for a gala and got compliments all night. Everything stayed put from the first dance to the last song.",
    image: "/6.jpg",
  },
  {
    id: 4,
    name: "Camila T.",
    service: "Skin Prep",
    city: "Georgetown, TX",
    quote:
      "My skin has never looked so smooth under makeup. She explained every step so I could recreate it at home.",
    image: "/13.jpg",
  },
  {
    id: 5,
    name: "Evelyn H.",
    service: "Complete Wedding",
    city: "Dripping Springs, TX",
    quote:
      "She made my mother and bridesmaids feel just as special as the bride. The whole morning felt calm and unhurried.",
    image: "/12.jpg",
  },
];

type Current = { index: number; dir: 1 | -1 };

const swap: Variants = {
  enter: (dir: 1 | -1) => ({ opacity: 0, x: dir * 28 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * -28,
    transition: { duration: 0.35, ease: EASE },
  }),
};

const photo: Variants = {
  enter: { opacity: 0, scale: 1.08 },
  center: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE } },
  exit: { scale: 1.04, transition: { duration: 1, ease: EASE } },
};

type SwapProps = {
  id: number;
  dir: 1 | -1;
  className?: string;
  children: React.ReactNode;
};

function Swap({ id, dir, className, children }: SwapProps) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false} custom={dir}>
      <motion.div
        key={id}
        custom={dir}
        variants={swap}
        initial={reduceMotion ? false : "enter"}
        animate="center"
        exit={reduceMotion ? undefined : "exit"}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState<Current>({ index: 0, dir: 1 });
  const total = testimonials.length;
  const active = testimonials[current.index];

  const go = (index: number) =>
    setCurrent((c) =>
      index === c.index ? c : { index, dir: index > c.index ? 1 : -1 }
    );

  const step = (dir: 1 | -1) =>
    setCurrent((c) => ({ index: (c.index + dir + total) % total, dir }));

  return (
    <section className="w-full bg-[#d9c8b5] py-20 font-[family-name:var(--font-inter)] md:py-28">
      <div className="mx-auto max-w-[1100px] px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-10 flex items-end justify-between gap-6 md:mb-12"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a1f26]">
              Kind Words
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-normal leading-[1.1] tracking-tight text-[#3a1219] md:text-5xl">
              Loved by Our <span className="italic text-[#3a1219]/70">Clients</span>
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => step(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3a1219]/40 text-[#3a1219] transition-colors duration-300 hover:bg-[#3a1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b1a1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d9c8b5]"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => step(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3a1219]/40 text-[#3a1219] transition-colors duration-300 hover:bg-[#3a1219] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b1a1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d9c8b5]"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[9fr_11fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative h-[380px] overflow-hidden rounded-[24px] bg-[#2a1410] lg:h-[420px]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                variants={photo}
                initial={reduceMotion ? false : "enter"}
                animate="center"
                exit={reduceMotion ? undefined : "exit"}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  style={{ objectPosition: active.position ?? "center" }}
                  className="object-cover"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-[#3a1219]">
                  {active.service}
                </span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="flex min-h-[380px] flex-col rounded-[24px] bg-[#eae1d8] p-7 md:p-10 lg:min-h-[420px]"
          >
            <span
              aria-hidden
              className="block font-[family-name:var(--font-playfair)] text-7xl leading-[0.8] text-[#bfa592]"
            >
              &ldquo;
            </span>

            <Swap id={active.id} dir={current.dir} className="mt-8 flex-1">
              <div className="flex gap-1 text-[#4a0e1a]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} size={10} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p
                aria-live="polite"
                className="mt-6 font-[family-name:var(--font-playfair)] text-[22px] italic leading-[1.45] text-[#3a1219] md:text-[26px]"
              >
                {active.quote}
              </p>
            </Swap>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <Swap id={active.id} dir={current.dir}>
                <p className="text-[13px] text-[#3a1219]">{active.name}</p>
                <p className="mt-1 text-[13px] text-[#3a1219]/65">
                  {active.service} · {active.city}
                </p>
              </Swap>

              <div className="flex items-center gap-2.5">
                {testimonials.map((t, i) => {
                  const isActive = i === current.index;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`Show review from ${t.name}`}
                      aria-pressed={isActive}
                      onClick={() => go(i)}
                      className={`relative block h-[30px] w-[30px] overflow-hidden rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b1a1a] ${
                        isActive
                          ? "ring-2 ring-[#3a1219] ring-offset-2 ring-offset-[#eae1d8]"
                          : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={t.image}
                        alt=""
                        fill
                        sizes="30px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <p className="mt-10 text-center text-[11px] text-[#3a1219]/55">
          Sample client stories shown for design preview. Swap in real reviews before launch.
        </p>
      </div>
    </section>
  );
}