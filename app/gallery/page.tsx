import React from "react";
import GalleryHeader from "@/app/component/gallery/GalleryHeader";
import GalleryGrid from "@/app/component/gallery/GalleryGrid";
import CategoryMarquee from "@/app/component/gallery/CategoryMarquee";
import CtaBanner from "../component/CtaBanner";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#E8E2DA]">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 md:px-12 lg:px-20">
        <GalleryHeader />
        <GalleryGrid />
        <CategoryMarquee />
      </div>
      <div className="pb-16">
        <CtaBanner
          title="Found your"
          titleItalic="look?"
          description="Request a time online or call the studio — we'll confirm by text within one business day."
          primaryBtnText="Book an Appointment"
          secondaryBtnText="(512) 555-0148"
          showArrow={true}
        />
      </div>
    </main>
  );
}