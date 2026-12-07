export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export interface DestinationItem {
  id: "forest" | "mountain" | "lake" | "snow";
  title: string;
  cabinsCount: string;
  description: string;
  image: string;
  desktopSpan: string;
}

export interface MoodItem {
  id: "detox" | "adventure" | "romantic" | "slow";
  title: string;
  description: string;
  image: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: "mountain" | "stars" | "flame" | "waves";
  desktopSpan: string;
}

export interface CabinStay {
  id: string;
  badge: string;
  name: string;
  location: string;
  regionTag: "forest" | "mountain" | "lake" | "snow";
  moodTag: "detox" | "adventure" | "romantic" | "slow";
  guests: number;
  bedrooms: number;
  highlight: string;
  rating: string;
  pricePerNight: number;
  image: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  stayLabel: string;
  avatar: string;
  rating: number;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "forest",
    title: "Forest",
    cabinsCount: "110+ cabins",
    description: "Secluded A-frames and timber sanctuaries veiled in ancient pine canopies.",
    image: "/images/dest-forest.jpg",
    desktopSpan: "lg:col-span-5",
  },
  {
    id: "mountain",
    title: "Mountain",
    cabinsCount: "90+ cabins",
    description: "High-altitude chalets carved into quiet ridges with vast horizon views.",
    image: "/images/dest-mountain.jpg",
    desktopSpan: "lg:col-span-7",
  },
  {
    id: "lake",
    title: "Lake",
    cabinsCount: "75+ cabins",
    description: "Stillwater cedar cabins overlooking mirror-calm alpine shorelines.",
    image: "/images/dest-lake.jpg",
    desktopSpan: "lg:col-span-7",
  },
  {
    id: "snow",
    title: "Snow",
    cabinsCount: "40+ cabins",
    description: "Fireside winter retreats nestled beneath frost-laden evergreens.",
    image: "/images/dest-snow.jpg",
    desktopSpan: "lg:col-span-5",
  },
];

export const MOODS: MoodItem[] = [
  {
    id: "detox",
    title: "Digital Detox",
    description: "Leave the noise behind and embrace pure tranquility.",
    image: "/images/mood-detox.jpg",
  },
  {
    id: "adventure",
    title: "Adventure",
    description: "Explore untamed landscapes and discover your next wild moment.",
    image: "/images/mood-adventure.jpg",
  },
  {
    id: "romantic",
    title: "Romantic",
    description: "Create unforgettable moments in the heart of nature.",
    image: "/images/mood-romantic.jpg",
  },
  {
    id: "slow",
    title: "Slow Living",
    description: "Savor peaceful mornings and the beauty of slowing down.",
    image: "/images/mood-slow.jpg",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: "mountain-view",
    title: "Mountain View",
    description: "Wake up to breathtaking alpine peaks and vast valleys right from your terrace.",
    image: "/images/amenity-mountain-view.jpg",
    icon: "mountain",
    desktopSpan: "lg:col-span-5",
  },
  {
    id: "stargazing",
    title: "Stargazing",
    description: "Clear dark-sky sanctuaries far from city glow for cosmic nights.",
    image: "/images/amenity-stargazing.jpg",
    icon: "stars",
    desktopSpan: "lg:col-span-3",
  },
  {
    id: "fireplace",
    title: "Fireplace",
    description: "Cozy stone hearths and crackling timber warmth after twilight.",
    image: "/images/amenity-fireplace.jpg",
    icon: "flame",
    desktopSpan: "lg:col-span-2",
  },
  {
    id: "hot-tub",
    title: "Hot Tub",
    description: "Steaming private cedar soaking tubs beneath crisp forest air.",
    image: "/images/amenity-hottub.jpg",
    icon: "waves",
    desktopSpan: "lg:col-span-2",
  },
];

