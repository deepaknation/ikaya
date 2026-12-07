"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mountain, Sparkles, Flame, Waves } from "lucide-react";
import { AMENITIES, LUXURY_EASE, type AmenityItem } from "@/lib/sanctuary-data";

function AmenityIcon({ icon }: { icon: AmenityItem["icon"] }) {
  const cls = "h-4 w-4 text-[#FFF0BB]";
  switch (icon) {
    case "mountain":
      return <Mountain className={cls} />;
    case "stars":
      return <Sparkles className={cls} />;
    case "flame":
      return <Flame className={cls} />;
    case "waves":
      return <Waves className={cls} />;
  }
}

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="order-4 bg-[#F4F5F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#05080F]/70 uppercase">
            <span className="text-[#274A50]">&gt;</span>
            <span>CURATED SANCTUARIES</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="editorial-heading text-[32px] font-normal leading-[1.08] text-[#05080F] sm:text-[42px] lg:text-[46px]"
            >
              every stay comes with
              <br className="hidden sm:inline" /> more than a room.
            </motion.h2>
          </div>

          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#5C6470] sm:text-sm">
            From panoramic alpine decks to crackling firesides and dark-sky
            stargazing, every detail elevates your time in stillness.
          </p>
        </div>

        {/* 4 Asymmetric Amenity Cards on Desktop, Clean Responsive Grid on Mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {AMENITIES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.85,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
              className={`group relative overflow-hidden rounded-3xl bg-[#05080F] h-[250px] sm:h-[280px] lg:h-[310px] ${item.desktopSpan}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 50vw, 35vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05080F]/90 via-[#05080F]/30 to-[#05080F]/20"
              />

              {/* Top-left Circular Icon Badge */}
              <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF0BB]/25 bg-[#05080F]/45 backdrop-blur-md">
                  <AmenityIcon icon={item.icon} />
                </div>

                <div>
                  <h3 className="text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/78">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
