import React from "react";

const contactCards = [
  {
    id: "phone",
    label: "Call or Text",
    value: "(512) 555-0148",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    value: "hello@Pretty Touchatelier.com",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: "studio",
    label: "Studio",
    value: "South Lamar, Austin, TX",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "hours",
    label: "Hours",
    value: "Tue–Sat from 9:00 AM · Sun for weddings",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function ContactCards() {
  return (
    <section className="bg-[#E8E2DA] px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {contactCards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col rounded-[1.5rem] bg-[#F2ECE4] p-6"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2B1114] text-[#E8E2DA]">
              {card.icon}
            </div>
            <p className="mt-5 text-[10px] font-bold tracking-widest text-[#6B4A45] uppercase">
              {card.label}
            </p>
            <p className="mt-2 font-serif text-lg leading-snug text-[#2B1114]">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
