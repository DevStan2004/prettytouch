import React from "react";

interface CtaBannerProps {
  title?: string;
  titleItalic?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  showArrow?: boolean;
}

export default function CtaBanner({
  title = "Ready when",
  titleItalic = "you are",
  description = "Tell us about your event and we'll recommend the right service and timing.",
  primaryBtnText = "Book an Appointment",
  secondaryBtnText = "(512) 555-0148",
  showArrow = true,
}: CtaBannerProps) {
  return (
    <section className="bg-[#E8E2DA] px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#2B1114] px-8 py-10 md:flex-row md:items-center md:px-12">
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl text-[#F2EBE1] md:text-4xl">
            {title} <span className="italic">{titleItalic}</span>
          </h2>
          <p className="mt-2 text-xs text-[#E8E2DA]/70 md:text-sm">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-full bg-[#E8E2DA] px-6 py-3 text-xs font-semibold text-[#2B1114] transition-colors hover:bg-[#F2EBE1]">
            {primaryBtnText}
            {showArrow && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
          <button className="rounded-full border border-[#E8E2DA]/30 px-6 py-3 text-xs font-semibold text-[#E8E2DA] transition-colors hover:bg-[#E8E2DA]/10">
            {secondaryBtnText}
          </button>
        </div>
      </div>
    </section>
  );
}