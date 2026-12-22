"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/types/store";
import { CATEGORY_CARDS, LOOKBOOK_MOSAIC } from "@/data/homepage";
import { PillLink } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";

export function FullBleedEditorial({ spotlightProduct }: { spotlightProduct: Product }) {
  const { openQuickView } = useStore();
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div className="relative w-full h-[360px] sm:h-[460px] md:h-[520px] rounded-2xl overflow-hidden bg-[#2e2620]">
          <Image
            src="/images/men-oversized-streetwear.jpg"
            alt="Modern streetwear and casual lifestyle fashion"
            fill
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
          <div className="absolute left-6 sm:left-10 bottom-7 sm:bottom-10 text-white max-w-sm">
            <p className="text-[10px] uppercase tracking-[0.24em] opacity-90">
              Streetwear Edit
            </p>
            <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-[0.03em] mt-1">
              Modern Everyday
            </h3>
          </div>
          <button
            type="button"
            aria-label="Quick shop featured look"
            onClick={() => openQuickView(spotlightProduct)}
            className="absolute right-6 sm:right-8 bottom-6 sm:bottom-8 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#333738] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </section>
    </Reveal>
  );
}

export function SplitBannerGridOne() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Left: Kurti Suits & Sets */}
          <Link
            href="/collections/women?category=kurti-suits"
            className="group relative aspect-[4/3.1] rounded-2xl overflow-hidden bg-[#c8b295] block"
          >
            <Image
              src="/images/ext-kurti.jpg"
              alt="South Asian woman wearing mint ivory chikankari kurti suit"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-7 sm:left-7 text-white">
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-90">
                Women&rsquo;s Heritage
              </p>
              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-[0.03em] mt-0.5">
                Kurti Suits &amp; Sets
              </h3>
              <span className="inline-flex mt-3 px-6 py-2 rounded-full bg-[#363c3f]/95 text-[10px] uppercase tracking-[0.18em]">
                Explore
              </span>
            </div>
          </Link>

          {/* Right: Casual Overshirts */}
          <Link
            href="/collections/flannel"
            className="group relative aspect-[4/3.1] rounded-2xl overflow-hidden bg-[#e6e5e2] block"
          >
            <Image
              src="/images/flannel-crimson.jpg"
              alt="Folded heritage crimson and cream plaid casual overshirt"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/26" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <h3 className="font-display text-3xl sm:text-[42px] uppercase tracking-[0.03em] drop-shadow-sm">
                Casual Overshirts
              </h3>
              <p className="text-[12.5px] sm:text-[13px] mt-1.5 opacity-95">
                Shop brushed checks &amp; everyday layers
              </p>
              <span className="inline-flex mt-4 px-6 py-2 rounded-full bg-[#363c3f]/95 text-[10px] uppercase tracking-[0.18em]">
                Shop Now
              </span>
            </div>
          </Link>
        </div>
      </section>
    </Reveal>
  );
}

