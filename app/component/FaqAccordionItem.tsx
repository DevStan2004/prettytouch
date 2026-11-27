"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: 1,
    question: "How far ahead should I book?",
    answer:
      "For events, two to four weeks is usually enough. For weddings, most brides book 6–12 months out, with the trial 4–8 weeks before the date.",
  },
  {
    id: 2,
    question: "Do you offer a bridal trial?",
    answer:
      "Yes, we highly recommend a bridal trial. It allows us to perfect your look, test product longevity, and ensure everything is exactly as you envisioned for your big day.",
  },
  {
    id: 3,
    question: "Do you travel to hotels and venues?",
    answer:
      "Absolutely. We offer on-location services for weddings, events, and photoshoots. Travel fees may apply depending on the distance from our studio.",
  },
  {
    id: 4,
    question: "I have sensitive skin or allergies. Can you work with that?",
    answer:
      "Yes. We use high-quality, hypoallergenic products whenever possible. Please let us know about any specific allergies or sensitivities during your consultation so we can accommodate you.",
  },
  {
    id: 5,
    question: "Can you do makeup for my bridal party?",
    answer:
      "We would love to! We offer group rates for bridal parties and can bring additional artists if needed to ensure everyone is ready on time.",
  },
  {
    id: 6,
    question: "How is my booking confirmed?",
    answer:
      "A 50% non-refundable retainer and a signed contract are required to secure your date. The remaining balance is due on the day of the event.",
  },
];

interface FaqAccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqAccordionItem({ item, isOpen, onToggle }: FaqAccordionItemProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#F5F1EB] transition-all">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-serif text-lg text-[#3D1E1E] md:text-xl">
          {item.question}
        </span>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3D1E1E] text-white">
          {isOpen ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          )}
        </div>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-[#3D1E1E]/70">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="min-h-screen bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="flex flex-col justify-start">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#3D1E1E]/60 uppercase">
            FAQ
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[#3D1E1E] md:text-5xl">
            Questions, <span className="italic">Answered</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#3D1E1E]/70">
            Can't find what you're looking for? Send a message and we'll help you plan every look.
          </p>

          <button className="mt-8 flex w-fit items-center gap-2 rounded-full bg-[#3D1E1E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3D1E1E]/90">
            Ask a Question
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <div className="relative mt-12 aspect-[4/3] w-full overflow-hidden rounded-3xl lg:mt-16">
            <Image
              src="/12.jpg"
              alt="Beauty products flatlay"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {faqData.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}