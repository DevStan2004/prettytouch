"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Stat {
  value: number;
  label: string;
}

const stats: Stat[] = [
  { value: 650, label: "Brides styled" },
  { value: 12, label: "Years of artistry" },
  { value: 2400, label: "Looks created" },
];

interface AnimatedCounterProps {
  end: number;
  duration?: number;
}

function AnimatedCounter({ end, duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const currentCount = Math.floor(easeOutQuart * end);

      setCount(currentCount);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);

  return <span ref={ref}>{count.toLocaleString()}+</span>;
}

export default function OurStory() {
  return (
    <section className="bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-12 items-start">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
          <Image
            src="/1.jpg"
            alt="Client with natural makeup"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 30vw"
          />
          <div className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B1114] text-white">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:px-4">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            Our Story
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#2B1114] md:text-5xl">
            Makeup that feels like <span className="italic">you</span>
          </h2>

          <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-[#4A2E2A]/80">
            <p>
              Pretty Touch started with one chair and a simple idea: great
              makeup starts before the makeup. Every appointment begins with a
              skin consultation and a full prep routine, so your base sits
              smoothly, wears all day and photographs beautifully.
            </p>
            <p>
              Today Mira and a small team of licensed artists look after brides,
              bridal parties and everyday clients from our South Lamar studio
              and on location across Central Texas.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="font-serif text-2xl italic text-[#2B1114]">
              Mira Hale
            </h3>
            <p className="mt-1 text-xs font-medium text-[#6B4A45]">
              Founder & Lead Makeup Artist
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#2B1114]/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-serif text-3xl text-[#2B1114] md:text-4xl">
                  <AnimatedCounter end={stat.value} />
                </span>
                <span className="text-[11px] text-[#6B4A45]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] lg:mt-24">
          <Image
            src="/9.jpg"
            alt="Makeup artist styling bride"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 30vw"
          />
        </div>
      </div>
    </section>
  );
}
