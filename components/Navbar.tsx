"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { LUXURY_EASE } from "@/lib/sanctuary-data";

const NAV_ITEMS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "Destinations", href: "#destinations", id: "destinations" },
  { label: "Cabins", href: "#cabins", id: "cabins" },
  { label: "About", href: "#about", id: "about" },
];

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [activeNav, setActiveNav] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string, href: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#05080F]/82 backdrop-blur-md border-b border-[#FFF0BB]/12 py-3"
            : "bg-transparent pt-5 pb-3 lg:pt-7"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Horizontal IKAYA Lockup: Emblem Left + Wide-Set Serif Wordmark in Buttercream (#FFF0BB) */}
          <button
            type="button"
            onClick={() => handleNavClick("hero", "#hero")}
            className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
            aria-label="IKAYA — The Stillness Sanctuary Home"
          >
            <div className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 transition-transform duration-500 group-hover:scale-105">
              <Image
                src="/images/ikaya-emblem.png"
                alt="IKAYA mountain pine and sun emblem"
                fill
                sizes="36px"
                priority
                className="object-contain"
              />
            </div>
            <span className="font-brand text-sm sm:text-base font-medium tracking-[0.3em] text-[#FFF0BB] uppercase leading-none">
              IKAYA
            </span>
          </button>

          {/* Desktop Floating Glass Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#05080F]/45 backdrop-blur-md border border-[#FFF0BB]/18 p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id, item.href)}
                  className={`relative rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-white/75 hover:text-[#FFF0BB]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ikaya-nav-pill"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#05080F]/85 border border-[#FFF0BB]/15 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Primary Pill CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => handleNavClick("cabins", "#cabins")}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#05080F] uppercase transition-all duration-300 hover:bg-[#FFF0BB] cursor-pointer"
            >
              <span>FIND YOUR CABIN</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile 2-Line Hamburger Menu Button (Matching Mobile Figma Frame) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex lg:hidden h-10 w-10 flex-col items-end justify-center gap-[5px] rounded-full focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`block h-[1.5px] bg-[#FFF0BB] transition-all duration-300 ${
                mobileMenuOpen ? "w-6 translate-y-[3.25px] rotate-45" : "w-6"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[#FFF0BB] transition-all duration-300 ${
                mobileMenuOpen ? "w-6 -translate-y-[3.25px] -rotate-45" : "w-4"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Sanctuary Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#05080F]/96 backdrop-blur-xl px-6 pt-24 pb-10 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#C4A459] uppercase">
                The Stillness Sanctuary
              </p>
              {[
                { label: "Home", href: "#hero", id: "hero" },
                { label: "Find Your Mood", href: "#moods", id: "moods" },
                { label: "Destinations", href: "#destinations", id: "destinations" },
                { label: "Amenities", href: "#amenities", id: "amenities" },
                { label: "Featured Cabins", href: "#cabins", id: "cabins" },
                { label: "Guest Stories", href: "#reviews", id: "reviews" },
              ].map((link, index) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: LUXURY_EASE,
                  }}
                  onClick={() => handleNavClick(link.id, link.href)}
                  className="flex items-center justify-between border-b border-white/10 pb-3 text-left text-2xl font-light tracking-[-0.02em] text-white hover:text-[#FFF0BB] cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#C4A459]" />
                </motion.button>
              ))}
            </div>

            <div className="space-y-5">
              <button
                type="button"
                onClick={() => handleNavClick("cabins", "#cabins")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-xs font-semibold tracking-[0.12em] text-[#05080F] uppercase"
              >
                <span>FIND YOUR CABIN</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-white/45">
                © 2026 IKAYA. All rights reserved.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
