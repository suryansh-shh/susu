"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { calculateShippingInr, calculateTaxInr } from "@/lib/utils";
import { PillLink } from "@/components/ui/PillButton";
import { BackButton } from "@/components/ui/BackButton";

export function CartPageClient() {
  const { cart, updateCartQuantity, removeFromCart, formatPrice, cartLoading } =
    useStore();

  const shipping = calculateShippingInr(cart.subtotalInr);
  const tax = calculateTaxInr(cart.subtotalInr);
  const total = cart.subtotalInr + shipping + tax;

  if (cart.items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-5xl text-[#333738] uppercase">Your Bag</h1>
        <p className="text-sm text-[#6b6864] mt-4">
          Your shopping bag is currently empty. Discover our seasonal Men&rsquo;s and Women&rsquo;s essentials.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <PillLink href="/collections/men" variant="outline">
            Shop Men
          </PillLink>
          <PillLink href="/collections/women" variant="dark">
            Shop Women
          </PillLink>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
      <div className="mb-6">
        <BackButton />
      </div>
      <h1 className="font-display text-4xl sm:text-5xl text-[#333738] uppercase mb-10">
        Your Bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 divide-y divide-[#e4e2dd] border-t border-b border-[#e4e2dd]">
          {cart.items.map((item) => (
            <div key={item.key} className="py-6 flex gap-5 items-center">
              <Link
                href={`/products/${item.slug}`}
                className="relative w-24 h-28 bg-[#e8e8e6] shrink-0 overflow-hidden"
              >
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.slug}`}
                  className="text-sm text-[#333738] hover:underline font-medium"
                >
                  {item.name}
                </Link>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#908c85] mt-1">
                  {item.vendor} · {item.size} · {item.color}
                </p>
                <p className="text-sm text-[#333738] mt-2">
                  {formatPrice(item.priceInr)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <div className="inline-flex items-center border border-[#e4e2dd]">
                  <button
                    type="button"
                    disabled={cartLoading}
                    onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-[#f7f6f3] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-xs">{item.quantity}</span>
                  <button
                    type="button"
                    disabled={cartLoading}
                    onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-[#f7f6f3] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  disabled={cartLoading}
                  onClick={() => removeFromCart(item.key)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#908c85] hover:text-[#9c442b] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4 bg-[#faf9f6] border border-[#e4e2dd] p-7 h-fit space-y-4">
          <h2 className="font-display text-2xl text-[#333738] uppercase">
            Order Summary
          </h2>
          <div className="space-y-2.5 text-sm border-b border-[#e4e2dd] pb-4">
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Subtotal</span>
              <span>{formatPrice(cart.subtotalInr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Shipping</span>
              <span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Estimated Tax (12% GST)</span>
              <span>{formatPrice(tax)}</span>
            </div>
          </div>
          <div className="flex justify-between text-base font-medium text-[#333738]">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="pt-2">
            <PillLink href="/checkout" variant="dark" size="lg" className="w-full">
              Proceed to Checkout
            </PillLink>
          </div>
        </aside>
      </div>
    </section>
  );
}
