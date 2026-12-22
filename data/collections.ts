import type { CollectionMeta } from "@/types/store";

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: "all",
    title: "All Collections",
    eyebrow: "SEASON 2026",
    description:
      "Explore every piece across our Men's & Women's wardrobes — oversized streetwear tees, casual shirts, tailored trousers, western dresses, kurti suits, and everyday essentials.",
    heroImage: "/images/men-oversized-streetwear.jpg",
  },
  {
    slug: "men",
    title: "Men's Collection",
    eyebrow: "SHOP MEN",
    description:
      "Oversized streetwear tees, casual shirts, utility bombers, tailored trousers, heavyweight hoodies, and relaxed lowers.",
    heroImage: "/images/men-oversized-streetwear.jpg",
    gender: "men",
  },
  {
    slug: "women",
    title: "Women's Collection",
    eyebrow: "SHOP WOMEN",
    description:
      "Modern western dresses, breezy linen shirts, crop tops, kurti suits, co-ord sets, selvedge jeans, silk nighties, and seamless intimates.",
    heroImage: "/images/women-western-dress.jpg",
    gender: "women",
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    eyebrow: "JUST LANDED",
    description:
      "Our latest seasonal drop across streetwear, casual shirts, western silhouettes, and everyday essentials.",
    heroImage: "/images/women-western-dress.jpg",
  },
  {
    slug: "best-sellers",
    title: "Best Sellers",
    eyebrow: "ICONIC STAPLES",
    description:
      "Most-loved silhouettes chosen season after season for unmatched weight, drape, and modern styling.",
    heroImage: "/images/look-men-olive.jpg",
  },
  {
    slug: "t-shirts",
    title: "T-Shirts",
    eyebrow: "ESSENTIAL JERSEY",
    description:
      "Oversized boxy streetwear tees and heavyweight Supima organic cotton tees for Men and Women.",
    heroImage: "/images/men-oversized-streetwear.jpg",
    filterKey: "t-shirts",
  },
  {
    slug: "trousers",
    title: "Trousers",
    eyebrow: "TAILORED FORM",
    description:
      "Structured twill trousers and relaxed tapered cuts built for all-day poise.",
    heroImage: "/images/ext-mens-trouser.jpg",
    filterKey: "trousers",
  },
  {
    slug: "jackets",
    title: "Jackets",
    eyebrow: "STREETWEAR OUTERWEAR",
    description:
      "Utility bomber jackets and structured canvas overshirts crafted for modern layering.",
    heroImage: "/images/men-bomber-jacket.jpg",
    filterKey: "jackets",
  },
  {
    slug: "hoodies",
    title: "Hoodies & Sweatshirts",
    eyebrow: "ELEVATED COMFORT",
    description:
      "420 GSM quilted hoodies and 480 GSM loopwheel terry crewnecks.",
    heroImage: "/images/hoodie-heather.jpg",
    filterKey: "hoodies",
  },
  {
    slug: "lowers",
    title: "Lowers & Lounge",
    eyebrow: "OFF-DUTY",
    description:
      "Structured cotton lowers and relaxed lounge bottoms engineered without bagging.",
    heroImage: "/images/ext-jacket-utility.jpg",
    filterKey: "lowers",
  },
  {
    slug: "flannel",
    title: "Flannel & Overshirts",
    eyebrow: "CASUAL SHIRTING",
    description:
      "Double-brushed cotton checks and casual overshirts for everyday styling.",
    heroImage: "/images/banner-wildwood.jpg",
    filterKey: "flannel",
  },
  {
    slug: "shirts",
    title: "Shirts",
    eyebrow: "TAILORED SHIRTING",
    description:
      "Crisp Giza cotton casual shirts and European flax linen button-downs.",
    heroImage: "/images/women-shirt-sage.jpg",
    filterKey: "shirts",
  },
  {
    slug: "kurti-suits",
    title: "Kurti Suits",
    eyebrow: "HERITAGE CRAFT",
    description:
      "Hand-embroidered chikankari cotton suits crafted for breathable elegance.",
    heroImage: "/images/ext-kurti.jpg",
    filterKey: "kurti-suits",
  },
  {
    slug: "coord-sets",
    title: "Co-ord Sets",
    eyebrow: "MATCHED SETS",
    description:
      "Effortless head-to-toe two-piece lounge and street sets.",
    heroImage: "/images/ext-coord.jpg",
    filterKey: "coord-sets",
  },
  {
    slug: "crop-tops",
    title: "Crop Tops",
    eyebrow: "SCULPTED KNITS",
    description:
      "Ribbed cotton crop tops crafted to pair cleanly with high-rise denim and trousers.",
    heroImage: "/images/editorial-knit-crop.jpg",
    filterKey: "crop-tops",
  },
  {
    slug: "upper-tops",
    title: "Western Dresses & Tops",
    eyebrow: "MODERN WESTERN",
    description:
      "Draped midi western dresses, breezy shirts, and elevated everyday upper layers.",
    heroImage: "/images/women-western-dress.jpg",
    filterKey: "upper-tops",
  },
  {
    slug: "jeans",
    title: "Jeans",
    eyebrow: "CRAFTED DENIM",
    description:
      "High-rise organic selvedge denim with contoured waist and elongating drape.",
    heroImage: "/images/ext-jeans-hanger.jpg",
    filterKey: "jeans",
  },
  {
    slug: "nighties",
    title: "Nighties & Sleepwear",
    eyebrow: "SILK SLEEPWEAR",
    description:
      "Bias-cut 19-momme mulberry charmeuse silk nighties for cool restful nights.",
    heroImage: "/images/women-nighty-satin.jpg",
    filterKey: "nighties",
  },
  {
    slug: "bras",
    title: "Bras",
    eyebrow: "INTIMATES",
    description:
      "Wire-free seamless modal comfort bras invisible under fitted tops.",
    heroImage: "/images/women-bra-taupe.jpg",
    filterKey: "bras",
  },
  {
    slug: "panties",
    title: "Panties",
    eyebrow: "INTIMATES",
    description:
      "Breathable organic cotton-modal briefs with zero-line edges.",
    heroImage: "/images/women-panties-set.jpg",
    filterKey: "panties",
  },
  {
    slug: "outerwear",
    title: "Outerwear",
    eyebrow: "STRUCTURED LAYERS",
    description:
      "Utility bomber jackets and canvas overshirts.",
    heroImage: "/images/men-bomber-jacket.jpg",
    filterKey: "outerwear",
  },
];

