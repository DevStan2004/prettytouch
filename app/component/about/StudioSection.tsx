import React from "react";
import Image from "next/image";

const amenities = [
  {
    id: "daylight",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    text: "Daylight vanity stations",
  },
  {
    id: "sanitized",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    text: "Sanitized tools, single-use applicators",
  },
  {
    id: "cruelty",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    text: "Cruelty-free, fragrance-free options",
  },
  {
    id: "space",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    text: "Room for groups of up to 6",
  },
];

const hours = [
  { day: "Tue – Fri", time: "9:00 AM – 7:00 PM" },
  { day: "Saturday", time: "7:00 AM – 5:00 PM" },
  { day: "Sunday", time: "8:00 AM – 2:00 PM (weddings & events)" },
  { day: "Monday", time: "Closed" },
];

export default function StudioSection() {
  return (
    <section className="bg-[#E3D5C8] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="relative aspect-[3/4] w-1/2 overflow-hidden rounded-2xl">
            <Image
              src="/22.png"
              alt="Vanity station in studio"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </div>
          <div className="relative aspect-square w-1/2 overflow-hidden rounded-2xl">
            <Image
              src="/24.png"
              alt="Studio interior detail"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            The Studio
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#2B1114] md:text-5xl">
            A calm, clean space for <br className="hidden md:block" />
            <span className="italic">getting ready</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4A2E2A]/80">
            Our South Lamar studio has daylight vanity stations, room for bridal parties of up to six and free parking right outside.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {amenities.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2ECE4] text-[#2B1114]">
                  {item.icon}
                </div>
                <span className="text-xs leading-snug text-[#4A2E2A]/90">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col border-t border-[#2B1114]/10 pt-6">
            {hours.map((session) => (
              <div key={session.day} className="flex items-start justify-between py-2.5 text-xs">
                <span className="font-semibold text-[#2B1114]">{session.day}</span>
                <span className="text-right text-[#4A2E2A]/70">{session.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}