import React from "react";
import Image from "next/image";

export default function BridalHero() {
  return (
    <section className="bg-[#E8E2DA] p-4 md:p-8">
      <div className="relative mx-auto flex min-h-[600px] w-full max-w-[1400px] items-center overflow-hidden rounded-[2rem] bg-[#2B1114]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/11.jpg"
            alt="Bride with long wavy hair and soft makeup"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B1114] via-[#2B1114]/80 to-transparent md:via-[#2B1114]/60 lg:w-3/4" />
        </div>

        <div className="relative z-10 flex w-full flex-col px-8 py-24 md:w-2/3 md:px-16 lg:w-1/2 lg:px-24">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#E8E2DA]/70 uppercase">
            <span>Home</span>
            <span>/</span>
            <span>Bridal</span>
          </div>

          <h1 className="mt-6 font-serif text-5xl text-[#F2EBE1] md:text-6xl lg:text-7xl">
            Bridal <span className="italic">Beauty</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#E8E2DA]/80">
            Long-wear makeup and hair for your wedding day, planned around your
            timeline and photographer — with a trial, a calm morning and a
            touch-up kit for the day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-[#E8E2DA] px-6 py-3.5 text-sm font-medium text-[#2B1114] transition-colors hover:bg-[#F2EBE1]">
              Check My Date
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="rounded-full border border-[#E8E2DA]/30 px-6 py-3.5 text-sm font-medium text-[#E8E2DA] transition-colors hover:bg-[#E8E2DA]/10">
              View Packages
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}