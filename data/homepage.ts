import type { HeroSlide, LookbookHotspot } from "@/types/store";

export const ANNOUNCEMENTS = [
  "HASSLE-FREE RETURNS · 30-day postage paid returns",
  "COMPLIMENTARY EXPRESS SHIPPING · On all orders over Rs. 10,000",
  "SEASON 2026 CAPSULE · Crafted for Men & Women in natural fibres",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-cozy",
    eyebrow: "SEASON 2026",
    title: "COZY UP IN STYLE",
    subtitle: "Discover our latest collection of elevated Men's & Women's wear",
    video: "/videos/hero.mp4",
    primaryCta: { label: "SHOP WOMEN", href: "/collections/women" },
    secondaryCta: { label: "SHOP MEN", href: "/collections/men" },
  },
  {
    id: "slide-comfort",
    eyebrow: "WHERE QUALITY",
    title: "MEETS COMFORT",
    subtitle: "Kurti suits, co-ord sets, upper tops & luxury natural fabrics",
    video: "/videos/hero-2.mp4",
    primaryCta: { label: "EXPLORE WOMEN", href: "/collections/women" },
  },
  {
    id: "slide-men",
    eyebrow: "AUTUMN / WINTER",
    title: "TIMELESS FORM",
    subtitle: "Tailored trousers, structured jackets, hoodies & lowers",
    video: "/videos/hero-3.mp4",
    primaryCta: { label: "EXPLORE MEN", href: "/collections/men" },
    secondaryCta: { label: "VIEW ALL", href: "/collections/all" },
  },
];

export const CATEGORY_CARDS = [
  {
    title: "T-SHIRTS",
    href: "/collections/t-shirts",
    image: "/images/tee-slate.jpg",
    alt: "Studio flat-lay slate grey heavyweight pocket t-shirt",
  },
  {
    title: "JACKETS",
    href: "/collections/jackets",
    image: "/images/look-men-olive.jpg",
    alt: "Forest olive canvas chore jacket with suede collar worn by brown-skinned model",
  },
  {
    title: "HOODIES",
    href: "/collections/hoodies",
    image: "/images/hoodie-heather.jpg",
    alt: "Studio flat-lay heather grey quilted pullover hoodie",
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
    productSlug: "heritage-pocket-tee-black",
    x: 78,
    y: 66,
    label: "Bear Pocket Tee",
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
    image: "/images/menu-men-editorial.jpg",
    alt: "South Asian man wearing espresso wool jacket",
    href: "/collections/men",
    label: "Men's Jackets",
  },
  {
    id: "mosaic-2",
    image: "/images/ext-kurti.jpg",
    alt: "South Asian woman wearing mint ivory chikankari kurti suit",
    href: "/collections/women?category=kurti-suits",
    label: "Kurti Suits",
  },
  {
    id: "mosaic-3",
    image: "/images/flannel-crimson.jpg",
    alt: "Folded crimson and cream brushed flannel shirt",
    href: "/collections/flannel",
    label: "Wildwood Flannel",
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
    image: "/images/hero-amber-knit.jpg",
    alt: "South Asian woman wearing amber ribbed turtleneck upper top",
    href: "/collections/women?category=upper-tops",
    label: "Upper Tops",
  },
  {
    id: "mosaic-6",
    image: "/images/menu-women-editorial.jpg",
    alt: "South Asian woman wearing tailored camel wool coat",
    href: "/collections/women?category=outerwear",
    label: "Tailored Outerwear",
  },
];

export const STORES = [
  {
    city: "Mumbai — Kala Ghoda",
    address: "42 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001",
    hours: "Mon – Sun · 11:00 AM – 8:30 PM",
    phone: "+91 22 4012 8890",
    note: "Flagship gallery featuring bespoke alterations, knitwear care bar, and archival releases.",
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
