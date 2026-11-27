"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import Lenis from "lenis";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}

function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M50 15C50 15 35 30 35 50C35 70 50 85 50 85C50 85 65 70 65 50C65 30 50 15 50 15Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 50C20 50 35 35 50 35C65 35 80 50 80 50C80 50 65 65 50 65C35 65 20 50 20 50Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="5" fill="currentColor" />
      <path
        d="M30 30L70 70M70 30L30 70"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}

function InitialLoadingScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = logoRef.current?.querySelectorAll("path");
      const circles = logoRef.current?.querySelectorAll("circle");
      
      if (!paths || !circles) return;

      gsap.set(logoRef.current, { opacity: 1 });
      gsap.set(textRef.current, { opacity: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
            onComplete,
          });
        },
      });

      tl.fromTo(
        paths,
        { strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 2.5, ease: "power2.inOut", stagger: 0.15 }
      )
        .fromTo(
          circles,
          { scale: 0, opacity: 0, transformOrigin: "center" },
          { scale: 1, opacity: 1, duration: 1.2, ease: "back.out(1.5)", stagger: 0.1 },
          "-=1.5"
        )
        .fromTo(
          textRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
          "-=0.8"
        )
        .to({}, { duration: 0.5 });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2B1114]"
    >
      <div ref={logoRef} className="mb-8 text-[#E8E2DA] opacity-0">
        <BrandLogo />
      </div>
      <div ref={textRef} className="flex flex-col items-center opacity-0">
        <h1 className="font-serif text-3xl tracking-widest text-[#E8E2DA] uppercase">
          Pretty Touch
        </h1>
        <p className="mt-2 text-[10px] tracking-[0.3em] text-[#E8E2DA]/60 uppercase">
          Makeup Atelier
        </p>
      </div>
    </div>
  );
}

export default function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const closestLink = target.closest("a");

      if (
        closestLink &&
        closestLink.href &&
        !closestLink.href.includes("#") &&
        closestLink.target !== "_blank" &&
        closestLink.origin === window.location.origin
      ) {
        const url = new URL(closestLink.href);
        if (url.pathname !== window.location.pathname && !isTransitioningRef.current) {
          e.preventDefault();
          isTransitioningRef.current = true;
          
          document.body.style.overflow = "hidden";

          const tl = gsap.timeline();

          tl.set(overlayRef.current, { display: "flex", yPercent: 100 })
            .to(overlayRef.current, {
              yPercent: 0,
              duration: 0.8,
              ease: "power4.inOut",
            })
            .fromTo(
              logoRef.current,
              { scale: 0.8, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.5)" },
              "-=0.4"
            )
            .call(() => {
              router.push(url.pathname);
            })
            .to({}, { duration: 0.8 })
            .to(logoRef.current, {
              scale: 1.2,
              opacity: 0,
              duration: 0.5,
              ease: "power2.in",
            })
            .to(overlayRef.current, {
              yPercent: -100,
              duration: 0.8,
              ease: "power4.inOut",
              onComplete: () => {
                gsap.set(overlayRef.current, { display: "none" });
                document.body.style.overflow = "";
                window.scrollTo(0, 0);
                isTransitioningRef.current = false;
              },
            });
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [router]);

  return (
    <>
      <SmoothScroll />
      {isInitialLoad && (
        <InitialLoadingScreen onComplete={() => setIsInitialLoad(false)} />
      )}

      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] hidden flex-col items-center justify-center bg-[#2B1114]"
        style={{ display: "none" }}
      >
        <div ref={logoRef} className="flex flex-col items-center gap-4 text-[#E8E2DA] opacity-0">
          <BrandLogo />
          <span className="font-serif text-sm tracking-widest uppercase">
            Pretty Touch
          </span>
        </div>
      </div>

      {children}
    </>
  );
}