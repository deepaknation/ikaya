"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";
import {
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  LUXURY_EASE,
  type TestimonialItem,
} from "@/lib/sanctuary-data";
import { useSmoothScroll } from "./SmoothScrollProvider";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex w-[290px] sm:w-[340px] lg:w-[360px] shrink-0 flex-col justify-between rounded-2xl bg-[#F4F5F6] p-6 transition-colors duration-300 hover:bg-[#ECEEF0]">
      <div>
        <div className="mb-4 flex items-center gap-0.5">
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-3.5 w-3.5 fill-[#C4A459] text-[#C4A459]"
            />
          ))}
        </div>
        <p className="text-xs leading-relaxed text-[#2C333D] sm:text-[13px]">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <div className="relative h-9 w-9 overflow-hidden rounded-full bg-[#274A50]">
          <Image
            src={item.avatar}
            alt={item.name}
            fill
            sizes="36px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#05080F]">{item.name}</p>
          <p className="text-[11px] text-[#6A7380]">{item.stayLabel}</p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="reviews"
      className="order-6 bg-white py-14 sm:py-18 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
          <span className="text-[#274A50]">&gt;</span>
          <span>GUEST EXPERIENCES</span>
        </div>

        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="editorial-heading text-[32px] leading-[1.08] font-normal text-[#05080F] sm:text-[42px] lg:text-[46px]"
            >
              loved from nature lovers
            </motion.h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-xs text-xs leading-relaxed text-[#5C6470] lg:text-right">
              Real words from guests who disconnected from noise and found deep
              rest with IKAYA.
            </p>
            <button
              type="button"
              onClick={() => scrollTo("#cabins")}
              className="group inline-flex items-center gap-2 rounded-full border border-[#05080F]/20 bg-white px-5 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#05080F] uppercase transition-all duration-300 hover:border-[#05080F] hover:bg-[#05080F] hover:text-white cursor-pointer"
            >
              <span>EXPLORE STAYS</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Staggered Two-Row Horizontal Editorial Cards (Matching Desktop Figma Layout) */}
      <div className="space-y-4 sm:space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="no-scrollbar flex gap-4 overflow-x-auto px-5 sm:px-8 lg:px-10 xl:justify-center"
        >
          {TESTIMONIALS_ROW_1.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
          className="no-scrollbar flex gap-4 overflow-x-auto px-5 sm:px-8 lg:pl-24 lg:pr-10 xl:justify-center"
        >
          {TESTIMONIALS_ROW_2.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
