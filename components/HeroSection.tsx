"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  MapPin,
  Calendar,
  Users,
  ArrowUpRight,
  Star,
  Minus,
  Plus,
  Check,
} from "lucide-react";
import { LUXURY_EASE, type DestinationItem } from "@/lib/sanctuary-data";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface HeroSectionProps {
  selectedDestination: DestinationItem["id"] | "all";
  onSelectDestination: (dest: DestinationItem["id"] | "all") => void;
  checkInLabel: string;
  onChangeCheckIn: (label: string) => void;
  guestCount: number;
  onChangeGuestCount: (count: number) => void;
}

type ActiveTab = "destination" | "checkin" | "guests" | null;

const DESTINATION_OPTIONS: {
  id: DestinationItem["id"] | "all";
  label: string;
  sub: string;
}[] = [
  { id: "all", label: "All Sanctuaries", sub: "315+ stays" },
  { id: "forest", label: "Forest", sub: "110+ cabins" },
  { id: "mountain", label: "Mountain", sub: "90+ cabins" },
  { id: "lake", label: "Lake", sub: "75+ cabins" },
  { id: "snow", label: "Snow", sub: "40+ cabins" },
];

const DATE_PRESETS = [
  "Dec 18 – Dec 22",
  "Jan 04 – Jan 08",
  "Jan 16 – Jan 20",
  "Feb 07 – Feb 11",
];

