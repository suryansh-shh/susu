import type { HeroSlide, LookbookHotspot } from "@/types/store";

export const ANNOUNCEMENTS = [
  "HASSLE-FREE RETURNS · 30-day postage paid returns",
  "COMPLIMENTARY EXPRESS SHIPPING · On all orders over Rs. 10,000",
  "SEASON 2026 CAPSULE · Modern streetwear & everyday essentials",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-cozy",
    eyebrow: "SEASON 2026",
    title: "EFFORTLESS STYLE",
    subtitle: "Elevated streetwear, oversized tees, and modern everyday essentials",
    video: "/videos/hero.mp4",
    primaryCta: { label: "SHOP WOMEN", href: "/collections/women" },
    secondaryCta: { label: "SHOP MEN", href: "/collections/men" },
  },
  {
    id: "slide-comfort",
    eyebrow: "NEW EDIT",
    title: "MODERN WESTERN",
    subtitle: "Draped dresses, linen shirts, co-ord sets & breathable essentials",
    video: "/videos/hero-2.mp4",
    primaryCta: { label: "EXPLORE WOMEN", href: "/collections/women" },
  },
  {
    id: "slide-men",
    eyebrow: "STREETWEAR & CASUAL",
    title: "TIMELESS FORM",
    subtitle: "Oversized fits, utility bombers, tailored trousers & hoodies",
    video: "/videos/hero-3.mp4",
    primaryCta: { label: "EXPLORE MEN", href: "/collections/men" },
    secondaryCta: { label: "VIEW ALL", href: "/collections/all" },
  },
];

export const CATEGORY_CARDS = [
  {
    title: "OVERSIZED TEES",
    href: "/collections/t-shirts",
    image: "/images/men-oversized-streetwear.jpg",
    alt: "South Asian male model wearing oversized stone beige streetwear tee",
  },
  {
    title: "UTILITY JACKETS",
    href: "/collections/jackets",
    image: "/images/men-bomber-jacket.jpg",
    alt: "Studio flat-lay olive charcoal utility bomber jacket",
  },
  {
    title: "WESTERN & SHIRTS",
    href: "/collections/shirts",
    image: "/images/women-shirt-sage.jpg",
    alt: "Studio flat-lay sage green relaxed linen button-down shirt",
  },
];

export const PRESS_LOGOS = [
  { name: "VANITY FAIR", className: "font-display text-lg md:text-xl tracking-[0.06em]" },
  { name: "REFINERY29", className: "font-sans text-[11px] md:text-xs font-semibold tracking-[0.22em]" },
  { name: "VOGUE", className: "font-display text-2xl md:text-3xl tracking-[0.08em]" },
  { name: "marie claire", className: "font-serif text-base md:text-lg font-semibold lowercase tracking-tight" },
  { name: "ELLE", className: "font-display text-2xl md:text-3xl tracking-[0.22em]" },
];

export const SHOP_THE_LOOK_HOTSPOTS: LookbookHotspot[] = [
  {
    id: "hs-jacket",
    productSlug: "field-chore-jacket-forest-olive",
    x: 68,
    y: 44,
    label: "Field Chore Jacket",
  },
  {
    id: "hs-tee",
    productSlug: "oversized-boxy-streetwear-tee-stone",
    x: 78,
    y: 66,
    label: "Oversized Street Tee",
  },
  {
    id: "hs-trouser",
    productSlug: "tailored-indigo-trousers",
    x: 50,
    y: 78,
    label: "Tailored Trousers",
  },
];

export const LOOKBOOK_MOSAIC = [
  {
    id: "mosaic-1",
    image: "/images/men-oversized-streetwear.jpg",
    alt: "South Asian man wearing oversized stone beige streetwear t-shirt",
    href: "/collections/men",
    label: "Men's Streetwear",
  },
  {
    id: "mosaic-2",
    image: "/images/women-western-dress.jpg",
    alt: "South Asian woman wearing terracotta draped midi western dress",
    href: "/collections/women?category=upper-tops",
    label: "Western Wear",
  },
  {
    id: "mosaic-3",
    image: "/images/ext-kurti.jpg",
    alt: "South Asian woman wearing mint ivory chikankari kurti suit",
    href: "/collections/women?category=kurti-suits",
    label: "Kurti Suits",
  },
  {
    id: "mosaic-4",
    image: "/images/ext-coord.jpg",
    alt: "Brown-skinned woman wearing sunlit marigold co-ord set",
    href: "/collections/women?category=coord-sets",
    label: "Co-ord Sets",
  },
  {
    id: "mosaic-5",
    image: "/images/men-bomber-jacket.jpg",
    alt: "Olive charcoal utility bomber jacket flat-lay",
    href: "/collections/jackets",
    label: "Utility Bombers",
  },
  {
    id: "mosaic-6",
    image: "/images/women-shirt-sage.jpg",
    alt: "Sage green linen button-down shirt flat-lay",
    href: "/collections/shirts",
    label: "Linen Shirts",
  },
];

export const STORES = [
  {
    city: "Mumbai — Kala Ghoda",
    address: "42 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001",
    hours: "Mon – Sun · 11:00 AM – 8:30 PM",
    phone: "+91 22 4012 8890",
    note: "Flagship gallery featuring bespoke alterations, fabric care bar, and archival releases.",
  },
  {
    city: "New Delhi — Mehrauli",
    address: "Kalka Das Marg, One Style Mile, Mehrauli, New Delhi 110030",
    hours: "Tue – Sun · 11:30 AM – 8:00 PM",
    phone: "+91 11 4608 2140",
    note: "Sunlit sandstone courtyard atelier showcasing full Men's & Women's seasonal capsules.",
  },
  {
    city: "Bengaluru — Indiranagar",
    address: "100 Feet Road, 12th Main, Indiranagar, Bengaluru 560038",
    hours: "Mon – Sun · 11:00 AM – 9:00 PM",
    phone: "+91 80 4125 7710",
    note: "Minimalist oak-and-plaster concept space with same-day express courier pickup.",
  },
];
