"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { CURRENCY_LIST } from "@/lib/currency";
import { cn } from "@/lib/utils";
import type { CurrencyCode } from "@/types/store";
import { MEN_MENU_CATEGORIES, WOMEN_MENU_CATEGORIES } from "@/data/collections";
import { MegaMenuShop } from "./MegaMenuShop";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { cart, openCart, openSearch, currency, setCurrency } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setShopOpen(false);
    setMobileOpen(false);
    setCurrencyOpen(false);
  }

  const openShopWithIntent = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => setShopOpen(true), 110);
  };

  const cancelShopIntent = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelShopIntent();
    };
  }, []);

  // Keep navbar transparent over hero on cursor touch/hover; only turn solid on scroll, open mega-menu, or mobile menu
  const solid = !isHome || scrolled || shopOpen || mobileOpen;

  return (
    <header
      className={cn(
        "w-full z-40 transition-[background-color,color,border-color,box-shadow] duration-300 ease-out",
        isHome ? "fixed top-8 left-0 right-0" : "sticky top-8",
        solid
          ? "bg-white text-[#333738] border-b border-[#e4e2dd] shadow-[0_2px_18px_rgba(0,0,0,0.04)]"
          : "bg-transparent text-white border-b border-transparent"
      )}
      onMouseLeave={() => {
        cancelShopIntent();
        setShopOpen(false);
        setCurrencyOpen(false);
      }}
    >
      {/* Subtle Utility Bar — smoothly collapses on scroll instead of snapping */}
      <div
        className={cn(
          "hidden md:flex items-center justify-between max-w-[1440px] mx-auto px-6 lg:px-10 text-[10.5px] transition-all duration-300 ease-out overflow-hidden",
          solid
            ? "max-h-0 opacity-0 border-b border-transparent pointer-events-none"
            : "max-h-8 h-8 opacity-100 border-b border-white/20 text-white/90"
        )}
      >
        <p className="tracking-[0.04em]">42 Kala Ghoda, Mumbai</p>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3 opacity-90">
            <Link href="/stores" aria-label="Instagram" className="hover:opacity-70">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>
            <span className="text-[10px] tracking-[0.08em]">•</span>
            <Link href="/stores" className="hover:opacity-70 tracking-[0.04em]">
              Boutiques
            </Link>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((o) => !o)}
              className="flex items-center gap-1 tracking-[0.04em] cursor-pointer hover:opacity-80"
            >
              {CURRENCY_LIST.find((c) => c.code === currency)?.label ?? "India (INR ₹)"}
              <ChevronDown className="w-3 h-3" />
            </button>
            {currencyOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-[#333738] border border-[#e4e2dd] shadow-lg py-1.5 z-50">
                {CURRENCY_LIST.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setCurrency(c.code as CurrencyCode);
                      setCurrencyOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 text-[11.5px] hover:bg-[#f7f6f3] transition-colors cursor-pointer",
                      currency === c.code && "font-semibold text-[#8b6d55]"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav Row — Logo + ONLY 3 nav links (Shop, New Arrivals, Best Sellers) + Icons */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Trigger + Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2.5 select-none group"
          >
            <Image
              src={solid ? "/images/susu-logo-dark.png" : "/images/susu-logo-light.png"}
              alt="SUSU monogram"
              width={32}
              height={32}
              className="w-7 h-7 md:w-8 md:h-8 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-[26px] md:text-[29px] leading-none tracking-[0.08em] uppercase">
              SUSU
            </span>
          </Link>
        </div>

        {/* Center: STRICTLY 3 Navigation Items after logo — Shop (Men & Women), New Arrivals, Best Sellers */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-10"
        >
          <button
            type="button"
            aria-expanded={shopOpen}
            onMouseEnter={openShopWithIntent}
            onMouseLeave={cancelShopIntent}
            onClick={() => {
              cancelShopIntent();
              setShopOpen((o) => !o);
            }}
            className={cn(
              "relative inline-flex items-center gap-1 text-[13px] tracking-[0.03em] py-2 cursor-pointer transition-opacity after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-current after:transition-transform after:duration-300 after:origin-left",
              shopOpen
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            )}
          >
            <span>Shop</span>
            <ChevronDown
              className={cn(
                "w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200",
                shopOpen && "rotate-180"
              )}
            />
          </button>

          <Link
            href="/collections/new-arrivals"
            onMouseEnter={() => {
              cancelShopIntent();
              setShopOpen(false);
            }}
            className={cn(
              "relative text-[13px] tracking-[0.03em] py-2 transition-opacity after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-current after:transition-transform after:duration-300 after:origin-left",
              pathname === "/collections/new-arrivals"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            )}
          >
            New Arrivals
          </Link>

          <Link
            href="/collections/best-sellers"
            onMouseEnter={() => {
              cancelShopIntent();
              setShopOpen(false);
            }}
            className={cn(
              "relative text-[13px] tracking-[0.03em] py-2 transition-opacity after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-current after:transition-transform after:duration-300 after:origin-left",
              pathname === "/collections/best-sellers"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            )}
          >
            Best Sellers
          </Link>
        </nav>

        {/* Right: Account, Search, Bag */}
        <div className="flex items-center gap-1 sm:gap-3 md:gap-4">
          <Link
            href="/account"
            aria-label="Account"
            className="min-h-[44px] min-w-[38px] flex items-center justify-center hover:opacity-70 transition-opacity"
          >
            <User className="w-[18px] h-[18px] stroke-[1.4]" />
          </Link>

          <button
            type="button"
            aria-label="Search catalog"
            onClick={openSearch}
            className="min-h-[44px] min-w-[38px] flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.4]" />
          </button>

          <button
            type="button"
            aria-label="Open shopping bag"
            onClick={openCart}
            className="relative min-h-[44px] min-w-[38px] flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.4]" />
            {cart.itemCount > 0 && (
              <span
                className={cn(
                  "absolute -top-1 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full text-[9.5px] font-semibold flex items-center justify-center",
                  solid
                    ? "bg-[#363c3f] text-white"
                    : "bg-white text-[#333738]"
                )}
              >
                {cart.itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu for SHOP (Men & Women) */}
      {shopOpen && <MegaMenuShop onClose={() => setShopOpen(false)} />}

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#333738] border-t border-[#e4e2dd] px-6 py-6 min-h-[calc(100dvh-6rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#908c85] mb-3 font-medium">
                Shop — Men
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {MEN_MENU_CATEGORIES.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm text-[#333738] py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e4e2dd] pt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#908c85] mb-3 font-medium">
                Shop — Women
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {WOMEN_MENU_CATEGORIES.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm text-[#333738] py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e4e2dd] pt-5 flex flex-col gap-3">
              <Link
                href="/collections/new-arrivals"
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl tracking-wide"
              >
                New Arrivals
              </Link>
              <Link
                href="/collections/best-sellers"
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl tracking-wide"
              >
                Best Sellers
              </Link>
              <Link
                href="/stores"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#6b6864] pt-2"
              >
                Our Boutiques
              </Link>
            </div>

            <div className="border-t border-[#e4e2dd] pt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#908c85] mb-2">
                Currency
              </p>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full border border-[#e4e2dd] bg-[#faf9f6] px-3 py-2 text-xs"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
