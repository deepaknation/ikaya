import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IKAYA — The Stillness Sanctuary | Luxury Cabins & Nature Retreats",
  description:
    "Discover handcrafted cabins, mountain retreats, lakeside hideaways, and forest sanctuaries curated by IKAYA to help you disconnect from the noise and reconnect with stillness.",
  keywords: [
    "IKAYA",
    "The Stillness Sanctuary",
    "luxury cabins",
    "mountain retreats",
    "forest hideaways",
    "nature sanctuary",
    "slow living",
  ],
  openGraph: {
    title: "IKAYA — The Stillness Sanctuary",
    description:
      "Find cabins worth disappearing into. Handcrafted mountain, forest, lake, and snow retreats.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="bg-white text-[#05080F] antialiased selection:bg-[#274A50] selection:text-[#FFF0BB]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
