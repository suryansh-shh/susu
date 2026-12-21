"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { CURRENCY_LIST } from "@/lib/currency";
import type { CurrencyCode } from "@/types/store";

export function SiteFooter() {
  const { currency, setCurrency } = useStore();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Unable to subscribe.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <footer className="bg-[#f7f6f3] border-t border-[#e4e2dd] text-[#333738]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/images/susu-logo-dark.png"
              alt="SUSU monogram"
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
            <span className="font-display text-4xl tracking-[0.06em]">SUSU</span>
          </Link>
          <p className="text-[13px] text-[#6b6864] leading-relaxed max-w-xs">
            Timeless silhouettes woven from natural wool, organic cotton, and heritage twill — tailored for calm everyday luxury.
          </p>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#908c85] pt-1">
            Mumbai · New Delhi · Bengaluru
          </p>
        </div>

        {/* Shop links */}
        <div className="lg:col-span-2">
          <h3 className="text-[10.5px] uppercase tracking-[0.2em] text-[#908c85] mb-4 font-medium">
            Shop
          </h3>
          <ul className="space-y-2.5 text-[13px]">
            <li><Link href="/collections/men" className="hover:text-[#8b6d55] transition-colors">Men</Link></li>
            <li><Link href="/collections/women" className="hover:text-[#8b6d55] transition-colors">Women</Link></li>
            <li><Link href="/collections/new-arrivals" className="hover:text-[#8b6d55] transition-colors">New Arrivals</Link></li>
            <li><Link href="/collections/best-sellers" className="hover:text-[#8b6d55] transition-colors">Best Sellers</Link></li>
            <li><Link href="/collections/all" className="hover:text-[#8b6d55] transition-colors">View All</Link></li>
          </ul>
        </div>

        {/* Client Care */}
        <div className="lg:col-span-2">
          <h3 className="text-[10.5px] uppercase tracking-[0.2em] text-[#908c85] mb-4 font-medium">
            Client Care
          </h3>
          <ul className="space-y-2.5 text-[13px]">
            <li><Link href="/stores" className="hover:text-[#8b6d55] transition-colors">Experience Our Stores</Link></li>
            <li><Link href="/account" className="hover:text-[#8b6d55] transition-colors">My Orders</Link></li>
            <li><Link href="/cart" className="hover:text-[#8b6d55] transition-colors">Shopping Bag</Link></li>
            <li><Link href="/collections/knitwear" className="hover:text-[#8b6d55] transition-colors">Fabric & Care</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-[10.5px] uppercase tracking-[0.2em] text-[#908c85] font-medium">
            Sign up and save
          </h3>
          <p className="text-[13px] text-[#6b6864] leading-relaxed">
            Subscribe for private access to seasonal drops, archival restocks, and atelier stories.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center border-b border-[#333738] pb-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-[13px] placeholder:text-[#908c85] outline-none pr-3"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              aria-label="Subscribe"
              className="text-[#333738] hover:text-[#8b6d55] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </form>
          {message && (
            <p
              className={`text-xs ${
                status === "error" ? "text-[#9c442b]" : "text-[#2f4834]"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Legal & Currency Row */}
      <div className="border-t border-[#e4e2dd]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#908c85] tracking-[0.04em]">
            © 2026 SUSU Apparel Pvt. Ltd. · All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <label htmlFor="footer-currency" className="sr-only">
              Currency
            </label>
            <select
              id="footer-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-white border border-[#e4e2dd] px-3 py-1.5 text-[11px] text-[#333738] outline-none cursor-pointer"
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
    </footer>
  );
}
