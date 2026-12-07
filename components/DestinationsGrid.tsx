"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DESTINATIONS, LUXURY_EASE, type DestinationItem } from "@/lib/sanctuary-data";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface DestinationsGridProps {
  selectedDestination: DestinationItem["id"] | "all";
  onSelectDestination: (dest: DestinationItem["id"] | "all") => void;
}

export function DestinationsGrid({
  selectedDestination,
  onSelectDestination,
}: DestinationsGridProps) {
  const { scrollTo } = useSmoothScroll();

  const handleDiscover = (id: DestinationItem["id"]) => {
    onSelectDestination(id);
    scrollTo("#cabins");
  };

  return (
    <section
      id="destinations"
      className="order-3 md:order-2 bg-white py-14 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
          <span className="text-[#274A50]">&gt;</span>
          <span>EXPLORE PLACES</span>
        </div>

        {/* Header Row */}
        <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="editorial-heading text-[34px] font-normal leading-[1.06] text-[#05080F] sm:text-[42px] lg:text-[46px]"
              >
                choose your escape
              </motion.h2>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C6470]">
              Discover breathtaking destinations, from peaceful forests to
              snow-covered mountains, each offering a unique way to reconnect with
              nature.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => {
                onSelectDestination("all");
                scrollTo("#cabins");
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#05080F]/20 bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-all duration-300 hover:border-[#05080F] hover:bg-[#05080F] hover:text-white cursor-pointer"
            >
              <span>EXPLORE ALL DESTINATIONS</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Destinations Grid: 1-col stacked on mobile (<768px), 2x2 asymmetric bento on desktop (lg:) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {DESTINATIONS.map((dest, index) => {
            const isSelected = selectedDestination === dest.id;
            return (
              <motion.article
                key={dest.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: LUXURY_EASE,
                }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleDiscover(dest.id)}
                className={`group relative overflow-hidden rounded-3xl bg-[#05080F] cursor-pointer aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[305px] ${
                  dest.desktopSpan
                } ${
                  isSelected ? "ring-2 ring-[#274A50] ring-offset-2" : ""
                }`}
              >
                <Image
                  src={dest.image}
                  alt={`${dest.title} cabins sanctuary`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-active:scale-[1.06]"
                />

                {/* Gradient Vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#05080F]/85 via-[#05080F]/20 to-transparent transition-opacity duration-500 group-hover:from-[#05080F]/90"
                />

                {/* Card Footer Content */}
                <div className="relative z-10 flex h-full items-end justify-between p-5 sm:p-7">
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-white sm:text-[28px]">
                      {dest.title}
                    </h3>
                    <p className="tabular-figures mt-0.5 text-xs font-medium text-white/80 sm:text-sm">
                      {dest.cabinsCount}
                    </p>
                  </div>

                  <span className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#05080F] uppercase shadow-sm transition-colors duration-300 group-hover:bg-[#FFF0BB] sm:px-5 sm:py-2.5 sm:text-[11px]">
                    <span>DISCOVER</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
