"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    <div className="space-y-16 md:space-y-20 py-10 md:py-14">
      {/* =====================================================
          DEPARTMENT 01 — MEN'S WEAR (Mini-Hero + Product Grid)
         ===================================================== */}
      <Reveal>
        <section>
          {/* Mini Hero Banner */}
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="relative h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden bg-[#2b2622]">
              <Image
                src="/images/menu-men-editorial.jpg"
                alt="Men's Wear — South Asian model in espresso wool jacket"
                fill
                className="object-cover object-[center_22%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/38 to-black/25" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  Department 01
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                  Men&rsquo;s Wear
                </h2>
                <p className="text-[12.5px] sm:text-[13.5px] max-w-md mt-2.5 opacity-90">
                  Tailored trousers, structured jackets, heavyweight hoodies &amp; everyday lowers.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {[
                    { label: "T-Shirts", href: "/collections/men?category=t-shirts" },
                    { label: "Trousers", href: "/collections/men?category=trousers" },
                    { label: "Jackets", href: "/collections/men?category=jackets" },
                    { label: "Hoodies", href: "/collections/men?category=hoodies" },
                    { label: "Lowers", href: "/collections/men?category=lowers" },
                    { label: "Shirts", href: "/collections/men?category=shirts" },
                  ].map((pill) => (
                    <Link
                      key={pill.label}
                      href={pill.href}
                      className="px-3.5 py-1 rounded-full border border-white/40 bg-black/20 backdrop-blur-[2px] text-[10px] uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#333738] transition-colors"
                    >
                      {pill.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Listed Men's Wear Products */}
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-9 md:pt-11">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
              {visibleMen.map((product) => (
                <ProductCard key={product.id} product={product} showSwatches={true} />
              ))}
            </div>

            {mensProducts.length > 4 && (
              <div className="mt-10 flex justify-center">
                <PillButton
                  type="button"
                  variant="dark"
                  size="md"
                  onClick={() => setShowAllMen((prev) => !prev)}
                >
                  {showAllMen ? "Show Less" : "Show More"}
                </PillButton>
              </div>
            )}
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          DEPARTMENT 02 — WOMEN'S WEAR (Mini-Hero + Product Grid)
         ===================================================== */}
      <Reveal delayMs={60}>
        <section>
          {/* Mini Hero Banner */}
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="relative h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden bg-[#2b2622]">
              <Image
                src="/images/menu-women-editorial.jpg"
                alt="Women's Wear — South Asian model in tailored camel wool coat"
                fill
                className="object-cover object-[center_22%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/38 to-black/25" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
                <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] opacity-90">
                  Department 02
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] mt-1.5">
                  Women&rsquo;s Wear
                </h2>
                <p className="text-[12.5px] sm:text-[13.5px] max-w-lg mt-2.5 opacity-90">
                  Kurti suits, co-ord sets, crop &amp; upper tops, selvedge jeans, silk nighties &amp; intimates.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2 max-w-2xl">
                  {[
                    { label: "Crop Tops", href: "/collections/women?category=crop-tops" },
                    { label: "Kurti Suits", href: "/collections/women?category=kurti-suits" },
                    { label: "Upper Tops", href: "/collections/women?category=upper-tops" },
                    { label: "T-Shirts", href: "/collections/women?category=t-shirts" },
                    { label: "Shirts", href: "/collections/women?category=shirts" },
                    { label: "Jeans", href: "/collections/women?category=jeans" },
                    { label: "Co-ord Sets", href: "/collections/women?category=coord-sets" },
                    { label: "Nighties", href: "/collections/women?category=nighties" },
                    { label: "Bras", href: "/collections/women?category=bras" },
                    { label: "Panties", href: "/collections/women?category=panties" },
                  ].map((pill) => (
                    <Link
                      key={pill.label}
                      href={pill.href}
                      className="px-3.5 py-1 rounded-full border border-white/40 bg-black/20 backdrop-blur-[2px] text-[10px] uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#333738] transition-colors"
                    >
                      {pill.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Listed Women's Wear Products */}
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-9 md:pt-11">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
              {visibleWomen.map((product) => (
                <ProductCard key={product.id} product={product} showSwatches={true} />
              ))}
            </div>

            {womensProducts.length > 4 && (
              <div className="mt-10 flex justify-center">
                <PillButton
                  type="button"
                  variant="dark"
                  size="md"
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
