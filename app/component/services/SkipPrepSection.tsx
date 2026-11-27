'use client'
import React, { useState } from "react";
import Image from "next/image";
interface PrepStep {
  id: string;
  number: string;
  title: string;
  description: string;
  duration: string;
}

interface SkinTypeData {
  prep: string;
  primer: string;
  base: string;
  set: string;
}

const prepSteps: PrepStep[] = [
  {
    id: "consultation",
    number: "01",
    title: "Skin consultation",
    description: "We check hydration, oil, texture and sensitivity, and ask about allergies and the products you use at home.",
    duration: "5 min",
  },
  {
    id: "cleanse",
    number: "02",
    title: "Cleanse & tone",
    description: "",
    duration: "5 min",
  },
  {
    id: "hydrate",
    number: "03",
    title: "Hydrate & de-puff",
    description: "",
    duration: "10 min",
  },
  {
    id: "moisturize",
    number: "04",
    title: "Moisturize & massage",
    description: "",
    duration: "5 min",
  },
  {
    id: "prime",
    number: "05",
    title: "Prime for your skin",
    description: "",
    duration: "3 min",
  },
  {
    id: "brows",
    number: "06",
    title: "Brows & lashes set",
    description: "",
    duration: "2 min",
  },
];

const skinTypes = ["Dry", "Oily", "Combination", "Sensitive", "Mature"];

const skinTypeData: Record<string, SkinTypeData> = {
  Dry: {
    prep: "Hydrating serum and a rich cream, plus an extra mask if skin feels tight",
    primer: "Hydrating, dewy primer all over",
    base: "Satin foundation in thin layers, cream blush",
    set: "Powder only where needed, hydrating setting mist",
  },
  Oily: {
    prep: "Gel moisturizer and a mattifying primer",
    primer: "Pore-filling, mattifying primer on T-zone",
    base: "Long-wear matte foundation, powder blush",
    set: "Light setting powder all over, matte setting spray",
  },
  Combination: {
    prep: "Lightweight lotion balanced for both dry and oily zones",
    primer: "Hydrating primer on cheeks, mattifying on T-zone",
    base: "Natural finish foundation, cream-to-powder blush",
    set: "Powder on T-zone only, balancing setting spray",
  },
  Sensitive: {
    prep: "Calming, fragrance-free serum and gentle moisturizer",
    primer: "Green color-correcting or soothing primer",
    base: "Hypoallergenic foundation, cream blush",
    set: "Minimal powder, soothing thermal water mist",
  },
  Mature: {
    prep: "Plumping serum and rich emollient cream",
    primer: "Luminizing, smoothing primer",
    base: "Hydrating foundation, cream blush",
    set: "Very light powder, dewy setting spray",
  },
};

export default function SkinPrepSection() {
  const [activeTab, setActiveTab] = useState("Dry");
  const [activeStep, setActiveStep] = useState<string>("consultation");

  return (
    <section className="bg-[#E8E2DA] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
            Skin Prep
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[#2B1114] md:text-5xl">
            Great makeup starts <span className="italic">before the makeup</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#4A2E2A]/70">
            Six steps we do before any foundation goes on — it's why your makeup sits smoothly, doesn't crease and lasts through the whole event.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-[500px]">
            <Image
              src="/9.jpg"
              alt="Makeup artist working on a client"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#2B1114] text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/50 p-4 backdrop-blur-md">
              <p className="text-[10px] font-bold tracking-widest text-white/70 uppercase">
                Step 01 · {prepSteps.find(s => s.id === activeStep)?.duration || "5 min"}
              </p>
              <h3 className="mt-1 font-serif text-lg text-white">
                {prepSteps.find(s => s.id === activeStep)?.title || "Skin consultation"}
              </h3>
              <p className="mt-1 text-xs text-white/80">
                {prepSteps.find(s => s.id === activeStep)?.description || "Product choice depends on your skin — this is where we decide what goes on it."}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {prepSteps.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`flex flex-col rounded-2xl p-4 text-left transition-colors ${
                  activeStep === step.id
                    ? "bg-[#F2EBE1]"
                    : "bg-[#E3D5C8]/60 hover:bg-[#E3D5C8]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                        activeStep === step.id
                          ? "bg-[#2B1114] text-white"
                          : "bg-transparent text-[#2B1114]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-sm font-medium text-[#2B1114]">
                      {step.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#6B4A45]">{step.duration}</span>
                </div>
                {activeStep === step.id && step.description && (
                  <p className="mt-3 pl-9 text-xs leading-relaxed text-[#4A2E2A]/70">
                    {step.description}
                  </p>
                )}
              </button>
            ))}
            <p className="mt-4 flex items-center gap-2 text-[11px] text-[#6B4A45]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              About 30 minutes of prep, included in the service time.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-[2rem] bg-[#F2EBE1] p-8 md:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#6B4A45] uppercase">
                Prep by Skin Type
              </p>
              <h3 className="mt-4 font-serif text-3xl leading-snug text-[#2B1114] md:text-4xl">
                Your skin decides the products
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4A2E2A]/70">
                Pick your skin type to see how we adjust the prep, primer, base and setting.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {skinTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveTab(type)}
                    className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                      activeTab === type
                        ? "bg-[#2B1114] text-[#F2EBE1]"
                        : "border border-[#2B1114]/20 text-[#2B1114]/70 hover:border-[#2B1114]/40"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#2B1114]/10 bg-white/50 p-5">
                <p className="text-[10px] font-bold tracking-wider text-[#6B4A45] uppercase">Prep</p>
                <p className="mt-2 text-sm text-[#2B1114]/90">{skinTypeData[activeTab].prep}</p>
              </div>
              <div className="rounded-xl border border-[#2B1114]/10 bg-white/50 p-5">
                <p className="text-[10px] font-bold tracking-wider text-[#6B4A45] uppercase">Primer</p>
                <p className="mt-2 text-sm text-[#2B1114]/90">{skinTypeData[activeTab].primer}</p>
              </div>
              <div className="rounded-xl border border-[#2B1114]/10 bg-white/50 p-5">
                <p className="text-[10px] font-bold tracking-wider text-[#6B4A45] uppercase">Base</p>
                <p className="mt-2 text-sm text-[#2B1114]/90">{skinTypeData[activeTab].base}</p>
              </div>
              <div className="rounded-xl border border-[#2B1114]/10 bg-white/50 p-5">
                <p className="text-[10px] font-bold tracking-wider text-[#6B4A45] uppercase">Set</p>
                <p className="mt-2 text-sm text-[#2B1114]/90">{skinTypeData[activeTab].set}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}