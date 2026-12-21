import type { CollectionMeta } from "@/types/store";

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: "all",
    title: "All Collections",
    eyebrow: "SEASON 2026",
    description:
      "Explore every piece across our Men's & Women's wardrobes — tailored trousers, structured jackets, kurti suits, co-ord sets, and everyday essentials.",
    heroImage: "/images/hero-yarn.jpg",
  },
  {
    slug: "men",
    title: "Men's Collection",
    eyebrow: "SHOP MEN",
    description:
      "Structured jackets, tailored trousers, heavyweight hoodies, fleece lowers, organic cotton t-shirts, and brushed heritage shirts.",
    heroImage: "/images/menu-men-editorial.jpg",
    gender: "men",
  },
  {
    slug: "women",
    title: "Women's Collection",
    eyebrow: "SHOP WOMEN",
    description:
      "Handcrafted kurti suits, co-ord sets, sculpted crop & upper tops, crisp shirts, selvedge jeans, silk nighties, and seamless intimates.",
    heroImage: "/images/menu-women-editorial.jpg",
    gender: "women",
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    eyebrow: "JUST LANDED",
    description:
      "Our latest seasonal drop across Men's & Women's tailoring, ethnic kurti suits, co-ord sets, and effortless knitwear.",
    heroImage: "/images/hero-amber-knit.jpg",
  },
  {
    slug: "best-sellers",
    title: "Best Sellers",
    eyebrow: "ICONIC STAPLES",
    description:
      "Most-loved silhouettes chosen season after season for unmatched weight, drape, and craftsmanship.",
    heroImage: "/images/look-men-olive.jpg",
  },
  {
    slug: "t-shirts",
    title: "T-Shirts",
    eyebrow: "ESSENTIAL JERSEY",
    description:
      "Heavyweight Supima & ring-spun organic cotton tees for Men and Women.",
    heroImage: "/images/tee-slate.jpg",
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
    eyebrow: "OUTERWEAR",
    description:
      "Architectural chore coats, wool overshirts, and shearling-collared denim jackets.",
    heroImage: "/images/look-men-olive.jpg",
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
      "Structured fleece lowers and relaxed lounge bottoms engineered without bagging.",
    heroImage: "/images/ext-jacket-utility.jpg",
    filterKey: "lowers",
  },
  {
    slug: "flannel",
    title: "Flannel & Shirts",
    eyebrow: "WILDWOOD ESSENTIALS",
    description:
      "Double-brushed cotton flannels, crisp poplin shirts, and fluid silk button-downs.",
    heroImage: "/images/banner-wildwood.jpg",
    filterKey: "flannel",
  },
  {
    slug: "shirts",
    title: "Shirts",
    eyebrow: "TAILORED SHIRTING",
    description:
      "Crisp Giza cotton dress shirts and sheer silk atelier button-downs.",
    heroImage: "/images/ext-shirt.jpg",
    filterKey: "shirts",
  },
  {
    slug: "kurti-suits",
    title: "Kurti Suits",
    eyebrow: "HERITAGE CRAFT",
    description:
      "Hand-embroidered chikankari cotton suits and festive zari silk ensembles.",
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
      "Ribbed merino crop tops crafted to pair cleanly with high-rise denim and trousers.",
    heroImage: "/images/editorial-knit-crop.jpg",
    filterKey: "crop-tops",
  },
  {
    slug: "upper-tops",
    title: "Upper Tops",
    eyebrow: "WOMEN'S KNITWEAR",
    description:
      "Fisherman turtlenecks, sheer blouses, and elevated everyday upper layers.",
    heroImage: "/images/hero-amber-knit.jpg",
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
    heroImage: "/images/ext-nighty-silk.png",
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
    heroImage: "/images/ext-trouser.jpg",
    filterKey: "panties",
  },
  {
    slug: "outerwear",
    title: "Outerwear",
    eyebrow: "TAILORED WOOL",
    description:
      "Virgin wool double-breasted coats and canvas utility jackets.",
    heroImage: "/images/menu-women-editorial.jpg",
    filterKey: "outerwear",
  },
];

export const MEN_MENU_CATEGORIES = [
  { label: "All Men", href: "/collections/men" },
  { label: "T-Shirts", href: "/collections/men?category=t-shirts" },
  { label: "Trousers", href: "/collections/men?category=trousers" },
  { label: "Jackets", href: "/collections/men?category=jackets" },
  { label: "Hoodies & Sweatshirts", href: "/collections/men?category=hoodies" },
  { label: "Lowers", href: "/collections/men?category=lowers" },
  { label: "Shirts & Flannel", href: "/collections/men?category=shirts" },
];

export const WOMEN_MENU_CATEGORIES = [
  { label: "All Women", href: "/collections/women" },
  { label: "Crop Tops", href: "/collections/women?category=crop-tops" },
  { label: "Kurti Suits", href: "/collections/women?category=kurti-suits" },
  { label: "Upper Tops", href: "/collections/women?category=upper-tops" },
  { label: "T-Shirts & Shirts", href: "/collections/women?category=t-shirts" },
  { label: "Jeans", href: "/collections/women?category=jeans" },
  { label: "Co-ord Sets", href: "/collections/women?category=coord-sets" },
  { label: "Nighties", href: "/collections/women?category=nighties" },
  { label: "Bras & Panties", href: "/collections/women?category=bras" },
];

export const MEN_VISUAL_SUBCATEGORIES = [
  { title: "T-SHIRTS", href: "/collections/men?category=t-shirts", image: "/images/tee-black.jpg" },
  { title: "TROUSERS", href: "/collections/men?category=trousers", image: "/images/ext-mens-trouser.jpg" },
  { title: "JACKETS", href: "/collections/men?category=jackets", image: "/images/look-men-olive.jpg" },
  { title: "HOODIES", href: "/collections/men?category=hoodies", image: "/images/hoodie-heather.jpg" },
  { title: "LOWERS", href: "/collections/men?category=lowers", image: "/images/ext-jacket-utility.jpg" },
];

export const WOMEN_VISUAL_SUBCATEGORIES = [
  { title: "KURTI SUITS", href: "/collections/women?category=kurti-suits", image: "/images/ext-kurti.jpg" },
  { title: "CO-ORD SETS", href: "/collections/women?category=coord-sets", image: "/images/ext-coord.jpg" },
  { title: "CROP & UPPER TOPS", href: "/collections/women?category=crop-tops", image: "/images/editorial-knit-crop.jpg" },
  { title: "JEANS & SHIRTS", href: "/collections/women?category=jeans", image: "/images/ext-jeans-hanger.jpg" },
  { title: "NIGHTIES & INTIMATES", href: "/collections/women?category=nighties", image: "/images/women-bra-taupe.jpg" },
];
