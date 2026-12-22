import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import type { CollectionMeta, Product } from "@/types/store";

export interface ProductQuery {
  collection?: string;
  gender?: string;
  category?: string;
  search?: string;
  size?: string;
  sort?: string;
  newArrival?: boolean;
  bestSeller?: boolean;
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCollectionBySlug(slug: string): CollectionMeta | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getNewArrivalsHighlight(): Product[] {
  const slugs = [
    "oversized-boxy-streetwear-tee-stone",
    "terracotta-drape-midi-dress",
    "utility-bomber-jacket-olive-charcoal",
    "sunlit-fleece-coord-set-marigold",
  ];
  return slugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));
}

export function getBestSellerApparel(): Product[] {
  const orderedSlugs = [
    "camping-hoodie-heather-grey-quilt",
    "heavyweight-terry-crewneck-amber",
    "high-rise-selvedge-jeans-trio-wash",
    "camping-hoodie-cross-stitch-quilt-navy",
  ];
  return orderedSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.gender === product.gender || p.isBestSeller)
  ).slice(0, limit);
}

export function queryProducts(query: ProductQuery = {}): Product[] {
  let result = [...PRODUCTS];

  if (query.collection && query.collection !== "all") {
    const col = query.collection.toLowerCase();
    result = result.filter((p) => {
      if (col === "new-arrivals") return p.isNewArrival;
      if (col === "best-sellers") return p.isBestSeller;
      if (col === "men") return p.gender === "men" || p.gender === "unisex";
      if (col === "women") return p.gender === "women" || p.gender === "unisex";
      return p.collections.includes(col) || p.category === col;
    });
  }

  if (query.gender && query.gender !== "all") {
    const g = query.gender.toLowerCase();
    result = result.filter((p) => p.gender === g || p.gender === "unisex");
  }

  if (query.category && query.category !== "all") {
    const cat = query.category.toLowerCase();
    result = result.filter((p) => p.category === cat || p.collections.includes(cat));
  }

  if (query.newArrival) {
    result = result.filter((p) => p.isNewArrival);
  }

  if (query.bestSeller) {
    result = result.filter((p) => p.isBestSeller);
  }

  if (query.size && query.size !== "all") {
    const size = query.size.toUpperCase();
    result = result.filter((p) => p.sizes.includes(size));
  }

  if (query.search && query.search.trim().length > 0) {
    const q = query.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  switch (query.sort) {
    case "price-asc":
      result.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case "price-desc":
      result.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
      break;
    case "best-selling":
    default:
      result.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
      break;
  }

  return result;
}
