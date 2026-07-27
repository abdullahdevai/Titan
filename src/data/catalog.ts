import menImg from "@/assets/w-men.jpg";
import womenImg from "@/assets/w-women.jpg";
import smartImg from "@/assets/w-smart.jpg";
import heroImg from "@/assets/hero-raga.jpg";

export const navItems = [
  "New arrivals",
  "Men",
  "Women",
  "Smart watches",
  "Premium",
  "Clocks",
  "Sale",
];

export const collectionTabs = ["Raga", "Edge", "Nebula", "Octane", "Zoop"];

export const categories = [
  { label: "Men", blurb: "Classic & sport" },
  { label: "Women", blurb: "Raga & Nebula" },
  { label: "Smart", blurb: "Fitness & connected" },
  { label: "Premium", blurb: "Limited editions" },
  { label: "Clocks", blurb: "For home & office" },
  { label: "Sale", blurb: "Up to 40% off" },
];

export type Product = {
  id: string;
  name: string;
  collection: string;
  price: number;
  mrp?: number;
  tag?: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "raga-mop-rose",
    name: "Raga Mother-of-Pearl",
    collection: "Raga",
    price: 8995,
    mrp: 10995,
    tag: "New",
    image: heroImg,
  },
  {
    id: "octane-chrono-black",
    name: "Octane Chronograph",
    collection: "Octane",
    price: 12495,
    image: menImg,
  },
  {
    id: "nebula-diamond",
    name: "Nebula Diamond Edition",
    collection: "Nebula",
    price: 24995,
    mrp: 29995,
    tag: "Bestseller",
    image: womenImg,
  },
  {
    id: "smart-pulse-2",
    name: "Smart Pulse 2",
    collection: "Smart watches",
    price: 4995,
    mrp: 6495,
    tag: "Sale",
    image: smartImg,
  },
];

export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
