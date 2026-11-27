"use client";

import React from "react";
import Image from "next/image";

interface ContactDetail {
  id: string;
  icon: React.ReactNode;
  text: string | React.ReactNode;
}

const contactDetails: ContactDetail[] = [
  {
    id: "phone",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    text: "Call or text: (512) 555-0148",
  },
  {
    id: "email",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    text: "hello@prettytouch.com",
  },
  {
    id: "location",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    text: "South Lamar, Austin, TX",
  },
  {
    id: "hours",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    text: (
      <>
        Tue–Sat from 9:00 AM · Sun for weddings
        <br />
        On-location from 6:00 AM
      </>
    ),
  },
];

export default function BookingSection() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="relative min-h-[500px] overflow-hidden rounded-3xl lg:min-h-full">
          <Image
            src="/14.jpg"
            alt="Elegant bridal updo"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute top-6 left-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#2E1F1B] text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>

          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-black/40 p-6 backdrop-blur-md">
            <h3 className="text-xs font-semibold tracking-[0.15em] text-white/90 uppercase">
              Get in touch
            </h3>
            <ul className="mt-4 flex flex-col gap-3.5">
              {contactDetails.map((item) => (
                <li key={item.id} className="flex items-start gap-3 text-sm text-white/80">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10">
                    {item.icon}
                  </div>
                  <span className="leading-tight">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-3xl bg-[#F2EBE1] p-8 md:p-12">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6B4A45] uppercase">
            Book your date
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#4A2E2A] md:text-5xl">
            Let's Plan <span className="italic">Your Look</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6B4A45]">
            Share your event details and we'll confirm availability by text within one business day.
          </p>

          <form className="mt-8 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Full name *</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Mobile number *</label>
                <input
                  type="tel"
                  placeholder="(555) 555-0123"
                  className="w-full rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Event date *</label>
                <input
                  type="text"
                  placeholder="mm/dd/yyyy"
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => (e.target.type = "text")}
                  className="w-full rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Occasion</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                    <option>Wedding Day Bride</option>
                    <option>Bridal Party</option>
                    <option>Special Event</option>
                    <option>Photoshoot</option>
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
                <label className="text-xs font-medium text-[#4A2E2A]">Package</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
                    <option>Not sure yet</option>
                    <option>Bridal Glam</option>
                    <option>Hair Styling</option>
                    <option>Full Glam</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#4A2E2A]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#4A2E2A]">Number of people</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] focus:border-[#4A2E2A] focus:outline-none">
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

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-[#4A2E2A]">Tell us about your look</label>
              <textarea
                rows={3}
                placeholder="Skin type, allergies, venue, inspiration links..."
                className="w-full resize-none rounded-xl border border-[#D6C8BC] bg-transparent px-4 py-3 text-sm text-[#4A2E2A] placeholder-[#A8988B] focus:border-[#4A2E2A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#4A2E2A] py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A221F]"
            >
              Request Booking
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}