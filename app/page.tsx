"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DestinationsGrid } from "@/components/DestinationsGrid";
import { MoodSection } from "@/components/MoodSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { FeaturedStays } from "@/components/FeaturedStays";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import type { DestinationItem, MoodItem } from "@/lib/sanctuary-data";

export default function HomePage() {
  const [selectedDestination, setSelectedDestination] = useState<
    DestinationItem["id"] | "all"
  >("all");
  const [selectedMood, setSelectedMood] = useState<MoodItem["id"] | "all">(
    "all"
  );
  const [checkInLabel, setCheckInLabel] = useState<string>("Add Dates");
  const [guestCount, setGuestCount] = useState<number>(0);

  return (
    <div className="min-h-screen bg-white text-[#05080F]">
      <Navbar />
      <main className="flex flex-col">
        <HeroSection
          selectedDestination={selectedDestination}
          onSelectDestination={setSelectedDestination}
          checkInLabel={checkInLabel}
          onChangeCheckIn={setCheckInLabel}
          guestCount={guestCount}
          onChangeGuestCount={setGuestCount}
        />
        <DestinationsGrid
          selectedDestination={selectedDestination}
          onSelectDestination={setSelectedDestination}
        />
        <MoodSection
          selectedMood={selectedMood}
          onSelectMood={setSelectedMood}
        />
        <AmenitiesSection />
        <FeaturedStays
          selectedDestination={selectedDestination}
          selectedMood={selectedMood}
          onClearFilters={() => {
            setSelectedDestination("all");
            setSelectedMood("all");
          }}
          checkInLabel={checkInLabel}
          guestCount={guestCount}
        />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}
