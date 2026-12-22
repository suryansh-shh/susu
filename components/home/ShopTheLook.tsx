"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SHOP_THE_LOOK_HOTSPOTS } from "@/data/homepage";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/store";

interface ShopTheLookProps {
  products: Product[];
}

export function ShopTheLook({ products }: ShopTheLookProps) {
  const { formatPrice, openQuickView } = useStore();
  const [activeId, setActiveId] = useState(SHOP_THE_LOOK_HOTSPOTS[0].id);

  const activeHotspot =
    SHOP_THE_LOOK_HOTSPOTS.find((h) => h.id === activeId) ??
    SHOP_THE_LOOK_HOTSPOTS[0];
  const activeProduct =
    products.find((p) => p.slug === activeHotspot.productSlug) ?? products[0];

  if (!activeProduct) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Heading + Active Hotspot Product Card (Exact match to frames 19–21!) */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="font-display text-[36px] md:text-[44px] text-[#333738] uppercase tracking-[0.03em] leading-none">
            Shop the Look
          </h2>

          <article className="group">
            <div className="relative aspect-square bg-[#e8e8e6] rounded-xl overflow-hidden">
              <Link href={`/products/${activeProduct.slug}`} className="block w-full h-full">
                <Image
                  src={activeProduct.images[0]}
                  alt={activeProduct.name}
                  fill
                  className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <button
                type="button"
                onClick={() => openQuickView(activeProduct)}
                className="w-full absolute bottom-0 left-0 right-0 bg-[#363c3f]/95 hover:bg-[#222628] text-white text-[11px] tracking-[0.08em] py-2.5 text-center transition-all duration-200 cursor-pointer"
              >
                Quick view
              </button>
            </div>

            <div className="pt-4 text-center space-y-1">
              <Link
                href={`/products/${activeProduct.slug}`}
                className="text-[13px] text-[#333738] hover:text-[#8b6d55] transition-colors block"
              >
                {activeProduct.name}
              </Link>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
                {activeProduct.vendor}
              </p>
              <p className="text-[12.5px] text-[#333738] pt-0.5">
                {formatPrice(activeProduct.priceInr)}
              </p>
            </div>
          </article>

          {/* Subtle Hotspot Selector Pills */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
            {SHOP_THE_LOOK_HOTSPOTS.map((hs, i) => (
              <button
                key={hs.id}
                type="button"
                onClick={() => setActiveId(hs.id)}
                className={cn(
                  "text-[10px] uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer",
                  activeId === hs.id
                    ? "bg-[#363c3f] text-white border-[#363c3f]"
                    : "border-[#e4e2dd] text-[#6b6864] hover:border-[#333738]"
                )}
              >
                0{i + 1} · {hs.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Interactive Editorial Portrait with Pulsing Dots */}
        <div className="lg:col-span-8 relative aspect-[4/4.2] sm:aspect-[16/13] bg-[#e8e8e6] rounded-2xl overflow-hidden">
          <Image
            src="/images/look-men-olive.jpg"
            alt="Shop the look — South Asian man wearing forest olive overshirt jacket over cream turtleneck"
            fill
            className="object-cover object-[center_18%]"
          />

          {SHOP_THE_LOOK_HOTSPOTS.map((hs) => {
            const isSelected = hs.id === activeId;
            return (
              <button
                key={hs.id}
                type="button"
                aria-label={`View ${hs.label}`}
                onClick={() => setActiveId(hs.id)}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-transform duration-200 cursor-pointer hotspot-dot",
                  isSelected
                    ? "w-7 h-7 bg-white border-2 border-[#363c3f] scale-110"
                    : "w-6 h-6 bg-white/95 border border-black/15 hover:scale-110"
                )}
                style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              >
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    isSelected ? "bg-[#363c3f]" : "bg-[#333738]/75"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
