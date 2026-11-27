"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Reel = {
  id: number;
  video: string;
  title: string;
  desc: string;
};

const reels: Reel[] = [
  {
    id: 1,
    video: "/vid-1.mp4",
    title: "Getting Ready",
    desc: "Cleanse, mist and prime",
  },
  {
    id: 2,
    video: "/vid-2.mp4",
    title: "Skin Prep",
    desc: "A smooth, glowing base",
  },
  {
    id: 3,
    video: "/vid-3.mp4",
    title: "Eye Detail",
    desc: "Soft liner lids, step by step",
  },
  {
    id: 4,
    video: "/vid-4.mp4",
    title: "Lash Close-up",
    desc: "Fluttery strip lashes",
  },
  {
    id: 5,
    video: "/vid-5.mp4",
    title: "Contour & Blush",
    desc: "Sculpted cheeks, rosy flush",
  },
  {
    id: 6,
    video: "/vid-6.mp4",
    title: "Lip Detail",
    desc: "Lined and glossed",
  },
  {
    id: 7,
    video: "/vid-7.mp4",
    title: "The Reveal",
    desc: "The finished look",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Current = { index: number; dir: 1 | -1 };

// The one signature moment: the next video wipes in over the previous one.
const wipe: Variants = {
  enter: (dir: 1 | -1) => ({
    clipPath: dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
  }),
  center: {
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: { duration: 1, ease: EASE },
  },
  exit: {
    scale: 1.08,
    transition: { duration: 1, ease: EASE },
  },
};

export default function ReelsSection() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  // Measure the unclipped outer wrapper so the reveal can't get stuck
  const inView = useInView(frameRef, { amount: 0.2 });
  const [revealed, setRevealed] = useState(false);

  const [current, setCurrent] = useState<Current>({ index: 0, dir: 1 });
  const [progress, setProgress] = useState(0);
  const active = reels[current.index];

  useEffect(() => {
    if (inView) setRevealed(true);
  }, [inView]);

  const go = (index: number) => {
    if (index === current.index) return;
    setProgress(0);
    setCurrent({ index, dir: index > current.index ? 1 : -1 });
  };

  const next = () => go((current.index + 1) % reels.length);

  // Only play while the player is on screen
  useEffect(() => {
    const root = frameRef.current;
    if (!root) return;
    const videos = root.querySelectorAll<HTMLVideoElement>("video");
    videos.forEach((v) => {
      if (!inView) v.pause();
      else if (v.dataset.id === String(active.id)) v.play().catch(() => {});
    });
  }, [inView, active.id]);

  return (
    <section className="w-full bg-[#e8dfd5] py-20 font-[family-name:var(--font-inter)] md:py-28">
      {/* Header */}
      <div className="mx-auto mb-14 flex max-w-[1440px] flex-col justify-between gap-8 px-6 md:mb-20 md:flex-row md:items-end lg:px-[72px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-5xl font-normal italic leading-[1.02] tracking-tight text-[#2a1410] md:text-7xl">
            Behind the Glam
          </h2>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-[#2a1410]/70">
            A full glam in seven short reels, from first prep to the final
            reveal.
          </p>
        </motion.div>

        <a
          href="https://instagram.com/Pretty Touch.atelier"
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn relative inline-flex h-12 items-center gap-2 self-start overflow-hidden rounded-full bg-[#4a0e0e] px-7 text-[13px] font-semibold text-white md:self-auto"
        >
          <span className="absolute inset-0 translate-y-full bg-[#8b1a1a] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0" />
          <span className="relative">Follow on Instagram</span>
          <ArrowUpRight
            size={16}
            className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
        </a>
      </div>

      {/* Player + chapter list */}
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-[72px]">
        {/* Arch-shaped player */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          {/* Outer wrapper: never clipped, so the browser can tell when it's on screen */}
          <div
            ref={frameRef}
            className={`relative aspect-[9/16] w-[min(100%,340px)] rounded-t-[999px] transition-shadow duration-[1200ms] ${
              revealed ? "shadow-[0_30px_60px_-25px_rgba(42,20,16,0.6)]" : ""
            }`}
          >
            {/* Inner layer: this is the one that gets clipped and revealed */}
            <motion.div
              initial={false}
              animate={{
                clipPath:
                  revealed || reduceMotion
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(100% 0% 0% 0%)",
              }}
              transition={{ duration: reduceMotion ? 0 : 1.2, ease: EASE }}
              className="absolute inset-0 overflow-hidden rounded-t-[999px] bg-[#2a1410]"
            >
              <AnimatePresence initial={false} custom={current.dir}>
                <motion.video
                  key={active.id}
                  data-id={active.id}
                  src={active.video}
                  custom={current.dir}
                  variants={wipe}
                  initial={reduceMotion ? false : "enter"}
                  animate="center"
                  exit={reduceMotion ? undefined : "exit"}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onEnded={next}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.duration) setProgress(v.currentTime / v.duration);
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Soft wash so the chip stays readable */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/25" />

              <div className="absolute left-1/2 top-[18%] z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/25 py-1 pl-1 pr-3 backdrop-blur-md">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4a0e0e] text-[10px] font-bold text-white">
                  V
                </span>
                <span className="text-[11px] font-medium text-white/90">
                  Pretty Touch.atelier
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Chapters */}
        <ul className="order-2 lg:order-1 lg:col-span-7">
          {reels.map((reel, i) => {
            const isActive = i === current.index;
            return (
              <motion.li
                key={reel.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
                className="relative border-b border-[#4a0e0e]/15 first:border-t"
              >
                <button
                  type="button"
                  aria-current={isActive}
                  onPointerEnter={(e) => e.pointerType === "mouse" && go(i)}
                  onFocus={() => go(i)}
                  onClick={() => go(i)}
                  className="group flex w-full cursor-pointer items-baseline gap-5 py-5 text-left outline-none focus-visible:bg-[#4a0e0e]/5 md:gap-8 md:py-6"
                >
                  <span
                    className={`w-8 shrink-0 font-[family-name:var(--font-playfair)] text-sm tabular-nums transition-colors duration-500 ${
                      isActive ? "text-[#8b1a1a]" : "text-[#2a1410]/35"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`flex-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "translate-x-0" : "group-hover:translate-x-2"
                    }`}
                  >
                    <span
                      className={`block font-[family-name:var(--font-playfair)] text-3xl leading-tight transition-colors duration-500 md:text-5xl ${
                        isActive
                          ? "text-[#2a1410]"
                          : "text-[#2a1410]/35 group-hover:text-[#2a1410]/70"
                      }`}
                    >
                      {reel.title}
                    </span>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease: EASE }}
                          className="block overflow-hidden"
                        >
                          <span className="block pt-2 text-[15px] text-[#2a1410]/70">
                            {reel.desc}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>

                {/* Playback progress sits on the row's divider */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-transparent">
                    <div
                      className="h-full origin-left bg-[#8b1a1a]"
                      style={{ transform: `scaleX(${progress})` }}
                    />
                  </div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
