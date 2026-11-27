import React from "react";
import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="px-4 py-4 md:p-6">
      <div className="relative mx-auto flex min-h-[600px] w-full max-w-[1400px] overflow-hidden rounded-[2rem] bg-[#2B1114]">
        <div className="relative z-10 flex w-full flex-col justify-center px-8 py-20 md:w-[55%] md:px-16 lg:w-[50%] lg:px-24">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#E8E2DA]/70 uppercase">
            <span>Home</span>
            <span>/</span>
            <span>About</span>
          </div>

          <h1 className="mt-6 font-serif text-5xl text-[#F2EBE1] md:text-6xl lg:text-7xl">
            Meet <span className="italic">Pretty Touch</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#E8E2DA]/80">
            A small makeup and hair studio in Austin, TX, led by Mira Hale —
            built on skin prep, calm appointments and looks that last from the
            first photo to the last dance.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-[#E8E2DA] px-6 py-3 text-sm font-medium text-[#2B1114] transition-colors hover:bg-[#F2EBE1]">
              Book a Consultation
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="rounded-full border border-[#E8E2DA]/30 px-6 py-3 text-sm font-medium text-[#E8E2DA] transition-colors hover:bg-[#E8E2DA]/10">
              View Services
            </button>
          </div>
        </div>

        <div className="absolute inset-y-0 right-0 w-[60%] md:w-[50%] lg:w-[55%]">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#2B1114] via-[#2B1114]/40 to-transparent md:via-[#2B1114]/20" />
          <Image
            src="/3.jpg"
            alt="Makeup artist applying makeup"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center pb-8 md:hidden">
          <span className="text-[10px] font-medium tracking-widest text-[#E8E2DA]/50 uppercase">
            Pretty Touch Makeup Atelier
          </span>
        </div>
      </div>
    </section>
  );
}
