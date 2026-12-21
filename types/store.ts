export type CurrencyCode = "INR" | "USD" | "GBP" | "EUR";

export type Gender = "men" | "women" | "unisex";

export type CategorySlug =
  | "t-shirts"
  | "trousers"
  | "jackets"
  | "hoodies"
  | "lowers"
  | "sweatshirts"
  | "flannel"
  | "shirts"
  | "crop-tops"
  | "kurti-suits"
  | "upper-tops"
  | "jeans"
  | "nighties"
  | "coord-sets"
  | "bras"
  | "panties"
  | "outerwear";

export interface ProductColorSwatch {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  vendor: string;
  priceInr: number;
  compareAtInr?: number;
  gender: Gender;
  category: CategorySlug;
  collections: string[];
  tags: string[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  images: string[];
  colorSwatches?: ProductColorSwatch[];
  sizes: string[];
  shortDescription: string;
  description: string;
  specs: string[];
  care: string;
  shippingNote: string;
  fabricOrigin: string;
}

export interface CollectionMeta {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  gender?: Gender;
  filterKey?: CategorySlug;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  video: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export interface LookbookHotspot {
  id: string;
  productSlug: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
}

export interface CartItem {
  key: string; // `${productId}__${size}__${color}`
  productId: string;
  slug: string;
  name: string;
  vendor: string;
  priceInr: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  subtotalInr: number;
  itemCount: number;
  updatedAt: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: "Confirmed" | "Processing" | "Shipped" | "Delivered";
  currency: CurrencyCode;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: "UPI" | "Card" | "COD";
  items: CartItem[];
  subtotalInr: number;
  shippingInr: number;
  taxInr: number;
  totalInr: number;
}

export interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}
