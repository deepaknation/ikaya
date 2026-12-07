"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LUXURY_EASE } from "@/lib/sanctuary-data";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="order-7 bg-white">
      {/* 1. Bottom Atmospheric CTA Card (Rounded break before Rich Black footer) */}
      <div className="mx-auto max-w-[1380px] px-4 pb-10 sm:px-8 sm:pb-14 lg:px-10 lg:pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-[#05080F] min-h-[380px] sm:min-h-[410px] lg:min-h-[440px]">
          <Image
            src="/images/cta-silence-cabin.jpg"
            alt="Glowing mountain cabin tucked into dark evergreen pines at dusk"
            fill
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover object-center brightness-[0.82]"
          />

          {/* Subtle Ambient Warm Window Glow Pulse */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-[16%] bottom-[20%] h-44 w-44 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 198, 102, 0.3) 0%, rgba(196, 164, 89, 0.1) 50%, transparent 72%)",
            }}
          />

          {/* Drifting Mist Layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 animate-mist-slow"
            style={{
              background:
                "radial-gradient(ellipse 90% 60% at 35% 30%, rgba(39, 74, 80, 0.42) 0%, transparent 100%)",
            }}
          />

          {/* Dark Readability Gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#05080F]/80 via-[#05080F]/35 to-[#274A50]/35 lg:bg-gradient-to-r lg:from-[#05080F]/82 lg:via-[#05080F]/45 lg:to-transparent"
          />

          {/* Content: Centered on Mobile (<768px), Left-Aligned on Desktop (lg:) */}
          <div className="relative z-10 flex min-h-[380px] sm:min-h-[410px] lg:min-h-[440px] flex-col items-center justify-center px-6 py-12 text-center lg:items-start lg:justify-center lg:px-14 lg:text-left">
            <div className="max-w-xl">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, ease: LUXURY_EASE }}
                  className="editorial-heading text-[32px] leading-[1.08] font-normal text-white sm:text-[42px] lg:text-[48px]"
                >
                  Find where silence
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
                  className="editorial-heading text-[32px] leading-[1.08] font-normal text-white sm:text-[42px] lg:text-[48px]"
                >
                  feels luxurious.
                </motion.h2>
              </div>

              <p className="mx-auto mt-3.5 max-w-sm text-xs leading-relaxed text-white/80 sm:text-sm lg:mx-0">
                Handpicked cabins and nature retreats for unforgettable escapes.
              </p>

              {/* Frosted Glass Dual-CTA Bar */}
              <div className="mt-7 inline-flex items-center gap-1.5 rounded-full glass-sanctuary p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => scrollTo("#cabins")}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-colors duration-300 hover:bg-[#FFF0BB] cursor-pointer"
                >
                  <span>BOOK NOW</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#destinations")}
                  className="rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:text-[#FFF0BB] cursor-pointer"
                >
                  EXPLORE CABINS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Rich Black (#05080F) Footer with Full Vertical IKAYA Emblem + Night Cabin */}
      <div className="relative overflow-hidden bg-[#05080F] pt-14 pb-28 text-white sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-24">
        {/* Atmospheric Night Cabin Image at Bottom-Right (Desktop) / Bottom-Center (Mobile) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] sm:h-[320px] lg:left-[38%] lg:h-[380px]"
        >
          <Image
            src="/images/footer-cabin.jpg"
            alt="Minimalist architectural glass cabin glowing softly in the night forest"
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover object-bottom opacity-65"
          />

          {/* Gentle Warm Cabin Glow Pulse */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 bottom-[20%] h-44 w-64 -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 198, 102, 0.24) 0%, transparent 68%)",
            }}
          />

          {/* Slow Drifting Night Mist */}
          <div
            className="absolute inset-0 animate-mist-slow"
            style={{
              background:
                "radial-gradient(ellipse 75% 45% at 50% 60%, rgba(39, 74, 80, 0.22) 0%, transparent 100%)",
            }}
          />

          {/* Seamless Fade into Rich Black #05080F */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #05080F 0%, rgba(5,8,15,0.65) 45%, rgba(5,8,15,0.2) 100%)",
            }}
          />
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #05080F 0%, rgba(5,8,15,0.4) 35%, transparent 70%)",
            }}
          />
        </div>

        {/* Footer Foreground Content */}
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Brand Column: Full Vertical IKAYA Emblem (circular emblem + IKAYA + gold lotus + THE STILLNESS SANCTUARY) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-block">
                <Image
                  src="/images/ikaya-logo.png"
                  alt="IKAYA — The Stillness Sanctuary"
                  width={185}
                  height={176}
                  className="h-auto w-[150px] sm:w-[175px] object-contain"
                />
              </div>

              <p className="text-xs font-medium tracking-wide text-[#FFF0BB]/90">
                Escapes worth disappearing into.
              </p>

              <p className="max-w-sm text-xs leading-relaxed text-white/60">
                IKAYA is a curated sanctuary platform for discovering and booking
                luxury cabins, forest hideaways, lakeside lodges, and quiet
                alpine retreats.
              </p>

              <p className="tabular-figures pt-2 text-[11px] tracking-wide text-white/45">
                © 2026 IKAYA. All rights reserved.
              </p>
            </div>

            {/* Navigation Columns (3 compact columns on mobile matching Mobile Figma Frame, spacious right grid on Desktop) */}
            <div className="grid grid-cols-3 gap-6 lg:col-span-7 lg:pl-16">
              <div>
                <h3 className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#C4A459] uppercase">
                  COMPANY
                </h3>
                <ul className="space-y-2.5 text-xs text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#about")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Story
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#moods")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Journal
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#amenities")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Sanctuaries
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#reviews")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#C4A459] uppercase">
                  LINKS
                </h3>
                <ul className="space-y-2.5 text-xs text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#hero")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#destinations")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Destinations
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#cabins")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      Cabins
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#about")}
                      className="transition-colors hover:text-[#FFF0BB] cursor-pointer"
                    >
                      About
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#C4A459] uppercase">
                  SOCIAL MEDIA
                </h3>
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4 text-[#FFF0BB]">
                  <a
                    href="#hero"
                    aria-label="IKAYA on X"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FFF0BB]/20 bg-white/5 text-xs transition hover:border-[#C4A459] hover:text-[#C4A459]"
                  >
                    𝕏
                  </a>
                  <a
                    href="#hero"
                    aria-label="IKAYA on Instagram"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FFF0BB]/20 bg-white/5 transition hover:border-[#C4A459] hover:text-[#C4A459]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className="h-3.5 w-3.5"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="#hero"
                    aria-label="IKAYA on YouTube"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FFF0BB]/20 bg-white/5 transition hover:border-[#C4A459] hover:text-[#C4A459]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className="h-3.5 w-3.5"
                    >
                      <rect x="3" y="6" width="18" height="12" rx="4" />
                      <polygon points="10,9.5 15.5,12 10,14.5" fill="currentColor" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
