"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/types/store";
import { CATEGORY_CARDS, LOOKBOOK_MOSAIC, PRESS_LOGOS } from "@/data/homepage";
import { PillLink } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";

export function FullBleedEditorial({ spotlightProduct }: { spotlightProduct: Product }) {
  const { openQuickView } = useStore();
  return (
    <Reveal>
      <section className="relative w-full h-[54vh] min-h-[380px] max-h-[580px] overflow-hidden bg-[#2e2620]">
        <Image
          src="/images/hero-amber-knit.jpg"
          alt="Warm amber ribbed knitwear editorial worn by South Asian woman"
          fill
          className="object-cover object-[center_48%]"
        />
        <div className="absolute inset-0 bg-black/12" />
        <button
          type="button"
          aria-label="Quick shop featured knitwear"
          onClick={() => openQuickView(spotlightProduct)}
          className="absolute right-8 bottom-8 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#333738] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
        </button>
      </section>
    </Reveal>
  );
}

export function SplitBannerGridOne() {
  return (
    <Reveal>
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Elevated Comfort — Women's Co-ord & Knits */}
          <Link
            href="/collections/women?category=kurti-suits"
            className="group relative aspect-[4/3.1] overflow-hidden bg-[#c8b295] block"
          >
            <Image
              src="/images/ext-kurti.jpg"
              alt="South Asian woman wearing mint ivory chikankari kurti suit"
              fill
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/12 to-transparent" />
            <div className="absolute bottom-7 left-7 text-white">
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

          {/* Right: Premium Flannel */}
          <Link
            href="/collections/flannel"
            className="group relative aspect-[4/3.1] overflow-hidden bg-[#e6e5e2] block"
          >
            <Image
              src="/images/flannel-crimson.jpg"
              alt="Folded heritage crimson and cream plaid flannel shirt"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/22" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <h3 className="font-display text-3xl sm:text-[42px] uppercase tracking-[0.03em] drop-shadow-sm">
                Premium Flannel
              </h3>
              <p className="text-[13px] mt-1.5 opacity-95">
                Shop comfy warm essentials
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
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
        <h2 className="font-display text-[36px] md:text-[46px] text-[#333738] uppercase tracking-[0.03em] text-center mb-10 md:mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group block text-center"
            >
              <div className="relative aspect-[4/3.7] bg-[#e8e8e6] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="font-display text-[22px] md:text-[26px] text-[#333738] uppercase tracking-[0.04em] mt-4 group-hover:text-[#8b6d55] transition-colors">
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
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: The Original (Men) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[16/10.5] overflow-hidden bg-[#403a35] block"
          >
            <Image
              src="/images/menu-men-editorial.jpg"
              alt="Iconic menswear essentials — South Asian model in wool overshirt"
              fill
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/32" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
              <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
                Shop Men
              </p>
              <h3 className="font-display text-3xl sm:text-[42px] uppercase tracking-[0.03em] mt-1">
                The Original
              </h3>
              <p className="text-[12.5px] mt-1.5 opacity-90 max-w-xs">
                Trousers, jackets, hoodies &amp; lowers built for everyday poise.
              </p>
              <span className="inline-flex mt-4 px-6 py-2 rounded-full bg-[#363c3f]/95 text-[10px] uppercase tracking-[0.18em]">
                Discover Men
              </span>
            </div>
          </Link>

          {/* Right: Crafted Quality (Women) */}
          <Link
            href="/collections/women"
            className="group relative aspect-[16/10.5] overflow-hidden bg-[#40352c] block"
          >
            <Image
              src="/images/menu-women-editorial.jpg"
              alt="Crafted quality womenswear — South Asian model in camel wool coat"
              fill
              className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/58 via-black/22 to-transparent" />
            <div className="absolute right-8 top-1/2 -translate-y-1/2 text-right text-white max-w-[260px]">
              <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
                Shop Women
              </p>
              <h3 className="font-display text-3xl sm:text-[40px] uppercase tracking-[0.03em] mt-1">
                Crafted Quality
              </h3>
              <p className="text-[12px] mt-1.5 opacity-90">
                Kurti suits, co-ord sets, upper tops, jeans &amp; intimates.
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
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10">
        <div className="relative h-[300px] sm:h-[360px] overflow-hidden bg-[#3a332c]">
          <Image
            src="/images/ext-rack.jpg"
            alt="Experience our flagship studio boutique"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/32 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12 text-white max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
              Visit Us
            </p>
            <h3 className="font-display text-4xl sm:text-5xl uppercase tracking-[0.03em] mt-1">
              Experience Our Store
            </h3>
            <div className="mt-4">
              <PillLink href="/stores" variant="outline-light" size="sm">
                Our Boutiques
              </PillLink>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function PressStrip() {
  return (
    <section className="border-y border-[#e4e2dd]/70 bg-[#faf9f6] py-10 md:py-12">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-center md:justify-between gap-x-10 gap-y-6 text-[#5f5d59]">
        {PRESS_LOGOS.map((item) => (
          <span key={item.name} className={item.className}>
            {item.name}
          </span>
        ))}
      </div>
    </section>
  );
}

export function WildwoodFeature() {
  return (
    <Reveal>
      <section className="relative w-full min-h-[460px] md:min-h-[540px] bg-[#ece9e2] overflow-hidden">
        <Image
          src="/images/banner-wildwood.jpg"
          alt="Wildwood Essentials — South Asian man adjusting crimson plaid flannel cuff"
          fill
          className="object-cover object-[center_25%]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24 flex items-center">
          <div className="bg-white/97 backdrop-blur-sm p-8 sm:p-11 max-w-[390px] shadow-[0_14px_38px_rgba(0,0,0,0.08)]">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#908c85]">
              Timeless Craftsmanship
            </p>
            <h2 className="font-display text-4xl sm:text-[44px] leading-[1.02] text-[#333738] uppercase mt-2">
              Wildwood
              <br />
              Essentials
            </h2>
            <p className="text-[13px] text-[#6b6864] leading-relaxed mt-4">
              Fierce elegance is about authenticity, refinement, and heritage weight. Our Wildwood flannel collection embodies timeless craftsmanship and modern sensibility.
            </p>
            <div className="mt-6">
              <PillLink href="/collections/flannel" variant="dark" size="md">
                Explore Collection
              </PillLink>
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
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {LOOKBOOK_MOSAIC.map((tile) => (
            <Link
              key={tile.id}
              href={tile.href}
              className="group relative aspect-[4/3.6] overflow-hidden bg-[#e8e8e6] block"
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-end p-5">
                <span className="text-white text-[11px] uppercase tracking-[0.18em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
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
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Text */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#908c85]">
              Signature Staple
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#333738] uppercase leading-[1.03]">
              {product.name.split(" - ")[0]}
            </h2>
            <p className="text-[13.5px] text-[#6b6864] leading-relaxed max-w-sm">
              {product.shortDescription}
            </p>
            <div className="pt-2">
              <PillLink href={`/products/${product.slug}`} variant="dark" size="md">
                View Colors &amp; Details
              </PillLink>
            </div>
          </div>

          {/* Right Studio Flat-lay + Inset Detail Crop */}
          <div className="lg:col-span-7 relative">
            <Link
              href={`/products/${product.slug}`}
              className="block relative aspect-[4/3.4] bg-[#e8e8e6] overflow-hidden group"
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>
            {product.images[1] && (
              <div className="hidden sm:block absolute -bottom-6 -right-4 w-44 h-44 bg-[#e8e8e6] border-[6px] border-white shadow-xl overflow-hidden">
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
