"use client";

import React from "react";
import Image from "next/image";

interface InstagramPost {
  id: number;
  src: string;
  alt: string;
  topOffset: string;
}

const instagramPosts: InstagramPost[] = [
  { id: 1, src: "/16.jpg", alt: "Elegant finger waves", topOffset: "mt-24" },
  { id: 2, src: "/4.jpg", alt: "Bridal braided updo", topOffset: "mt-0" },
  { id: 3, src: "/7.jpg", alt: "Soft loose waves", topOffset: "mt-16" },
  { id: 4, src: "/11.jpg", alt: "Two brides elegant looks", topOffset: "mt-4" },
];

const navLinks = [
  "Home",
  "About",
  "Services & Pricing",
  "Bridal",
  "Portfolio",
  "Gallery",
  "Contact",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2B1114] pt-24 pb-8 text-[#E8E2DA]">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 md:px-12 lg:px-20">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E8E2DA]/80 uppercase">
          Let's Connect on the Grid
        </p>

        <div className="relative mt-16 flex w-full items-start justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-4 top-1/2 hidden h-40 w-40 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#E8E2DA]/20 text-center transition-colors hover:bg-[#E8E2DA]/5 lg:flex"
          >
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase leading-relaxed text-[#E8E2DA]">
              Go to
              <br />
              Instagram
            </span>
          </a>

          <div className="relative z-10 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className={`group relative aspect-[4/5] w-full overflow-hidden rounded-2xl ${post.topOffset} transition-transform duration-300 hover:-translate-y-2`}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {post.id === 2 && (
                  <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#2B1114]/60 text-white backdrop-blur-sm">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                )}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <span className="whitespace-nowrap rounded-full bg-[#E8E2DA] px-4 py-1.5 text-[10px] font-semibold tracking-wider text-[#2B1114] uppercase shadow-sm">
                    View Post
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-20 w-full">
          <h1 className="pointer-events-none select-none text-center font-serif text-[22vw] leading-none tracking-tighter text-[#E8E2DA] md:text-[18vw] lg:text-[16rem]">
            PRETTY TOUCH
          </h1>
        </div>

        <div className="mt-12 w-full border-t border-[#E8E2DA]/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[10px] font-medium tracking-wider text-[#E8E2DA]/70 uppercase transition-colors hover:text-[#E8E2DA]"
                >
                  {link}
                </a>
              ))}
            </nav>
            <div className="flex flex-col items-center gap-2 text-[10px] text-[#E8E2DA]/60 md:items-end">
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:+15125550148"
                  className="transition-colors hover:text-[#E8E2DA]"
                >
                  (512) 555-0148
                </a>
                <a
                  href="mailto:hello@Pretty Touchabeauty.com"
                  className="transition-colors hover:text-[#E8E2DA]"
                >
                  hello@Pretty Touchabeauty.com
                </a>
                <span>Austin, TX</span>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[10px] text-[#E8E2DA]/40 md:flex-row">
            <p>© 2026 Pretty Touch Makeup Atelier. All rights reserved.</p>
            <a href="#" className="transition-colors hover:text-[#E8E2DA]">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
