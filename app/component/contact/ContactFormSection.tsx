"use client";

import React from "react";
import Image from "next/image";

const visitDetails = [
  {
    id: "location",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    text: "South Lamar, Austin, TX · free parking",
  },
  {
    id: "hours",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    text: "On-location from 6:00 AM for weddings",
  },
  {
    id: "email",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    text: "Replies within one business day",
  },
];

export default function ContactFormSection() {
  return (
    <section className="bg-[#E8E2DA] px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative min-h-[400px] overflow-hidden rounded-[2rem] lg:min-h-full">
          <Image
            src="/22.png"
            alt="Studio vanity"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div className="absolute top-6 left-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B1114] text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>

          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-black/40 p-6 backdrop-blur-md">
            <h3 className="text-[10px] font-bold tracking-[0.15em] text-white/90 uppercase">
              Visit the Studio
            </h3>
            <ul className="mt-4 flex flex-col gap-4">
              {visitDetails.map((item) => (
                <li key={item.id} className="flex items-center gap-3 text-sm text-white/80">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-[2rem] bg-[#F2ECE4] p-8 md:p-12">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            Request a Time
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#4A2E2A] md:text-5xl">
            Let's plan <span className="italic">your look</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6B4A45]">
            Send your details and we'll confirm by text within one business day.
          </p>

          <form className="mt-8 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Full name *</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Mobile number *</label>
                <input
                  type="tel"
                  placeholder="(555) 555-0123"
                  className="w-full rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-[#4A2E2A]">Email</label>
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-[#4A2E2A]">Service</label>
              <div className="relative">
                <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                  <option>Soft Glam Makeup</option>
                  <option>Full Glam Makeup</option>
                  <option>Natural Makeup</option>
                  <option>Hair Styling</option>
                  <option>Bridal Package</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#4A2E2A]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Preferred date *</label>
                <input
                  type="text"
                  placeholder="mm/dd/yyyy"
                  className="w-full rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Number of people</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4+</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#4A2E2A]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Time of day</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#4A2E2A]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Where</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                    <option>In the studio</option>
                    <option>On location</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#4A2E2A]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-[#4A2E2A]">Anything we should know?</label>
              <textarea
                rows={3}
                placeholder="Skin type, allergies, the event, inspiration links..."
                className="w-full resize-none rounded-xl border border-[#D6C8BC] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#4A2E2A] py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A221F]"
            >
              Request Appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}