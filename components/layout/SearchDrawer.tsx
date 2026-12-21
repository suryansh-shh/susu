"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/types/store";

export function SearchDrawer() {
  const { isSearchOpen, closeSearch, formatPrice, openQuickView } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, closeSearch]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query.trim())}`
        );
        if (res.ok) {
          const data = await res.json();
          setResults((data.products ?? []).slice(0, 8));
        }
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query, isSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={closeSearch}
      />
      <div className="relative bg-white w-full border-b border-[#e4e2dd] shadow-2xl animate-modal-in">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <div className="flex items-center gap-4 border-b border-[#333738]/25 pb-4">
            <Search className="w-5 h-5 text-[#6b6864] stroke-[1.5]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search knitwear, jackets, flannel, men, women..."
              className="flex-1 bg-transparent text-base md:text-lg text-[#333738] placeholder:text-[#908c85] outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-1.5 text-[#333738] hover:opacity-65 cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#908c85]">
                {loading
                  ? "Searching catalog..."
                  : query.trim()
                    ? `Results for "${query.trim()}"`
                    : "Popular Pieces"}
              </p>
              <Link
                href="/collections/all"
                onClick={closeSearch}
                className="text-[11px] uppercase tracking-[0.14em] text-[#333738] underline underline-offset-4"
              >
                View All
              </Link>
            </div>

            {results.length === 0 && !loading ? (
              <p className="py-10 text-center text-sm text-[#6b6864]">
                No pieces matched your search. Try &ldquo;toque&rdquo;, &ldquo;amber&rdquo;, or &ldquo;wool&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-h-[55vh] overflow-y-auto pr-1">
                {results.map((product) => (
                  <div key={product.id} className="group">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeSearch}
                      className="block relative aspect-square bg-[#e8e8e6] overflow-hidden"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="pt-2.5 flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={closeSearch}
                          className="text-[12.5px] text-[#333738] leading-snug block hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#908c85] mt-0.5">
                          {product.vendor}
                        </p>
                        <p className="text-[12px] text-[#333738] mt-1">
                          {formatPrice(product.priceInr)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          openQuickView(product);
                        }}
                        className="text-[10px] uppercase tracking-[0.12em] text-[#6b6864] hover:text-[#333738] shrink-0 cursor-pointer"
                      >
                        Quick
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
