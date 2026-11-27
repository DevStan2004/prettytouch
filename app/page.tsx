import Image from "next/image";
import BeautyHero from "./component/BeautyHero";
import AboutArtist from "./component/AboutArtist";
import ServicesSection from "./component/ServicesSection";
import PortfolioCarousel from "./component/PortfolioCarousel";
import ReelsSection from "./component/ReelsSection";
import ProcessSection from "./component/AccordionGallery";
import PackagesSection from "./component/PricingTiers";
import TestimonialsSection from "./component/TestimonialSection";
import GallerySection from "./component/GallerySection";
import FaqSection from "./component/FaqAccordionItem";
import BookingSection from "./component/BookingSection";

export default function Home() {
  return (
    <>
      <BeautyHero />
      <AboutArtist />
      <ServicesSection />
      <PortfolioCarousel />
      <ReelsSection />
      <ProcessSection />
      <PackagesSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <BookingSection />
    </>
  );
}
