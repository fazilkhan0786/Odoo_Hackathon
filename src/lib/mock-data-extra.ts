// Extra mock data for fully fleshed-out pages.
import { trips } from "./mock-data";

export interface Activity {
  id: string;
  title: string;
  city: string;
  category: "Sightseeing" | "Food" | "Adventure" | "Culture" | "Relax";
  duration: string;
  cost: number;
  rating: number;
  cover: string;
  time?: string;
}

export interface PackingItem {
  id: string;
  label: string;
  category: "Documents" | "Clothing" | "Electronics" | "Toiletries" | "Health" | "Misc";
  done: boolean;
  qty?: number;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  trip?: string;
  color: "blue" | "amber" | "green" | "violet" | "pink";
  pinned?: boolean;
  updatedAt: string;
  tags: string[];
}

export interface Expense {
  id: string;
  date: string;
  trip: string;
  category: "Stay" | "Transport" | "Activities" | "Food" | "Other";
  description: string;
  amount: number;
  paidBy: string;
}

export interface SharedTrip {
  id: string;
  name: string;
  cover: string;
  owner: { name: string; avatar: string };
  collaborators: { name: string; avatar: string }[];
  role: "Editor" | "Viewer";
  updatedAt: string;
  days: number;
  cities: number;
}

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${Math.round(w * 0.66)}&fit=crop&auto=format&q=70`;

const av = (seed: string) =>
  `https://i.pravatar.cc/100?u=${seed}`;

export const activities: Activity[] = [
  { id: "a1", title: "Sunset at Oia", city: "Santorini", category: "Sightseeing", duration: "2h", cost: 0, rating: 4.9, cover: u("photo-1570077188670-e3a8d69ac5ff"), time: "18:30" },
  { id: "a2", title: "Caldera Boat Cruise", city: "Santorini", category: "Adventure", duration: "5h", cost: 8500, rating: 4.8, cover: u("photo-1601581875309-fafbf2d3ed3a"), time: "14:00" },
  { id: "a3", title: "Colosseum Guided Tour", city: "Rome", category: "Culture", duration: "3h", cost: 4200, rating: 4.9, cover: u("photo-1552832230-c0197dd311b5"), time: "10:00" },
  { id: "a4", title: "Pasta Making Class", city: "Rome", category: "Food", duration: "2h", cost: 3800, rating: 4.7, cover: u("photo-1525874684015-58379d421a52"), time: "19:00" },
  { id: "a5", title: "Eiffel Tower Skip-the-Line", city: "Paris", category: "Sightseeing", duration: "2h", cost: 5400, rating: 4.8, cover: u("photo-1502602898657-3e91760cbb34"), time: "11:00" },
  { id: "a6", title: "Louvre Museum", city: "Paris", category: "Culture", duration: "4h", cost: 2200, rating: 4.7, cover: u("photo-1543349689-9a4d426bee8e"), time: "10:00" },
  { id: "a7", title: "Mount Pilatus Cogwheel", city: "Lucerne", category: "Adventure", duration: "5h", cost: 7600, rating: 4.9, cover: u("photo-1517483000871-1dbf64a6e1c6"), time: "09:00" },
  { id: "a8", title: "Old Town Walking Tour", city: "Prague", category: "Culture", duration: "2h", cost: 1500, rating: 4.6, cover: u("photo-1541849546-216549ae216d"), time: "10:30" },
];

export const packingList: PackingItem[] = [
  { id: "p1", label: "Passport", category: "Documents", done: true },
  { id: "p2", label: "Travel Insurance", category: "Documents", done: true },
  { id: "p3", label: "Visa Copies", category: "Documents", done: false },
  { id: "p4", label: "Hotel Bookings Print", category: "Documents", done: false },
  { id: "p5", label: "T-Shirts", category: "Clothing", done: true, qty: 6 },
  { id: "p6", label: "Jeans", category: "Clothing", done: true, qty: 2 },
  { id: "p7", label: "Light Jacket", category: "Clothing", done: false, qty: 1 },
  { id: "p8", label: "Walking Shoes", category: "Clothing", done: true, qty: 1 },
  { id: "p9", label: "Phone Charger", category: "Electronics", done: true },
  { id: "p10", label: "Universal Adapter", category: "Electronics", done: false },
  { id: "p11", label: "Power Bank", category: "Electronics", done: true },
  { id: "p12", label: "Camera + Lens", category: "Electronics", done: false },
  { id: "p13", label: "Toothbrush", category: "Toiletries", done: true },
  { id: "p14", label: "Sunscreen SPF 50", category: "Toiletries", done: false },
  { id: "p15", label: "Shampoo", category: "Toiletries", done: true },
  { id: "p16", label: "First Aid Kit", category: "Health", done: false },
  { id: "p17", label: "Painkillers", category: "Health", done: true },
  { id: "p18", label: "Sunglasses", category: "Misc", done: true },
  { id: "p19", label: "Reusable Water Bottle", category: "Misc", done: false },
];

