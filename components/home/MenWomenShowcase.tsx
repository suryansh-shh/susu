"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductCard } from "@/components/home/ProductCard";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/store";

interface MenWomenShowcaseProps {
  mensProducts: Product[];
  womensProducts: Product[];
}

export function MenWomenShowcase({
  mensProducts,
  womensProducts,
}: MenWomenShowcaseProps) {
  const [showAllMen, setShowAllMen] = useState(false);
  const [showAllWomen, setShowAllWomen] = useState(false);

  const visibleMen = showAllMen ? mensProducts : mensProducts.slice(0, 4);
  const visibleWomen = showAllWomen ? womensProducts : womensProducts.slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-16 md:space-y-20 py-8 sm:py-12 md:py-14">
      {/* DEPARTMENT 01 — MEN'S WEAR */}
      <Reveal>
        <section>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="relative h-[220px] sm:h-[300px] md:h-[340px] rounded-2xl overflow-hidden bg-[#2b2622]">
              <Image
                src="/images/men-oversized-streetwear.jpg"
                alt="Men's Wear — South Asian model in oversized streetwear tee"
                fill
                sizes="(max-width: 768px) 100vw, 1440px"
                className="object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/38 to-black/22" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-5">
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  Department 01
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                  Men&rsquo;s Wear
                </h2>
                <p className="text-[12px] sm:text-[13.5px] max-w-md mt-2 opacity-90">
                  Oversized streetwear tees, casual shirts, utility bombers, tailored trousers &amp; hoodies.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-7 sm:pt-9 md:pt-11">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-7">
              {visibleMen.map((product) => (
                <ProductCard key={product.id} product={product} showSwatches={true} />
              ))}
            </div>

            {mensProducts.length > 4 && (
              <div className="mt-8 sm:mt-10 flex justify-center">
                <PillButton
                  type="button"
                  variant="dark"
                  size="md"
                  className="min-h-[44px]"
                  onClick={() => setShowAllMen((prev) => !prev)}
                >
                  {showAllMen ? "Show Less" : "Show More"}
                </PillButton>
              </div>
            )}
          </div>
        </section>
      </Reveal>

      {/* DEPARTMENT 02 — WOMEN'S WEAR */}
      <Reveal delayMs={60}>
        <section>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="relative h-[220px] sm:h-[300px] md:h-[340px] rounded-2xl overflow-hidden bg-[#2b2622]">
              <Image
                src="/images/women-western-dress.jpg"
                alt="Women's Wear — South Asian model in modern terracotta midi dress"
                fill
                sizes="(max-width: 768px) 100vw, 1440px"
                className="object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/38 to-black/22" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-5">
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  Department 02
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                  Women&rsquo;s Wear
                </h2>
                <p className="text-[12px] sm:text-[13.5px] max-w-lg mt-2 opacity-90">
                  Modern western wear, linen shirts, crop tops, kurti suits, co-ord sets, jeans &amp; intimates.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-7 sm:pt-9 md:pt-11">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-7">
              {visibleWomen.map((product) => (
                <ProductCard key={product.id} product={product} showSwatches={true} />
              ))}
            </div>

            {womensProducts.length > 4 && (
              <div className="mt-8 sm:mt-10 flex justify-center">
                <PillButton
                  type="button"
                  variant="dark"
                  size="md"
                  className="min-h-[44px]"
                  onClick={() => setShowAllWomen((prev) => !prev)}
                >
                  {showAllWomen ? "Show Less" : "Show More"}
                </PillButton>
              </div>
            )}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
