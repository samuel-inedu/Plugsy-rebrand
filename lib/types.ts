import type { PhotoKey } from "./photos";

// Shapes mirror what the live plugsy.ng marketplace shows, so the real API can slot in later.

export type Category =
  | "Courses"
  | "Ebooks"
  | "Templates"
  | "Design"
  | "Video"
  | "Comics"
  | "Social media"
  | "Business"
  | "Creator tools";

export const CATEGORIES: Category[] = [
  "Courses",
  "Ebooks",
  "Templates",
  "Design",
  "Video",
  "Comics",
  "Social media",
  "Business",
  "Creator tools",
];

export type CoverTone = "ink" | "blue" | "sky" | "paper";

export interface Creator {
  id: string;
  name: string;
  handle: string;
  initials: string;
  photo: PhotoKey;
  craft: string;
  city: string;
  verified: boolean;
  /** 0-100, from completed sales and buyer disputes */
  trust: number;
  completedSales: number;
  rating: number;
  followers: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string[];
  includes: string[];
  category: Category;
  creatorId: string;
  /** Naira, whole units */
  price: number;
  /** Naira, whole units; set when on sale */
  compareAt?: number;
  /** ISO date the sale ends */
  saleEndsAt?: string;
  format: string;
  cover: { tone: CoverTone; word: string; photo: PhotoKey };
  featured?: boolean;
}

export const MARKETPLACE_FEE_RATE = 0.03;
export const PRODUCT_REFERRAL_RATE = 0.05;
export const BUYER_PROTECTION_HOURS = 10;