export function CategoryGrid() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        <h2 className="font-display text-[32px] sm:text-[40px] md:text-[46px] text-[#333738] uppercase tracking-[0.03em] text-center mb-8 sm:mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group block text-center"
            >
              <div className="relative aspect-[4/3.7] bg-[#e8e8e6] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="font-display text-[22px] md:text-[26px] text-[#333738] uppercase tracking-[0.04em] mt-3.5 group-hover:text-[#8b6d55] transition-colors">
                {cat.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export function SplitBannerGridTwo() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Left: Streetwear Essentials (Men) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[16/10.5] rounded-2xl overflow-hidden bg-[#403a35] block"
          >
            <Image
              src="/images/look-men-olive.jpg"
              alt="Modern menswear essentials — South Asian model in olive overshirt"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/38" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
                Shop Men
              </p>
              <h3 className="font-display text-3xl sm:text-[42px] uppercase tracking-[0.03em] mt-1">
                Street &amp; Casual
              </h3>
              <p className="text-[12px] sm:text-[12.5px] mt-1.5 opacity-90 max-w-xs">
                Oversized tees, trousers, bombers, hoodies &amp; lowers built for daily wear.
              </p>
              <span className="inline-flex mt-4 px-6 py-2 rounded-full bg-[#363c3f]/95 text-[10px] uppercase tracking-[0.18em]">
                Discover Men
              </span>
            </div>
          </Link>

          {/* Right: Western & Lifestyle (Women) */}
          <Link
            href="/collections/women"
            className="group relative aspect-[16/10.5] rounded-2xl overflow-hidden bg-[#40352c] block"
          >
            <Image
              src="/images/ext-coord.jpg"
              alt="Modern womenswear — brown-skinned model in marigold co-ord set"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/62 via-black/26 to-transparent" />
            <div className="absolute right-6 sm:right-8 top-1/2 -translate-y-1/2 text-right text-white max-w-[260px]">
              <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
                Shop Women
              </p>
              <h3 className="font-display text-3xl sm:text-[40px] uppercase tracking-[0.03em] mt-1">
                Western &amp; Sets
              </h3>
              <p className="text-[12px] mt-1.5 opacity-90">
                Dresses, co-ord sets, crop tops, jeans &amp; breezy shirts.
              </p>
              <span className="inline-flex mt-4 px-6 py-2 rounded-full bg-[#363c3f]/95 text-[10px] uppercase tracking-[0.18em]">
                Discover Women
              </span>
            </div>
          </Link>
        </div>
      </section>
    </Reveal>
  );
}

export function StoreExperienceBanner() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-8 sm:pb-10">
        <div className="relative h-[260px] sm:h-[340px] rounded-2xl overflow-hidden bg-[#3a332c]">
          <Image
            src="/images/ext-rack.jpg"
            alt="Experience our flagship studio boutique"
            fill
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/32 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-12 text-white max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
              Visit Us
            </p>
            <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-[0.03em] mt-1">
              Experience Our Store
            </h3>
            <div className="mt-4">
              <PillLink href="/stores" variant="outline-light" size="sm" className="min-h-[40px]">
                Our Boutiques
              </PillLink>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function WildwoodFeature() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div className="relative w-full min-h-[400px] sm:min-h-[480px] md:min-h-[520px] rounded-2xl bg-[#ece9e2] overflow-hidden flex items-center">
          <Image
            src="/images/banner-wildwood.jpg"
            alt="Casual overshirts — South Asian man adjusting plaid shirt cuff"
            fill
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-[center_25%]"
          />
          <div className="relative z-10 w-full px-5 sm:px-10 md:px-14 py-10 flex items-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 sm:p-10 max-w-[390px] shadow-[0_14px_38px_rgba(0,0,0,0.08)]">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#908c85]">
                Everyday Craftsmanship
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] leading-[1.02] text-[#333738] uppercase mt-2">
                Modern
                <br />
                Essentials
              </h2>
              <p className="text-[12.5px] sm:text-[13px] text-[#6b6864] leading-relaxed mt-3.5">
                Designed around breathable natural cottons, clean boxy cuts, and effortless street layering built for daily wear.
              </p>
              <div className="mt-5">
                <PillLink href="/collections/flannel" variant="dark" size="md" className="min-h-[44px]">
                  Explore Collection
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function LookbookMosaic() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {LOOKBOOK_MOSAIC.map((tile) => (
            <Link
              key={tile.id}
              href={tile.href}
              className="group relative aspect-[4/3.6] rounded-xl overflow-hidden bg-[#e8e8e6] block"
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent sm:from-transparent sm:group-hover:from-black/45 transition-all duration-300 flex items-end p-4 sm:p-5">
                <span className="text-white text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
                  {tile.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export function ProductSpotlight({ product }: { product: Product }) {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Text */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#908c85]">
              Signature Staple
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#333738] uppercase leading-[1.03]">
              {product.name.split(" - ")[0]}
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#6b6864] leading-relaxed max-w-sm">
              {product.shortDescription}
            </p>
            <div className="pt-2">
              <PillLink href={`/products/${product.slug}`} variant="dark" size="md" className="min-h-[44px]">
                View Colors &amp; Details
              </PillLink>
            </div>
          </div>

          {/* Right Studio Flat-lay + Inset Detail Crop */}
          <div className="lg:col-span-7 relative">
            <Link
              href={`/products/${product.slug}`}
              className="block relative aspect-[4/3.4] bg-[#e8e8e6] rounded-2xl overflow-hidden group"
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>
            {product.images[1] && (
              <div className="hidden sm:block absolute -bottom-6 -right-4 w-44 h-44 bg-[#e8e8e6] rounded-xl border-[6px] border-white shadow-xl overflow-hidden">
                <Image
                  src={product.images[1]}
                  alt={`${product.name} fabric detail`}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
