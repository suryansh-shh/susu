"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
  showSwatches?: boolean;
}

export function ProductCard({ product, showSwatches = true }: ProductCardProps) {
  const { openQuickView, formatPrice } = useStore();
  const [hovered, setHovered] = useState(false);
  const [activeSwatch, setActiveSwatch] = useState<string | null>(null);

  const displayImage =
    activeSwatch ??
    (hovered && product.images.length > 1 ? product.images[1] : product.images[0]);

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Studio Image Tile (Exact match to frames 07, 10, 23, 27!) */}
      <div className="relative aspect-square bg-[#e8e8e6] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={displayImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Bottom Dark "Quick view" Bar on Hover */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="w-full absolute bottom-0 left-0 right-0 bg-[#363c3f]/95 hover:bg-[#222628] text-white text-[11px] tracking-[0.08em] py-2.5 text-center transition-all duration-200 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 cursor-pointer"
        >
          Quick view
        </button>
      </div>

      {/* Centered Product Info (Exact DUNE typography hierarchy!) */}
      <div className="pt-3.5 text-center space-y-1">
        <Link
          href={`/products/${product.slug}`}
          className="text-[12.5px] text-[#333738] hover:text-[#8b6d55] transition-colors block leading-snug"
        >
          {product.name}
        </Link>

        <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
          {product.vendor}
        </p>

        <p className="text-[12px] text-[#333738] pt-0.5">
          {formatPrice(product.priceInr)}
        </p>

        {showSwatches && product.colorSwatches && product.colorSwatches.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            {product.colorSwatches.map((swatch) => {
              const selected = (activeSwatch ?? product.images[0]) === swatch.image;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  aria-label={`Select color ${swatch.name}`}
                  onClick={() => setActiveSwatch(swatch.image)}
                  className={cn(
                    "w-4 h-4 rounded-full p-[2px] border transition-colors cursor-pointer",
                    selected ? "border-[#333738]" : "border-transparent hover:border-[#b5afa6]"
                  )}
                >
                  <span
                    className="block w-full h-full rounded-full"
                    style={{ backgroundColor: swatch.hex }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