export const MEN_MENU_CATEGORIES = [
  { label: "All Men", href: "/collections/men" },
  { label: "T-Shirts & Oversized", href: "/collections/men?category=t-shirts" },
  { label: "Trousers", href: "/collections/men?category=trousers" },
  { label: "Jackets & Bombers", href: "/collections/men?category=jackets" },
  { label: "Hoodies & Sweatshirts", href: "/collections/men?category=hoodies" },
  { label: "Lowers", href: "/collections/men?category=lowers" },
  { label: "Casual Shirts", href: "/collections/men?category=shirts" },
];

export const WOMEN_MENU_CATEGORIES = [
  { label: "All Women", href: "/collections/women" },
  { label: "Western Dresses & Tops", href: "/collections/women?category=upper-tops" },
  { label: "Crop Tops", href: "/collections/women?category=crop-tops" },
  { label: "Kurti Suits", href: "/collections/women?category=kurti-suits" },
  { label: "T-Shirts", href: "/collections/women?category=t-shirts" },
  { label: "Shirts", href: "/collections/women?category=shirts" },
  { label: "Jeans", href: "/collections/women?category=jeans" },
  { label: "Co-ord Sets", href: "/collections/women?category=coord-sets" },
  { label: "Nighties", href: "/collections/women?category=nighties" },
  { label: "Bras & Panties", href: "/collections/women?category=bras" },
];

export const MEN_VISUAL_SUBCATEGORIES = [
  { title: "OVERSIZED TEES", href: "/collections/men?category=t-shirts", image: "/images/men-oversized-streetwear.jpg" },
  { title: "TROUSERS", href: "/collections/men?category=trousers", image: "/images/ext-mens-trouser.jpg" },
  { title: "JACKETS", href: "/collections/men?category=jackets", image: "/images/men-bomber-jacket.jpg" },
  { title: "HOODIES", href: "/collections/men?category=hoodies", image: "/images/hoodie-heather.jpg" },
  { title: "LOWERS", href: "/collections/men?category=lowers", image: "/images/ext-jacket-utility.jpg" },
];

export const WOMEN_VISUAL_SUBCATEGORIES = [
  { title: "WESTERN DRESSES", href: "/collections/women?category=upper-tops", image: "/images/women-western-dress.jpg" },
  { title: "CO-ORD SETS", href: "/collections/women?category=coord-sets", image: "/images/ext-coord.jpg" },
  { title: "KURTI SUITS", href: "/collections/women?category=kurti-suits", image: "/images/ext-kurti.jpg" },
  { title: "SHIRTS & JEANS", href: "/collections/women?category=shirts", image: "/images/women-shirt-sage.jpg" },
  { title: "NIGHTIES & INTIMATES", href: "/collections/women?category=nighties", image: "/images/women-nighty-satin.jpg" },
];