export const notes: Note[] = [
  {
    id: "n1",
    title: "Packing for Europe trip",
    body: "Don't forget adapter and travel insurance. Pack light for Santorini, but bring a jacket for Lucerne evenings.",
    trip: "Europe Summer Escape",
    color: "blue",
    pinned: true,
    updatedAt: "2h ago",
    tags: ["packing", "europe"],
  },
  {
    id: "n2",
    title: "Restaurants to try in Rome",
    body: "Roscioli (carbonara), Da Enzo al 29, Pizzarium for slices. Book Roscioli at least a week ahead.",
    trip: "Europe Summer Escape",
    color: "amber",
    pinned: true,
    updatedAt: "Yesterday",
    tags: ["food", "rome"],
  },
  {
    id: "n3",
    title: "Bali villa shortlist",
    body: "1) Komaneka at Bisma — Ubud. 2) The Kayon Jungle Resort. 3) Hanging Gardens. Compare pool views.",
    trip: "Bali Bliss",
    color: "green",
    updatedAt: "3 days ago",
    tags: ["stay", "bali"],
  },
  {
    id: "n4",
    title: "Visa checklist",
    body: "Schengen: 6mo passport validity, travel insurance > €30k, accommodation proof, return tickets.",
    color: "violet",
    updatedAt: "5 days ago",
    tags: ["docs"],
  },
  {
    id: "n5",
    title: "Currency exchange tips",
    body: "Use Wise card in Europe — best rates. Carry 200€ cash for small vendors and tips.",
    color: "pink",
    updatedAt: "1 week ago",
    tags: ["money"],
  },
  {
    id: "n6",
    title: "Photography spots",
    body: "Santorini blue domes (golden hour), Trevi early morning, Eiffel from Trocadero, Charles Bridge sunrise.",
    trip: "Europe Summer Escape",
    color: "blue",
    updatedAt: "2 weeks ago",
    tags: ["photo"],
  },
];

export const expenses: Expense[] = [
  { id: "e1", date: "12 May 2025", trip: "Europe Summer Escape", category: "Transport", description: "Flight DEL → ATH", amount: 38500, paidBy: "Arjun" },
  { id: "e2", date: "12 May 2025", trip: "Europe Summer Escape", category: "Stay", description: "Santorini boutique villa (3 nights)", amount: 21000, paidBy: "Arjun" },
  { id: "e3", date: "13 May 2025", trip: "Europe Summer Escape", category: "Activities", description: "Caldera Boat Cruise", amount: 8500, paidBy: "Arjun" },
  { id: "e4", date: "14 May 2025", trip: "Europe Summer Escape", category: "Food", description: "Dinner at Ammoudi Bay", amount: 3200, paidBy: "Priya" },
  { id: "e5", date: "15 May 2025", trip: "Europe Summer Escape", category: "Transport", description: "Athens → Rome", amount: 9500, paidBy: "Arjun" },
  { id: "e6", date: "16 May 2025", trip: "Europe Summer Escape", category: "Activities", description: "Colosseum + Forum tour", amount: 4200, paidBy: "Arjun" },
  { id: "e7", date: "17 May 2025", trip: "Europe Summer Escape", category: "Food", description: "Pasta class + groceries", amount: 4800, paidBy: "Priya" },
  { id: "e8", date: "18 May 2025", trip: "Europe Summer Escape", category: "Stay", description: "Paris hotel (3 nights)", amount: 24000, paidBy: "Arjun" },
  { id: "e9", date: "19 May 2025", trip: "Europe Summer Escape", category: "Activities", description: "Eiffel + Louvre", amount: 7600, paidBy: "Arjun" },
  { id: "e10", date: "20 May 2025", trip: "Europe Summer Escape", category: "Other", description: "SIM card + misc", amount: 1500, paidBy: "Arjun" },
];

export const sharedTrips: SharedTrip[] = [
  {
    id: "europe-summer-escape",
    name: "Europe Summer Escape",
    cover: trips[0].cover,
    owner: { name: "You", avatar: av("you") },
    collaborators: [
      { name: "Priya R.", avatar: av("priya") },
      { name: "Karan M.", avatar: av("karan") },
    ],
    role: "Editor",
    updatedAt: "Updated 2h ago",
    days: 14,
    cities: 5,
  },
  {
    id: "bali-bliss",
    name: "Bali Bliss",
    cover: trips[1].cover,
    owner: { name: "Priya R.", avatar: av("priya") },
    collaborators: [{ name: "You", avatar: av("you") }],
    role: "Editor",
    updatedAt: "Updated yesterday",
    days: 8,
    cities: 2,
  },
  {
    id: "kerala-backwaters",
    name: "Kerala Backwaters",
    cover: u("photo-1602216056096-3b40cc0c9944"),
    owner: { name: "Karan M.", avatar: av("karan") },
    collaborators: [
      { name: "You", avatar: av("you") },
      { name: "Aisha K.", avatar: av("aisha") },
      { name: "Rohan S.", avatar: av("rohan") },
    ],
    role: "Viewer",
    updatedAt: "Updated 4 days ago",
    days: 6,
    cities: 3,
  },
];

export const userStats = {
  countries: 12,
  cities: 38,
  trips: 14,
  daysTraveled: 96,
  totalSpend: 642000,
};

export const userBadges = [
  { id: "b1", label: "Globetrotter", emoji: "🌍", desc: "Visited 10+ countries" },
  { id: "b2", label: "Foodie", emoji: "🍜", desc: "Logged 50+ food spots" },
  { id: "b3", label: "Trailblazer", emoji: "⛰️", desc: "5+ adventure activities" },
  { id: "b4", label: "Budget Master", emoji: "💸", desc: "Under budget on 5 trips" },
];

export const monthlySpend = [
  { m: "Jan", v: 28000 },
  { m: "Feb", v: 132000 },
  { m: "Mar", v: 110000 },
  { m: "Apr", v: 18000 },
  { m: "May", v: 95000 },
  { m: "Jun", v: 62000 },
];
