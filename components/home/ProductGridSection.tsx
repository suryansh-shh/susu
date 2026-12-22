"use client";

import { useState } from "react";
import Image from "next/image";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/store";
import { ProductCard } from "./ProductCard";

interface ProductGridSectionProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  bannerImage?: string;
  bannerPosition?: string;
  products: Product[];
  showSwatches?: boolean;
}

export function ProductGridSection({
  title,
  eyebrow,
  subtitle,
  bannerImage,
  bannerPosition = "center 24%",
  products,
  showSwatches = false,
}: ProductGridSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleProducts = expanded ? products : products.slice(0, 4);

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 md:py-14">
      <Reveal>
        {bannerImage ? (
          <div className="relative h-[220px] sm:h-[290px] md:h-[340px] rounded-2xl overflow-hidden bg-[#2b2622] mb-7 sm:mb-9 md:mb-11">
            <Image
              src={bannerImage}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 1440px"
              className="object-cover"
              style={{ objectPosition: bannerPosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/36 to-black/22" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-5">
              {eyebrow && (
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  {eyebrow}
                </p>
              )}
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                {title}
              </h2>
              {subtitle && (
                <p className="text-[12px] sm:text-[13.5px] max-w-md mt-2 opacity-90">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            {eyebrow && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#908c85] mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-[32px] sm:text-[42px] md:text-[46px] text-[#333738] uppercase tracking-[0.03em] leading-none">
              {title}
            </h2>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-7">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSwatches={showSwatches}
            />
          ))}
        </div>

        {products.length > 4 && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <PillButton
              type="button"
              variant="dark"
              size="md"
              className="min-h-[44px]"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Show Less" : "Show More"}
            </PillButton>
          </div>
        )}
      </Reveal>
    </section>
  );
}
