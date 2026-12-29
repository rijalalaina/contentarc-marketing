// Single source of truth for the marketing site. Keep prices/limits in sync with the app
// (ContentArc/src/lib/plans.ts and the Stripe prices).

// Build-time overrides (e.g. local runs): NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_APP_URL.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://contentarc.app";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.contentarc.app";

export const SITE = {
  name: "ContentArc",
  url: SITE_URL,
  appUrl: APP_URL,
  signUpUrl: `${APP_URL}/login`,
  signInUrl: `${APP_URL}/login`,
  contactEmail: "support@contentarc.app",
} as const;

/** Legal operator of ContentArc (shown in the footer and on /privacy and /terms). */
export const LEGAL = {
  company: "Blissfulplan Publishing Ltd",
  jurisdiction: "England & Wales",
  companyNumber: "15418196",
  address: "Covent Garden, 71-75 Shelton Street, London, WC2H 9JQ, UK",
  companyEmail: "contact@blissfulplan.com",
  lastUpdated: "2026-12-30",
} as const;

export type Interval = "month" | "year";

export interface Plan {
  id: "free" | "creator" | "publisher" | "enterprise";
  prices: Record<Interval, number> | null; // USD, from Stripe
  campaigns: number;
  products: number | null; // null = unlimited
  rewrites: number;
  /** Brands that can auto-publish (one account per network each). null = unlimited. */
  publishingBrands: number | null;
  /** AI images per month. */
  images: number;
  /** Minutes of AI video (from scripts) per month. */
  videoMinutes: number;
  /** Teammates (editors or reviewers) the account can invite. */
  teamMembers: number;
  /** Post analytics: none, basic (totals, networks, top posts, link clicks) or advanced (by angle, format, timing). */
  analytics: "none" | "basic" | "advanced";
  /** Niche & competitor trend reports per month, and competitors watched. */
  trendReports: number;
  competitors: number;
  /** SaaS demo videos per month (web or mobile app). */
  demoVideos: number;
  /** Public API keys and webhooks, and AI assistants (MCP). */
  api: boolean;
  /** Sprint campaigns and hook variants (paid plans). */
  hookVariants: boolean;
  /** AI reaction clips and premium ElevenLabs voices (Publisher and up). */
  premiumVideo: boolean;
  prioritySupport?: boolean;
  popular?: boolean;
}

export const PIECES_PER_CAMPAIGN = 20;

export const PLANS: Plan[] = [
  {
    id: "free",
    prices: null,
    campaigns: 1,
    products: 1,
    rewrites: 10,
    publishingBrands: 0,
    images: 0,
    videoMinutes: 0,
    teamMembers: 0,
    analytics: "none",
    trendReports: 0,
    competitors: 0,
    demoVideos: 0,
    api: false,
    hookVariants: false,
    premiumVideo: false,
  },
  {
    id: "creator",
    prices: { month: 24, year: 240 },
    campaigns: 10,
    products: 3,
    rewrites: 150,
    publishingBrands: 1,
    images: 150,
    videoMinutes: 10,
    teamMembers: 0,
    analytics: "basic",
    trendReports: 4,
    competitors: 2,
    demoVideos: 0,
    api: false,
    hookVariants: true,
    premiumVideo: false,
  },
  {
    id: "publisher",
    prices: { month: 79, year: 790 },
    campaigns: 30,
    products: 10,
    rewrites: 500,
    publishingBrands: 3,
    images: 450,
    videoMinutes: 30,
    teamMembers: 3,
    analytics: "advanced",
    trendReports: 20,
    competitors: 10,
    demoVideos: 3,
    api: true,
    hookVariants: true,
    premiumVideo: true,
    popular: true,
  },
  {
    id: "enterprise",
    prices: { month: 249, year: 2490 },
    campaigns: 100,
    products: null,
    rewrites: 1500,
    publishingBrands: 10,
    images: 1500,
    videoMinutes: 100,
    teamMembers: 10,
    analytics: "advanced",
    trendReports: 100,
    competitors: 50,
    demoVideos: 20,
    api: true,
    hookVariants: true,
    premiumVideo: true,
    prioritySupport: true,
  },
];

export const PLATFORMS = [
  { id: "youtube", count: 1 },
  { id: "short_video", count: 5 },
  { id: "linkedin", count: 3 },
  { id: "x_thread", count: 4 },
  { id: "carousel", count: 2 },
  { id: "story", count: 3 },
  { id: "newsletter", count: 2 },
] as const;

/** Main navigation: paths are locale-prefixed at render time, labels come from messages (common.nav). */
export const NAV = [
  { path: "/#how-it-works", key: "howItWorks" },
  { path: "/#features", key: "features" },
  { path: "/#pricing", key: "pricing" },
  { path: "/#faq", key: "faq" },
  { path: "/help", key: "help" },
] as const;
