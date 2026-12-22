"use client";

import Image from "next/image";
import Link from "next/link";
import { MEN_MENU_CATEGORIES, WOMEN_MENU_CATEGORIES } from "@/data/collections";

interface MegaMenuShopProps {
  onClose: () => void;
}

export function MegaMenuShop({ onClose }: MegaMenuShopProps) {
  return (
    <div
      className="absolute left-0 right-0 top-full bg-white border-b border-[#e4e2dd] shadow-[0_18px_40px_rgba(0,0,0,0.08)] text-[#333738] z-50 animate-modal-in"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: MEN Links */}
        <div className="lg:col-span-2">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#908c85] mb-4 font-medium">
            Men
          </p>
          <ul className="space-y-2.5">
            {MEN_MENU_CATEGORIES.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="text-[13px] text-[#333738] hover:text-[#8b6d55] transition-colors block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Center-Left: WOMEN Links */}
        <div className="lg:col-span-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#908c85] mb-4 font-medium">
            Women
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {WOMEN_MENU_CATEGORIES.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="text-[13px] text-[#333738] hover:text-[#8b6d55] transition-colors block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Dual Editorial Visual Cards (MEN & WOMEN) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Link
            href="/collections/men"
            onClick={onClose}
            className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-[#e8e8e6] block"
          >
            <Image
              src="/images/men-oversized-streetwear.jpg"
              alt="Shop Men — South Asian model in oversized streetwear"
              fill
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-90">
                Collection 01
              </p>
              <p className="font-display text-3xl leading-tight mt-0.5">
                SHOP MEN
              </p>
              <span className="inline-block mt-2 text-[10px] uppercase tracking-[0.16em] border-b border-white/80 pb-0.5">
                T-Shirts · Trousers · Jackets · Hoodies
              </span>
            </div>
          </Link>

          <Link
            href="/collections/women"
            onClick={onClose}
            className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-[#e8e8e6] block"
          >
            <Image
              src="/images/women-western-dress.jpg"
              alt="Shop Women — South Asian model in modern western dress"
              fill
              className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-90">
                Collection 02
              </p>
              <p className="font-display text-3xl leading-tight mt-0.5">
                SHOP WOMEN
              </p>
              <span className="inline-block mt-2 text-[10px] uppercase tracking-[0.16em] border-b border-white/80 pb-0.5">
                Kurti Suits · Co-ords · Tops · Jeans
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
