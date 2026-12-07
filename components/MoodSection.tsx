"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MOODS, LUXURY_EASE, type MoodItem } from "@/lib/sanctuary-data";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface MoodSectionProps {
  selectedMood: MoodItem["id"] | "all";
  onSelectMood: (mood: MoodItem["id"] | "all") => void;
}

export function MoodSection({ selectedMood, onSelectMood }: MoodSectionProps) {
  const { scrollTo } = useSmoothScroll();

  const handleMoodClick = (id: MoodItem["id"]) => {
    onSelectMood(selectedMood === id ? "all" : id);
    scrollTo("#cabins");
  };

  return (
    <section
      id="moods"
      className="order-2 md:order-3 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
          <span className="text-[#274A50]">&gt;</span>
          <span>FIND YOUR MOOD</span>
        </div>

        {/* Header: stacked on mobile, split left/right on desktop */}
        <div className="mb-7 flex flex-col gap-3 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="editorial-heading text-[32px] font-normal leading-[1.08] text-[#05080F] sm:text-[40px] lg:text-[44px]"
            >
              how do you want to feel?
            </motion.h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5C6470] sm:text-sm lg:text-right">
            Every escape is different. Choose the mood that matches your
            journey, and we&apos;ll help you find the perfect stay.
          </p>
        </div>

        {/* 2x2 Grid on Mobile (<768px), 4-column Grid on Desktop (lg:) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {MOODS.map((mood, index) => {
            const isSelected = selectedMood === mood.id;
            return (
              <motion.button
                key={mood.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: LUXURY_EASE,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleMoodClick(mood.id)}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#05080F] text-left cursor-pointer h-[220px] sm:h-[290px] lg:h-[330px] ${
                  isSelected
                    ? "ring-2 ring-[#274A50] ring-offset-2"
                    : ""
                }`}
              >
                <Image
                  src={mood.image}
                  alt={mood.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#05080F]/92 via-[#05080F]/35 to-transparent"
                />

                {isSelected && (
                  <span className="absolute top-3 right-3 rounded-full bg-[#FFF0BB] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#05080F] uppercase">
                    Selected
                  </span>
                )}

                <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-6">
                  <h3 className="text-base font-medium tracking-[-0.02em] text-white sm:text-xl">
                    {mood.title}
                  </h3>
                  <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-white/78 sm:mt-1.5 sm:text-xs">
                    {mood.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
