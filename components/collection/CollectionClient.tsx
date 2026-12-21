"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/home/ProductCard";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/store";

interface CollectionClientProps {
  products: Product[];
  initialCategory?: string;
}

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "t-shirts", label: "T-Shirts" },
  { key: "trousers", label: "Trousers" },
  { key: "jackets", label: "Jackets" },
  { key: "hoodies", label: "Hoodies" },
  { key: "lowers", label: "Lowers" },
  { key: "sweatshirts", label: "Sweatshirts" },
  { key: "shirts", label: "Shirts" },
  { key: "flannel", label: "Flannel" },
  { key: "crop-tops", label: "Crop Tops" },
  { key: "kurti-suits", label: "Kurti Suits" },
  { key: "upper-tops", label: "Upper Tops" },
  { key: "jeans", label: "Jeans" },
  { key: "coord-sets", label: "Co-ord Sets" },
  { key: "nighties", label: "Nighties" },
  { key: "bras", label: "Bras" },
  { key: "panties", label: "Panties" },
  { key: "outerwear", label: "Outerwear" },
];

export function CollectionClient({
  products,
  initialCategory = "all",
}: CollectionClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [size, setSize] = useState("all");
  const [sort, setSort] = useState("best-selling");

  const availableCategories = useMemo(() => {
    const present = new Set<string>();
    for (const p of products) {
      present.add(p.category);
      for (const c of p.collections) present.add(c);
    }
    return CATEGORIES.filter((c) => c.key === "all" || present.has(c.key));
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") {
      list = list.filter((p) => p.category === category || p.collections.includes(category));
    }
    if (size !== "all") {
      list = list.filter((p) => p.sizes.includes(size));
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
    }
    return list;
  }, [products, category, size, sort]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e4e2dd] pb-5 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-[#908c85] mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter
          </span>
          {availableCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={cn(
                "px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer",
                category === cat.key
                  ? "bg-[#363c3f] text-white border-[#363c3f]"
                  : "border-[#e4e2dd] text-[#6b6864] hover:border-[#333738]"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <select
            aria-label="Filter by size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="bg-transparent border border-[#e4e2dd] px-3 py-1.5 text-[11.5px] text-[#333738] outline-none cursor-pointer"
          >
            <option value="all">All Sizes</option>
            <option value="XS">XS</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="26">26</option>
            <option value="28">28</option>
            <option value="30">30</option>
            <option value="32">32</option>
          </select>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent border border-[#e4e2dd] px-3 py-1.5 text-[11.5px] text-[#333738] outline-none cursor-pointer"
          >
            <option value="best-selling">Featured / Best Selling</option>
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <span className="text-[11px] text-[#908c85] whitespace-nowrap">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="font-display text-3xl text-[#333738]">No pieces match those filters</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSize("all");
            }}
            className="px-6 py-2.5 rounded-full border border-[#363c3f] text-[10.5px] uppercase tracking-[0.18em] cursor-pointer hover:bg-[#363c3f] hover:text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} showSwatches />
          ))}
        </div>
      )}
    </div>
  );
}