export function HeroSection({
  selectedDestination,
  onSelectDestination,
  checkInLabel,
  onChangeCheckIn,
  guestCount,
  onChangeGuestCount,
}: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const heroRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Multi-layer 3D scroll-linked parallax
  const mountainY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const mountainScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 88]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.14]);
  const cabinY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const searchY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const activeDestLabel =
    selectedDestination === "all"
      ? "Where To Escape?"
      : DESTINATION_OPTIONS.find((d) => d.id === selectedDestination)?.label ??
        "Where To Escape?";

  const toggleTab = (tab: ActiveTab) => {
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  const handleSearchSubmit = () => {
    setActiveTab(null);
    scrollTo("#cabins");
  };

  return (
    <section id="hero" className="order-1 bg-white">
      {/* Main Hero Canvas */}
      <div className="lg:p-3">
        <div
          ref={heroRef}
          className="relative min-h-[760px] sm:min-h-[800px] lg:min-h-[770px] overflow-hidden rounded-b-[28px] lg:rounded-[28px] bg-[#05080F] text-white"
        >
          {/* Layer 1: Background Misty Mountains (moves slowly downward on scroll) */}
          <motion.div
            style={{ y: mountainY, scale: mountainScale }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            <Image
              src="/images/hero-mountains.jpg"
              alt="Misty alpine mountain peaks at dawn"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top brightness-[0.82] contrast-[1.04]"
            />
          </motion.div>

          {/* Hero Readability Overlay (Required exact gradient behind ESCAPE THE ORDINARY) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,8,15,0.45) 0%, transparent 60%)",
            }}
          />

          {/* Subtle Drifting Atmospheric Mist Layer (pre-softened gradient, zero runtime blur filter) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[20%] z-[8] h-[38%] animate-mist-slow"
            style={{
              background:
                "radial-gradient(ellipse 75% 55% at 50% 50%, rgba(215, 228, 232, 0.2) 0%, rgba(39, 74, 80, 0.06) 55%, transparent 78%)",
            }}
          />

          {/* Layer 2: ESCAPE THE ORDINARY Headline (subtly slides & fades down on scroll) */}
          <motion.div
            style={{ y: headlineY, opacity: headlineOpacity }}
            className="pointer-events-none relative z-10 flex flex-col items-center pt-18 sm:pt-24 lg:pt-22 px-4 text-center will-change-transform"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
              className="max-w-[1260px] text-[40px] leading-[0.96] font-medium tracking-[-0.02em] text-white/92 uppercase sm:text-[62px] md:text-[78px] lg:text-[94px] xl:text-[104px]"
            >
              ESCAPE THE{" "}
              <br className="lg:hidden" />
              <span className="bg-gradient-to-b from-white via-white/90 to-white/45 bg-clip-text text-transparent">
                ORDINARY
              </span>
            </motion.h1>
          </motion.div>

          {/* Layer 3: Foreground Alpine Cabin Roof & Meadow (moves upward faster for real 3D depth) */}
          <motion.div
            style={{ y: cabinY }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[68%] sm:h-[70%] lg:h-[74%] will-change-transform"
          >
            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.78) 14%, black 28%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.78) 14%, black 28%, black 100%)",
              }}
            >
              <Image
                src="/images/hero-cabin.jpg"
                alt="Handcrafted wooden cabin perched on alpine mountain ridge"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[center_58%] brightness-[0.88] contrast-[1.06]"
              />
            </div>

            {/* Subtle Ambient Warm Light Pulse on Foreground Cabin Windows */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-[62%] h-36 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 198, 102, 0.34) 0%, rgba(196, 164, 89, 0.12) 48%, transparent 72%)",
              }}
            />

            {/* Bottom Depth Vignette for Crisp Typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#05080F]/92 via-[#05080F]/38 to-transparent"
            />
          </motion.div>

          {/* Layer 4: Foreground Interactive UI (Search Bar, Editorial Headline, Stats) */}
          <div className="relative z-20 mx-auto flex min-h-[590px] sm:min-h-[630px] lg:min-h-[610px] max-w-[1380px] flex-col justify-between px-5 pb-7 pt-3 sm:px-8 lg:px-10 lg:pb-10 lg:pt-6">
            {/* Mobile Editorial Title ABOVE Stacked Glass Search Card (Matching Mobile Figma Frame) */}
            <div className="mt-4 text-center lg:hidden">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.15, ease: LUXURY_EASE }}
                  className="editorial-heading text-[28px] leading-[1.12] font-normal text-white sm:text-[34px]"
                >
                  find cabins worth
                  <br />
                  disappearing into.
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.3, ease: LUXURY_EASE }}
                className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-white/80"
              >
                Discover handcrafted cabins, mountain retreats, and forest
                hideaways designed to help you disconnect from the noise and
                reconnect with what matters.
              </motion.p>
            </div>

            {/* Interactive Glassmorphism Search Card (Horizontal on Desktop, Vertically Stacked on Mobile) */}
            <motion.div
              style={{ y: searchY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
              className="mx-auto mt-6 w-full max-w-[820px] lg:mt-2 will-change-transform"
            >
              <div className="glass-sanctuary rounded-[24px] lg:rounded-[28px] p-4 sm:p-5 lg:px-5 lg:py-3 shadow-2xl">
                {/* Main Triggers */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-2">
                  {/* DESTINATION */}
                  <button
                    type="button"
                    onClick={() => toggleTab("destination")}
                    className={`flex w-full items-center justify-between border-b border-[#FFF0BB]/15 pb-3.5 pt-1 text-left transition-colors lg:w-auto lg:flex-1 lg:justify-start lg:gap-3 lg:border-b-0 lg:border-r lg:border-[#FFF0BB]/15 lg:py-1.5 lg:pr-4 cursor-pointer ${
                      activeTab === "destination" ? "text-[#FFF0BB]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 lg:gap-3">
                      <MapPin className="h-4 w-4 shrink-0 text-[#FFF0BB]/80" />
                      <div>
                        <span className="block text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                          DESTINATION
                        </span>
                        <span className="hidden lg:block text-sm font-medium text-white">
                          {activeDestLabel}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-white lg:hidden">
                      {activeDestLabel}
                    </span>
                  </button>

                  {/* CHECK IN */}
                  <button
                    type="button"
                    onClick={() => toggleTab("checkin")}
                    className={`flex w-full items-center justify-between border-b border-[#FFF0BB]/15 py-3.5 text-left transition-colors lg:w-auto lg:flex-1 lg:justify-start lg:gap-3 lg:border-b-0 lg:border-r lg:border-[#FFF0BB]/15 lg:px-4 lg:py-1.5 cursor-pointer ${
                      activeTab === "checkin" ? "text-[#FFF0BB]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 lg:gap-3">
                      <Calendar className="h-4 w-4 shrink-0 text-[#FFF0BB]/80" />
                      <div>
                        <span className="block text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                          CHECK IN
                        </span>
                        <span className="tabular-figures hidden lg:block text-sm font-medium text-white">
                          {checkInLabel}
                        </span>
                      </div>
                    </div>
                    <span className="tabular-figures text-xs font-medium text-white lg:hidden">
                      {checkInLabel}
                    </span>
                  </button>

                  {/* GUESTS */}
                  <button
                    type="button"
                    onClick={() => toggleTab("guests")}
                    className={`flex w-full items-center justify-between py-3.5 text-left transition-colors lg:w-auto lg:flex-1 lg:justify-start lg:gap-3 lg:px-4 lg:py-1.5 cursor-pointer ${
                      activeTab === "guests" ? "text-[#FFF0BB]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 lg:gap-3">
                      <Users className="h-4 w-4 shrink-0 text-[#FFF0BB]/80" />
                      <div>
                        <span className="block text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                          GUESTS
                        </span>
                        <span className="tabular-figures hidden lg:block text-sm font-medium text-white">
                          {guestCount > 0
                            ? `${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}`
                            : "Add Guest"}
                        </span>
                      </div>
                    </div>
                    <span className="tabular-figures text-xs font-medium text-white lg:hidden">
                      {guestCount > 0
                        ? `${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}`
                        : "Add Guest"}
                    </span>
                  </button>

                  {/* SEARCH CTA */}
                  <div className="mt-2 lg:mt-0 lg:pl-2">
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-all duration-300 hover:bg-[#FFF0BB] lg:w-auto cursor-pointer"
                    >
                      <span>SEARCH</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Smooth Inline Expansion Panel (No Page Jump) */}
                <AnimatePresence initial={false}>
                  {activeTab && (
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.42, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 border-t border-[#FFF0BB]/15 pt-3.5">
                        {activeTab === "destination" && (
                          <div className="flex flex-wrap items-center gap-2">
                            {DESTINATION_OPTIONS.map((opt) => {
                              const active = selectedDestination === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => {
                                    onSelectDestination(opt.id);
                                    setActiveTab("checkin");
                                  }}
                                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs transition-all cursor-pointer ${
                                    active
                                      ? "bg-[#FFF0BB] text-[#05080F] font-semibold"
                                      : "bg-white/10 text-white hover:bg-white/20"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  <span
                                    className={`tabular-figures text-[10px] ${
                                      active ? "text-[#05080F]/70" : "text-white/55"
                                    }`}
                                  >
                                    {opt.sub}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {activeTab === "checkin" && (
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-wrap gap-2">
                              {DATE_PRESETS.map((preset) => {
                                const active = checkInLabel === preset;
                                return (
                                  <button
                                    key={preset}
                                    type="button"
                                    onClick={() => {
                                      onChangeCheckIn(preset);
                                      setActiveTab("guests");
                                    }}
                                    className={`tabular-figures inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                                      active
                                        ? "bg-[#FFF0BB] text-[#05080F] font-semibold"
                                        : "bg-white/10 text-white hover:bg-white/20"
                                    }`}
                                  >
                                    {active && <Check className="h-3 w-3" />}
                                    <span>{preset}</span>
                                  </button>
                                );
                              })}
                            </div>
                            <label className="flex items-center gap-2 text-xs text-white/75">
                              <span className="uppercase tracking-wider text-[10px]">
                                Custom:
                              </span>
                              <input
                                type="date"
                                onChange={(e) => {
                                  if (e.target.value) {
                                    onChangeCheckIn(e.target.value);
                                  }
                                }}
                                className="tabular-figures rounded-full border border-[#FFF0BB]/25 bg-[#05080F]/70 px-3 py-1 text-xs text-white focus:border-[#FFF0BB] focus:outline-none"
                              />
                            </label>
                          </div>
                        )}

                        {activeTab === "guests" && (
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs font-medium text-white">
                                Sanctuary Guests
                              </p>
                              <p className="text-[11px] text-white/60">
                                Curated cabins accommodate 1 to 8 guests
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                aria-label="Decrease guests"
                                onClick={() =>
                                  onChangeGuestCount(Math.max(1, guestCount - 1))
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF0BB]/25 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="tabular-figures min-w-[2.5rem] text-center text-sm font-semibold text-[#FFF0BB]">
                                {guestCount || 2}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase guests"
                                onClick={() =>
                                  onChangeGuestCount(
                                    Math.min(8, (guestCount || 1) + 1)
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF0BB]/25 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Desktop Bottom Split: Left Editorial Copy + Right-Aligned Stats (10K+, 98%, 500+) */}
            <div className="hidden lg:flex items-end justify-between gap-10 pt-24">
              {/* Bottom-left editorial copy */}
              <div className="max-w-[440px]">
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
                    className="editorial-heading text-[40px] leading-[1.06] font-normal text-white"
                  >
                    find cabins worth
                  </motion.h2>
                </div>
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, delay: 0.35, ease: LUXURY_EASE }}
                    className="editorial-heading text-[40px] leading-[1.06] font-normal text-white"
                  >
                    disappearing into.
                  </motion.h2>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
                  className="mt-3.5 max-w-[360px] text-[13px] leading-relaxed text-white/78"
                >
                  Discover handcrafted cabins, mountain retreats, and forest
                  hideaways designed to help you disconnect from the noise and
                  reconnect with what matters.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.55, ease: LUXURY_EASE }}
                  className="mt-6 flex items-center gap-5"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo("#cabins")}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-colors duration-300 hover:bg-[#FFF0BB] cursor-pointer"
                  >
                    <span>EXPLORE CABINS</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("#about")}
                    className="text-[11px] font-semibold tracking-[0.14em] text-white/85 uppercase transition-colors hover:text-[#FFF0BB] cursor-pointer"
                  >
                    LEARN MORE
                  </button>
                </motion.div>
              </div>

              {/* Bottom-right Staggered Translucent Stats (10K+, 98%, 500+) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: LUXURY_EASE }}
                className="flex flex-col items-end gap-3"
              >
                {/* Top Card: 10K+ */}
                <div className="glass-sanctuary-light w-[188px] rounded-2xl p-4">
                  <p className="tabular-figures text-2xl font-normal tracking-tight text-white">
                    10K+
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-white/75">
                    Guests Escaped
                    <br />
                    The Ordinary
                  </p>
                </div>

                {/* Bottom Row: 98% & 500+ */}
                <div className="flex items-stretch gap-3">
                  <div className="glass-sanctuary-light w-[188px] rounded-2xl p-4">
                    <p className="tabular-figures text-2xl font-normal tracking-tight text-white">
                      98%
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-white/75">
                      Pure Guest
                      <br />
                      Satisfaction Score
                    </p>
                  </div>
                  <div className="glass-sanctuary-light w-[188px] rounded-2xl p-4">
                    <p className="tabular-figures text-2xl font-normal tracking-tight text-white">
                      500+
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-white/75">
                      Handpicked Cabins
                      <br />
                      Ready To Sanctuary
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Editorial Philosophy & Trust Strip (matches Desktop Figma frame directly below Hero) */}
      <div
        id="about"
        className="hidden lg:block bg-white pt-16 pb-6"
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-12 items-start gap-8 px-10">
          <div className="col-span-4 space-y-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
              <span className="text-[#274A50]">&gt;</span>
              <span>OUR PHILOSOPHY</span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex -space-x-2">
                {["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"].map(
                  (src, idx) => (
                    <div
                      key={src}
                      className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-[#274A50]"
                    >
                      <Image
                        src={src}
                        alt={`IKAYA guest ${idx + 1}`}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                  )
                )}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-[#C4A459]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#C4A459] text-[#C4A459]"
                    />
                  ))}
                </div>
                <p className="tabular-figures mt-0.5 text-[11px] font-medium text-[#5C6470]">
                  Rated 4.9/5 by 10K+ guests
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-8">
            <p className="editorial-heading max-w-[740px] text-[28px] leading-[1.32] font-normal text-[#05080F] xl:text-[31px]">
              Escape the noise and reconnect with nature through thoughtfully
              curated{" "}
              <span className="text-[#8B939E]">
                cabins and unique stays, designed for comfort, tranquility, and
                unforgettable moments.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
