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
      className="group flex flex-col min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Rounded Studio Image Tile */}
      <div className="relative aspect-[4/4.4] sm:aspect-square bg-[#e8e8e6] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={displayImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Bottom Dark "Quick view" Bar — Always accessible on mobile tap, hover-reveal on desktop */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="w-full absolute bottom-0 left-0 right-0 bg-[#363c3f]/92 hover:bg-[#222628] text-white text-[10.5px] sm:text-[11px] tracking-[0.1em] uppercase py-2.5 sm:py-2.5 text-center transition-all duration-200 opacity-95 sm:translate-y-full sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          Quick view
        </button>
      </div>

      {/* Centered Product Info */}
      <div className="pt-3 sm:pt-3.5 text-center space-y-1 px-1">
        <Link
          href={`/products/${product.slug}`}
          className="text-[12px] sm:text-[12.5px] text-[#333738] hover:text-[#8b6d55] transition-colors block leading-snug line-clamp-2"
        >
          {product.name}
        </Link>

        <p className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#908c85]">
          {product.vendor}
        </p>

        <p className="text-[12px] text-[#333738] font-medium pt-0.5">
          {formatPrice(product.priceInr)}
        </p>

        {showSwatches && product.colorSwatches && product.colorSwatches.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-1.5">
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
