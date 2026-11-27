import React from "react";

interface PrepCard {
  id: string;
  label: string;
  title: string;
  items: string[];
  isDark?: boolean;
}

const prepCards: PrepCard[] = [
  {
    id: "skin",
    label: "48 Hours Before",
    title: "Skin",
    items: [
      "Exfoliate gently — no peels, retinols or new products",
      "Get brow waxing or tinting done now, not the day before",
      "Drink plenty of water",
    ],
  },
  {
    id: "hair",
    label: "The Night Before",
    title: "Hair",
    items: [
      "Wash and fully dry your hair — skip heavy oils and masks",
      "Day-old, clean hair holds curls and pins best",
      "Sleep on a silk pillowcase if you have one",
    ],
  },
  {
    id: "arrive",
    label: "Morning Of",
    title: "Arrive fresh",
    items: [
      "Come with a clean face — no makeup or heavy moisturizer",
      "Wear a button-up or zip top",
      "Eat something light beforehand",
    ],
  },
  {
    id: "kit",
    label: "Bring With You",
    title: "Your kit",
    items: [
      "2–3 inspiration photos",
      "Hair accessories, veil or clip-in extensions",
      "Your lipstick shade for touch-ups",
    ],
    isDark: true,
  },
];

export default function ArriveReadySection() {
  return (
    <section className="bg-[#D9CBBF] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
              Before Your Appointment
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
              How to <span className="italic">arrive ready</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#4A2E2A]/70 md:pb-2">
            A little prep at home makes a big difference to how your makeup wears and how well your hair holds.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {prepCards.map((card) => (
            <div
              key={card.id}
              className={`flex flex-col rounded-[1.5rem] p-6 ${
                card.isDark ? "bg-[#3D1E1E] text-[#F2EBE1]" : "bg-[#F2ECE4] text-[#2B1114]"
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-[9px] font-bold tracking-wider uppercase ${
                  card.isDark ? "bg-white/10 text-[#E8E2DA]/80" : "bg-[#E3D5C8] text-[#4A2E2A]"
                }`}
              >
                {card.label}
              </span>
              <h3 className="mt-4 font-serif text-2xl">
                {card.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {card.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs leading-relaxed">
                    <span
                      className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                        card.isDark ? "bg-[#E8E2DA]/50" : "bg-[#2B1114]/30"
                      }`}
                    />
                    <span className={card.isDark ? "text-[#E8E2DA]/80" : "text-[#4A2E2A]/80"}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-4 rounded-full bg-[#F2ECE4] px-6 py-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2B1114] text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </div>
          <p className="text-xs text-[#4A2E2A]/80 md:text-sm">
            Have fine or short hair? Clip-in extensions can be blended in for fuller waves and updos — just bring them along.
          </p>
        </div>
      </div>
    </section>
  );
}