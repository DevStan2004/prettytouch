"use client";

import React, { useState } from "react";

const policies = [
  { label: "Deposit", detail: "30% secures your date; balance due at the appointment." },
  { label: "Cancellations", detail: "72 hours' notice for regular appointments; wedding deposits are non-refundable." },
  { label: "Late arrivals", detail: "Services may be shortened after 15 minutes." },
  { label: "Payment", detail: "All major cards and cash accepted." },
];

const faqs = [
  {
    question: "How far ahead should I book?",
    answer: "For events, two to four weeks is usually enough. For weddings, most brides book 6–12 months out.",
  },
  {
    question: "I have sensitive skin or allergies. Can you work with that?",
    answer: "Yes, we use hypoallergenic and fragrance-free products where possible. Please let us know your specific allergies during booking so we can prepare accordingly.",
  },
  {
    question: "Should I come with makeup on?",
    answer: "Please arrive with a clean face. We include a full skin prep routine with every service, and starting fresh ensures the best longevity for your makeup.",
  },
  {
    question: "Do you travel to hotels and venues?",
    answer: "Absolutely. We offer on-location services for weddings, events, and photoshoots. Travel fees may apply depending on the distance from our South Lamar studio.",
  },
  {
    question: "How is my booking confirmed?",
    answer: "A 30% non-refundable deposit and a signed contract are required to secure your date. The remaining balance is due on the day of the appointment.",
  },
];

export default function FaqPoliciesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#D9CBBF] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="flex flex-col">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            FAQ & Policies
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#2B1114] md:text-5xl">
            Good to know <span className="italic">before you book</span>
          </h2>

          <div className="mt-10 rounded-[2rem] bg-[#3D1E1E] p-8 text-[#F2EBE1] md:p-10">
            <h3 className="font-serif text-2xl">Studio policies</h3>
            <div className="mt-6 flex flex-col">
              {policies.map((policy, index) => (
                <div
                  key={policy.label}
                  className={`flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:gap-6 ${
                    index !== policies.length - 1 ? "border-b border-[#E8E2DA]/10" : ""
                  }`}
                >
                  <span className="w-28 shrink-0 text-xs font-semibold text-[#E8E2DA]">
                    {policy.label}
                  </span>
                  <span className="text-xs leading-relaxed text-[#E8E2DA]/70">
                    {policy.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-[1.5rem] bg-[#F2ECE4] transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 text-left md:p-8"
                >
                  <span className="pr-4 font-serif text-lg text-[#2B1114] md:text-xl">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3D1E1E] text-[#F2EBE1] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-[#4A2E2A]/70 md:px-8 md:pb-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}