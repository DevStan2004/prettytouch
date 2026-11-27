"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

const STEP_MS = 6000;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Step = {
  id: number;
  title: string;
  desc: string;
  image: string;
  position?: string;
};

const steps: Step[] = [
  {
    id: 1,
    title: "Consultation",
    desc: "We talk through your event, skin and style so the plan is clear before we begin.",
    image: "/19.jpg",
  },
  {
    id: 2,
    title: "Trial Session",
    desc: "A full run-through of your look, adjusted until you love every detail.",
    image: "/12.jpg",
  },
  {
    id: 3,
    title: "Skin Prep",
    desc: "Cleanse, hydrate and prime for a smooth base that lasts all day.",
    image: "/24.png",
  },
  {
    id: 4,
    title: "Makeup & Hair",
    desc: "Your look comes together, with hair and makeup done in one calm sequence.",
    image: "/1.jpg",
  },
  {
    id: 5,
    title: "Final Touches",
    desc: "Last checks and setting before photos so your look stays fresh from the first click to the last.",
    image: "/9.jpg",
  },
];

export default function ProcessSection() {
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { amount: 0.4 });

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const progressRef = useRef(0);
  const fillRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduceMotion || paused || !inView) return;

    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      progressRef.current += (now - last) / STEP_MS;
      last = now;

      if (progressRef.current >= 1) {
        progressRef.current = 0;
        setActive((a) => (a + 1) % steps.length);
      }
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progressRef.current})`;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused, inView, reduceMotion]);

  const select = (i: number) => {
    if (i === active) return;
    progressRef.current = 0;
    setActive(i);
  };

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
            The Process
          </span>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:gap-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl font-normal leading-[1.1] tracking-tight text-[#3a1219] md:text-5xl">
              From First Call to <span className="italic">Final Touch</span>
            </h2>
            <p className="max-w-[270px] text-[13px] leading-relaxed text-[#3a1219]/65">
              A calm, planned experience in five steps. Tap each one to see what happens.
            </p>
          </div>
        </motion.div>

        <div ref={wrapRef}>
          <ul
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="m-0 flex h-[600px] flex-col gap-2 p-0 md:h-[420px] md:flex-row lg:h-[440px]"
          >
            {steps.map((step, i) => {
              const isActive = i === active;
              const num = String(i + 1).padStart(2, "0");

              return (
                <motion.li
                  key={step.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
                  className={`min-h-0 min-w-0 basis-0 list-none transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "grow-[3.4]" : "grow"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-label={`Step ${num}: ${step.title}`}
                    onClick={() => select(i)}
                    className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#2a1410] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#8b1a1a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e0d5c7]"
                  >
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      style={{ objectPosition: step.position ?? "center" }}
                      className={`object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "scale-100" : "scale-[1.12]"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c0a07]/80 via-[#1c0a07]/10 to-[#1c0a07]/25" />
                    <div
                      className={`absolute inset-0 bg-[#2a1410]/30 transition-opacity duration-700 ${
                        isActive ? "opacity-0" : "opacity-100 group-hover:opacity-60"
                      }`}
                    />

                    <span
                      className={`absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-500 md:hidden ${
                        isActive ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                      }`}
                    >
                      <span className="font-[family-name:var(--font-playfair)] text-2xl leading-none text-white">
                        {num}
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-xl font-medium text-white">
                        {step.title}
                      </span>
                    </span>

                    <span
                      className={`absolute inset-0 hidden transition-opacity duration-500 md:block ${
                        isActive ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                      }`}
                    >
                      <span className="absolute left-5 top-5 block">
                        <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/80">
                          Step
                        </span>
                        <span className="block font-[family-name:var(--font-playfair)] text-[40px] leading-none text-white">
                          {num}
                        </span>
                      </span>
                      <span className="absolute bottom-6 left-5 rotate-180 font-[family-name:var(--font-playfair)] text-[22px] font-medium text-white [writing-mode:vertical-rl]">
                        {step.title}
                      </span>
                    </span>

                    <span
                      className={`absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-500 md:p-8 ${
                        isActive ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <span className="block">
                        <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/80">
                          Step
                        </span>
                        <span className="block font-[family-name:var(--font-playfair)] text-[40px] leading-none text-white md:text-5xl">
                          {num}
                        </span>
                      </span>

                      <span
                        className={`block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[260px] lg:w-[380px] ${
                          isActive ? "translate-y-0 delay-300" : "translate-y-4"
                        }`}
                      >
                        <span className="block font-[family-name:var(--font-playfair)] text-3xl font-medium leading-tight text-white md:text-4xl">
                          {step.title}
                        </span>
                        <span className="mt-3 block text-[13px] leading-relaxed text-white/85">
                          {step.desc}
                        </span>

                        <span className="mt-5 flex gap-1.5" aria-hidden>
                          {steps.map((s, j) => {
                            const isCurrent = isActive && j === active;
                            const scale = j < active ? 1 : isCurrent && reduceMotion ? 1 : 0;
                            return (
                              <span
                                key={s.id}
                                className="relative block h-[3px] w-6 overflow-hidden rounded-full bg-white/30"
                              >
                                <span
                                  ref={isCurrent ? fillRef : undefined}
                                  className="absolute inset-0 origin-left bg-white"
                                  style={{ transform: `scaleX(${scale})` }}
                                />
                              </span>
                            );
                          })}
                        </span>
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}