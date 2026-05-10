export type TripStatus = "Upcoming" | "Planning" | "Draft" | "Completed";

export interface Trip {
  id: string;
  name: string;
  cover: string;
  startDate: string;
  endDate: string;
  cities: number;
  days: number;
  budget: number;
  spent?: number;
  status: TripStatus;
}

export interface Stop {
  id: string;
  order: number;
  city: string;
  country: string;
  flag: string;
  cover: string;
  startDate: string;
  endDate: string;
  nights: number;
  description: string;
  activitiesCount: number;
  estCost: number;
  activityImages: string[];
}

export interface Destination {
  id: string;
  name: string;
  cover: string;
  rating: number;
  popularity: "High" | "Medium" | "Low";
}

export const currentUser = {
  name: "Arjun Sharma",
  shortName: "Arjun",
  email: "arjun@example.com",
  avatar:
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=faces",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${Math.round(w * 0.66)}&fit=crop&auto=format&q=70`;

export const trips: Trip[] = [
  {
    id: "europe-summer-escape",
    name: "Europe Summer Escape",
    cover: img("photo-1467269204594-9661b134dd2b"),
    startDate: "12 May 2025",
    endDate: "25 May 2025",
    cities: 5,
    days: 14,
    budget: 125000,
    status: "Upcoming",
  },
  {
    id: "bali-bliss",
    name: "Bali Bliss",
    cover: img("photo-1537996194471-e657df975ab4"),
    startDate: "5 Jun 2025",
    endDate: "12 Jun 2025",
    cities: 2,
    days: 8,
    budget: 85000,
    status: "Upcoming",
  },
  {
    id: "dubai-getaway",
    name: "Dubai Getaway",
    cover: img("photo-1512453979798-5ea266f8880c"),
    startDate: "20 Jul 2025",
    endDate: "27 Jul 2025",
    cities: 1,
    days: 7,
    budget: 60000,
    status: "Planning",
  },
  {
    id: "himachal-trip",
    name: "Himachal Trip",
    cover: img("photo-1626621341517-bbf3d9990a23"),
    startDate: "10 Aug 2025",
    endDate: "16 Aug 2025",
    cities: 3,
    days: 6,
    budget: 40000,
    status: "Draft",
  },
  {
    id: "switzerland-explorer",
    name: "Switzerland Explorer",
    cover: img("photo-1530122037265-a5f1f91d3b99"),
    startDate: "15 Sep 2025",
    endDate: "24 Sep 2025",
    cities: 4,
    days: 10,
    budget: 170000,
    status: "Upcoming",
  },
  {
    id: "japan-adventure",
    name: "Japan Adventure",
    cover: img("photo-1492571350019-22de08371fd3"),
    startDate: "2 Mar 2025",
    endDate: "12 Mar 2025",
    cities: 3,
    days: 10,
    budget: 110000,
    spent: 110000,
    status: "Completed",
  },
  {
    id: "italy-road-trip",
    name: "Italy Road Trip",
    cover: img("photo-1499678329028-101435549a4e"),
    startDate: "10 Feb 2025",
    endDate: "20 Feb 2025",
    cities: 4,
    days: 11,
    budget: 132000,
    spent: 132000,
    status: "Completed",
  },
];

const a = (id: string) =>
  `https://images.unsplash.com/${id}?w=120&h=120&fit=crop&auto=format&q=70`;

export const stops: Stop[] = [
  {
    id: "santorini",
    order: 1,
    city: "Santorini",
    country: "Greece",
    flag: "🇬🇷",
    cover: img("photo-1570077188670-e3a8d69ac5ff", 600),
    startDate: "12 May 2025",
    endDate: "15 May 2025",
    nights: 3,
    description: "Enjoy the beautiful sunsets, white-washed architecture and stunning sea views.",
    activitiesCount: 5,
    estCost: 28500,
    activityImages: [
      a("photo-1570077188670-e3a8d69ac5ff"),
      a("photo-1613395877344-13d4a8e0d49e"),
      a("photo-1601581875309-fafbf2d3ed3a"),
      a("photo-1503152394-c571994fd383"),
    ],
  },
  {
    id: "rome",
    order: 2,
    city: "Rome",
    country: "Italy",
    flag: "🇮🇹",
    cover: img("photo-1552832230-c0197dd311b5", 600),
    startDate: "15 May 2025",
    endDate: "18 May 2025",
    nights: 3,
    description: "Explore ancient history, iconic landmarks and delicious Italian cuisine.",
    activitiesCount: 6,
    estCost: 34000,
    activityImages: [
      a("photo-1552832230-c0197dd311b5"),
      a("photo-1531572753322-ad063cecc140"),
      a("photo-1555992336-fb0d29498b13"),
      a("photo-1525874684015-58379d421a52"),
    ],
  },
  {
    id: "paris",
    order: 3,
    city: "Paris",
    country: "France",
    flag: "🇫🇷",
    cover: img("photo-1502602898657-3e91760cbb34", 600),
    startDate: "18 May 2025",
    endDate: "21 May 2025",
    nights: 3,
    description: "Experience the city of love, art and world-famous attractions.",
    activitiesCount: 6,
    estCost: 29000,
    activityImages: [
      a("photo-1502602898657-3e91760cbb34"),
      a("photo-1543349689-9a4d426bee8e"),
      a("photo-1431274172761-fca41d930114"),
      a("photo-1551634979-2b11f8c946fe"),
    ],
  },
  {
    id: "lucerne",
    order: 4,
    city: "Lucerne",
    country: "Switzerland",
    flag: "🇨🇭",
    cover: img("photo-1530122037265-a5f1f91d3b99", 600),
    startDate: "21 May 2025",
    endDate: "23 May 2025",
    nights: 2,
    description: "Relax by the lakes, enjoy the mountains and scenic beauty.",
    activitiesCount: 6,
    estCost: 18000,
    activityImages: [
      a("photo-1530122037265-a5f1f91d3b99"),
      a("photo-1527668752968-14dc70a27c95"),
      a("photo-1517483000871-1dbf64a6e1c6"),
      a("photo-1548013146-72479768bada"),
    ],
  },
  {
    id: "prague",
    order: 5,
    city: "Prague",
    country: "Czech Republic",
    flag: "🇨🇿",
    cover: img("photo-1541849546-216549ae216d", 600),
    startDate: "23 May 2025",
    endDate: "25 May 2025",
    nights: 2,
    description: "Discover charming streets, castles and rich culture.",
    activitiesCount: 4,
    estCost: 15500,
    activityImages: [
      a("photo-1541849546-216549ae216d"),
      a("photo-1592906209472-a36b1f3782ef"),
      a("photo-1519677100203-a0e668c92439"),
      a("photo-1538332576228-eb5b4c4de6f5"),
    ],
  },
];

export const destinations: Destination[] = [
  {
    id: "switzerland",
    name: "Switzerland",
    cover: img("photo-1527668752968-14dc70a27c95"),
    rating: 4.8,
    popularity: "High",
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    cover: img("photo-1537996194471-e657df975ab4"),
    rating: 4.6,
    popularity: "Medium",
  },
  {
    id: "paris",
    name: "Paris, France",
    cover: img("photo-1502602898657-3e91760cbb34"),
    rating: 4.9,
    popularity: "High",
  },
  {
    id: "tokyo",
    name: "Tokyo, Japan",
    cover: img("photo-1492571350019-22de08371fd3"),
    rating: 4.7,
    popularity: "High",
  },
  {
    id: "newyork",
    name: "New York, USA",
    cover: img("photo-1496442226666-8d4d0e62e6e9"),
    rating: 4.5,
    popularity: "High",
  },
];

export const budgetBreakdown = [
  { label: "Stay", value: 45000, color: "var(--color-success)" },
  { label: "Transport", value: 28000, color: "var(--color-primary)" },
  { label: "Activities", value: 32000, color: "oklch(0.65 0.2 300)" },
  { label: "Food", value: 15000, color: "var(--color-accent)" },
  { label: "Other", value: 5000, color: "oklch(0.55 0.03 257)" },
];

export const recentNotes = [
  {
    id: "n1",
    title: "Packing for Europe trip",
    body: "Don't forget adapter and travel insurance.",
    when: "2h ago",
  },
];