export const FEATURED_STAYS: CabinStay[] = [
  {
    id: "whispering-pines",
    badge: "MOST POPULAR",
    name: "Whispering Pines Cabin",
    location: "Big Bear Valley, California",
    regionTag: "forest",
    moodTag: "detox",
    guests: 4,
    bedrooms: 2,
    highlight: "Cedar Hot Tub",
    rating: "4.98",
    pricePerNight: 340,
    image: "/images/stay-cedar-ridge.jpg",
    description:
      "An architectural A-frame wrapped in towering Ponderosa pines, featuring floor-to-ceiling twilight glass, a wood-burning hearth, and private firepit.",
  },
  {
    id: "cedar-ridge",
    badge: "ARCHITECTURAL",
    name: "Cedar Ridge Sanctuary",
    location: "Cascade Range, Oregon",
    regionTag: "mountain",
    moodTag: "slow",
    guests: 2,
    bedrooms: 1,
    highlight: "Panoramic Glass Deck",
    rating: "4.96",
    pricePerNight: 410,
    image: "/images/stay-whispering-pines.jpg",
    description:
      "Cantilevered above misty canyon evergreens with raw blackened cedar walls, heated stone floors, and unobstructed ridge-line sunrise views.",
  },
  {
    id: "stillwater-lodge",
    badge: "LAKESIDE",
    name: "Stillwater Mirror Lodge",
    location: "Banff Corridor, Alberta",
    regionTag: "lake",
    moodTag: "romantic",
    guests: 6,
    bedrooms: 3,
    highlight: "Private Boathouse",
    rating: "4.99",
    pricePerNight: 485,
    image: "/images/stay-stillwater-lodge.jpg",
    description:
      "Set directly beside an untouched glacial cove with a cedar sauna, private canoe dock, and hearth room built for unhurried evenings.",
  },
  {
    id: "frostline-chalet",
    badge: "WINTER ESCAPE",
    name: "Frostline Timber Chalet",
    location: "Zermatt Ridge, Valais",
    regionTag: "snow",
    moodTag: "adventure",
    guests: 4,
    bedrooms: 2,
    highlight: "Alpine Sauna",
    rating: "4.97",
    pricePerNight: 520,
    image: "/images/dest-snow.jpg",
    description:
      "Tucked deep inside snow-blanketed larches with radiant timber floors, copper soaking tub, and direct backcountry trail access.",
  },
];

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "We arrived at dusk to glowing amber windows and zero cell signal. Four days at Whispering Pines completely reset our sense of time.",
    name: "Maya T.",
    stayLabel: "Whispering Pines Cabin",
    avatar: "/images/avatar-1.jpg",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "The quietest sleep I have had in years. Watching mist drift across the alpine ridge with morning espresso felt like stepping inside a painting.",
    name: "Elena K.",
    stayLabel: "Cedar Ridge Sanctuary",
    avatar: "/images/avatar-2.jpg",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Every single detail — from the cedar-scented bathhouse to the hand-split firewood stacked by the porch — felt thoughtfully curated for stillness.",
    name: "Noah R.",
    stayLabel: "Stillwater Mirror Lodge",
    avatar: "/images/avatar-3.jpg",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "IKAYA made finding a genuine off-grid sanctuary effortless. No tourist crowds, only wind through the evergreens and clear starry skies.",
    name: "Claire L.",
    stayLabel: "Forest Sanctuary",
    avatar: "/images/avatar-4.jpg",
    rating: 5,
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "t5",
    quote:
      "Our snowy weekend felt deeply restorative. Soaking in the steaming cedar tub while snow fell softly through the pines was unforgettable.",
    name: "Julian M.",
    stayLabel: "Frostline Timber Chalet",
    avatar: "/images/avatar-5.jpg",
    rating: 5,
  },
  {
    id: "t6",
    quote:
      "Architecture that respects the landscape rather than competing with it. IKAYA curates places you genuinely never want to leave.",
    name: "Hannah V.",
    stayLabel: "Mountain Ridge Escape",
    avatar: "/images/avatar-6.jpg",
    rating: 5,
  },
  {
    id: "t7",
    quote:
      "Booked for an anniversary digital detox — left our phones in the wooden lockbox for 72 hours and spent every night by the hearth.",
    name: "Sophie H.",
    stayLabel: "Whispering Pines Cabin",
    avatar: "/images/avatar-1.jpg",
    rating: 5,
  },
  {
    id: "t8",
    quote:
      "Clean design, seamless booking, and cabins that somehow look even more serene in person than in the photographs.",
    name: "Daniel K.",
    stayLabel: "Stillwater Mirror Lodge",
    avatar: "/images/avatar-5.jpg",
    rating: 5,
  },
];
