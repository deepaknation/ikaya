"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Star,
  Users,
  BedDouble,
  Sparkles,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  FEATURED_STAYS,
  LUXURY_EASE,
  type CabinStay,
  type DestinationItem,
  type MoodItem,
} from "@/lib/sanctuary-data";

interface FeaturedStaysProps {
  selectedDestination: DestinationItem["id"] | "all";
  selectedMood: MoodItem["id"] | "all";
  onClearFilters: () => void;
  checkInLabel: string;
  guestCount: number;
}

export function FeaturedStays({
  selectedDestination,
  selectedMood,
  onClearFilters,
  checkInLabel,
  guestCount,
}: FeaturedStaysProps) {
  const [manualStayId, setManualStayId] = useState<string>(FEATURED_STAYS[0].id);
  const [bookingStay, setBookingStay] = useState<CabinStay | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredStays = useMemo(() => {
    const matches = FEATURED_STAYS.filter((stay) => {
      const destOk =
        selectedDestination === "all" || stay.regionTag === selectedDestination;
      const moodOk = selectedMood === "all" || stay.moodTag === selectedMood;
      return destOk && moodOk;
    });
    return matches.length > 0 ? matches : FEATURED_STAYS;
  }, [selectedDestination, selectedMood]);

  const activeStay =
    filteredStays.find((s) => s.id === manualStayId) ?? filteredStays[0];

  const hasActiveFilter =
    selectedDestination !== "all" || selectedMood !== "all";

  const openBooking = (stay: CabinStay) => {
    setBookingConfirmed(false);
    setBookingStay(stay);
  };

  return (
    <section
      id="cabins"
      className="order-5 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
              <span className="text-[#274A50]">&gt;</span>
              <span>FEATURED STAYS</span>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="editorial-heading text-[32px] leading-[1.08] font-normal text-[#05080F] sm:text-[40px] lg:text-[44px]"
              >
                places worth
                <br />
                escaping to
              </motion.h2>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C6470]">
              Handpicked sanctuary cabins crafted for architectural warmth, deep
              quiet, and unobstructed closeness to wilderness.
            </p>

            {hasActiveFilter && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#274A50]/10 px-3 py-1 text-[11px] font-medium text-[#274A50]">
                  Filtered:{" "}
                  {[
                    selectedDestination !== "all" ? selectedDestination : null,
                    selectedMood !== "all" ? selectedMood : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="text-[11px] font-medium text-[#05080F]/60 underline hover:text-[#05080F] cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}

            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  const idx = FEATURED_STAYS.findIndex(
                    (s) => s.id === activeStay.id
                  );
                  const next = FEATURED_STAYS[(idx + 1) % FEATURED_STAYS.length];
                  setManualStayId(next.id);
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#05080F]/20 bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-all duration-300 hover:border-[#05080F] hover:bg-[#05080F] hover:text-white cursor-pointer"
              >
                <span>VIEW NEXT STAY</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Featured Sanctuary Showcase Card */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
              className="group relative overflow-hidden rounded-3xl bg-[#05080F] h-[380px] sm:h-[440px] lg:h-[470px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStay.id}
                  initial={{ opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeStay.image}
                    alt={activeStay.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Ambient Glow */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 55% 45%, rgba(255, 198, 102, 0.14) 0%, transparent 60%)",
                }}
              />

              {/* Readability Vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05080F]/92 via-[#05080F]/25 to-[#05080F]/40"
              />

              {/* Top Overlay Bar: Stay Switcher Pills */}
              <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#05080F]/60 backdrop-blur-md border border-[#FFF0BB]/20 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#FFF0BB] uppercase">
                    <Sparkles className="h-3 w-3 text-[#C4A459]" />
                    {activeStay.badge}
                  </span>

                  <div className="flex items-center gap-1.5 rounded-full bg-[#05080F]/55 backdrop-blur-md border border-[#FFF0BB]/18 p-1">
                    {FEATURED_STAYS.slice(0, 3).map((stay) => {
                      const active = stay.id === activeStay.id;
                      return (
                        <button
                          key={stay.id}
                          type="button"
                          onClick={() => setManualStayId(stay.id)}
                          className={`rounded-full px-3 py-1 text-[10px] font-medium tracking-wide transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-[#05080F]"
                              : "text-white/75 hover:text-[#FFF0BB]"
                          }`}
                        >
                          {stay.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Overlay Info + Price + Book Now Pill */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 text-xs text-white/85">
                      <MapPin className="h-3.5 w-3.5 text-[#C4A459]" />
                      <span>{activeStay.location}</span>
                      <span className="text-white/40">•</span>
                      <span className="tabular-figures inline-flex items-center gap-1 text-[#FFF0BB]">
                        <Star className="h-3.5 w-3.5 fill-[#C4A459] text-[#C4A459]" />
                        {activeStay.rating}
                      </span>
                    </div>

                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-white sm:text-[32px]">
                      {activeStay.name}
                    </h3>

                    <div className="tabular-figures mt-2.5 flex flex-wrap items-center gap-4 text-xs text-white/78">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#FFF0BB]/70" />
                        {activeStay.guests} Guests
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#FFF0BB]/70" />
                        {activeStay.bedrooms} Bedrooms
                      </span>
                      <span>{activeStay.highlight}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="text-left sm:text-right">
                      <p className="tabular-figures text-xl font-semibold text-white sm:text-2xl">
                        ${activeStay.pricePerNight}
                        <span className="text-xs font-normal text-white/70">
                          {" "}
                          / night
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBooking(activeStay)}
                      className="group/book inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-colors duration-300 hover:bg-[#FFF0BB] cursor-pointer"
                    >
                      <span>BOOK NOW</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/book:translate-x-0.5 group-hover/book:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sanctuary Booking Request Modal */}
      <AnimatePresence>
        {bookingStay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05080F]/75 backdrop-blur-md p-4"
            onClick={() => setBookingStay(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-3xl border border-[#FFF0BB]/20 bg-[#05080F] p-6 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#C4A459] uppercase">
                    IKAYA Sanctuary Reservation
                  </p>
                  <h3 className="mt-1 text-xl font-medium text-[#FFF0BB]">
                    {bookingStay.name}
                  </h3>
                  <p className="text-xs text-white/65">{bookingStay.location}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingStay(null)}
                  aria-label="Close modal"
                  className="rounded-full bg-white/10 p-2 text-white/75 hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!bookingConfirmed ? (
                <div className="mt-5 space-y-4">
                  <p className="text-xs leading-relaxed text-white/75">
                    {bookingStay.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#FFF0BB]/15 bg-white/5 p-3.5 text-xs">
                    <div>
                      <span className="block text-[10px] tracking-wider text-white/50 uppercase">
                        DATES
                      </span>
                      <span className="tabular-figures mt-0.5 block font-medium text-white">
                        {checkInLabel === "Add Dates"
                          ? "Dec 18 – Dec 22"
                          : checkInLabel}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] tracking-wider text-white/50 uppercase">
                        GUESTS
                      </span>
                      <span className="tabular-figures mt-0.5 block font-medium text-white">
                        {guestCount > 0 ? guestCount : 2} Guests
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm">
                    <span className="text-white/70">Estimated 4 nights</span>
                    <span className="tabular-figures font-semibold text-[#FFF0BB]">
                      ${bookingStay.pricePerNight * 4}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingConfirmed(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-semibold tracking-[0.12em] text-[#05080F] uppercase hover:bg-[#FFF0BB] cursor-pointer"
                  >
                    <span>RESERVE STILLNESS</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="mt-6 space-y-4 py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C4A459]" />
                  <h4 className="text-lg font-medium text-white">
                    Sanctuary Request Received
                  </h4>
                  <p className="text-xs leading-relaxed text-white/70">
                    Your private concierge hold for{" "}
                    <span className="text-[#FFF0BB]">{bookingStay.name}</span>{" "}
                    is prepared. Expect silence, warm light, and mountain air.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingStay(null)}
                    className="rounded-full border border-[#FFF0BB]/25 px-6 py-2 text-xs font-medium text-[#FFF0BB] hover:bg-white/10 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
