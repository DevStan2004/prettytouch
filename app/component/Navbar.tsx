"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Calendar, Phone, X, ArrowRight } from "lucide-react";

const navLinks = ["HOME", "ABOUT", "SERVICES", "GALLERY", "CONTACT"];

const Logo = ({ className = "text-white" }: { className?: string }) => (
  <div className={`flex flex-col items-center justify-center ${className}`}>
    <h1 className="font-[family-name:var(--font-playfair)] text-xl md:text-4xl font-medium tracking-wide">
      Pretty Touch
    </h1>
    <span className="text-[9px] font-semibold uppercase tracking-[0.4em] opacity-80 mt-1">
      Makeup Atelier
    </span>
  </div>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (latest > previous && latest > 50) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: "0%" },
          hidden: { y: "-100%" },
        }}
        animate={hidden && !isOpen ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-10 lg:px-[72px] transition-colors duration-300 ${
          isScrolled ? "bg-[#2a1410]/80 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <button 
          onClick={() => setIsOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20"
        >
          <Menu size={20} />
        </button>

        <a href="/">
          <Logo />
        </a>

        <div className="md:flex items-center gap-3 hidden">
          {/* Custom Instagram Icon */}
          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </button>
          
          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20">
            <Calendar size={18} />
          </button>
          
          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20">
            <Phone size={18} />
          </button>
        </div>
      </motion.header>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#f4ebe1] text-[#2a1410]"
          >
            <div className="flex items-center justify-between px-6 py-6 md:px-10 lg:px-[72px]">
              <button 
                onClick={() => setIsOpen(false)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2a1410]/20 bg-white transition-colors hover:bg-gray-100"
              >
                <X size={20} />
              </button>
              
              <Logo className="text-[#2a1410]" />

              <button className="flex h-12 items-center gap-2 rounded-full bg-[#2a1410] px-6 text-sm font-semibold text-white transition-colors hover:bg-black">
                Book Now <ArrowRight size={16} />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-2 pb-20">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={link === 'HOME' ? '/' : `/${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 text-center text-4xl font-[family-name:var(--font-playfair)] transition-colors hover:text-[#8b1a1a] md:text-6xl"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}