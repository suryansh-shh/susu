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
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-14">
      <Reveal>
        {bannerImage ? (
          <div className="relative h-[240px] sm:h-[300px] md:h-[340px] overflow-hidden bg-[#2b2622] mb-9 md:mb-11">
            <Image
              src={bannerImage}
              alt={title}
              fill
              className="object-cover"
              style={{ objectPosition: bannerPosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/36 to-black/22" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
              {eyebrow && (
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  {eyebrow}
                </p>
              )}
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                {title}
              </h2>
              {subtitle && (
                <p className="text-[12.5px] sm:text-[13.5px] max-w-md mt-2.5 opacity-90">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center mb-10 md:mb-12">
            {eyebrow && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#908c85] mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-[34px] sm:text-[42px] md:text-[46px] text-[#333738] uppercase tracking-[0.03em] leading-none">
              {title}
            </h2>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSwatches={showSwatches}
            />
          ))}
        </div>

        {products.length > 4 && (
          <div className="mt-10 flex justify-center">
            <PillButton
              type="button"
              variant="dark"
              size="md"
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
