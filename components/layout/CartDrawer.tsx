"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getFreeShippingThresholdInr } from "@/lib/utils";
import { PillLink } from "@/components/ui/PillButton";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
    cartLoading,
  } = useStore();

  if (!isCartOpen) return null;

  const threshold = getFreeShippingThresholdInr();
  const remaining = Math.max(0, threshold - cart.subtotalInr);
  const progress = Math.min(100, (cart.subtotalInr / threshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={closeCart}
      />
      <aside className="relative w-full max-w-[430px] bg-white h-full shadow-2xl flex flex-col animate-drawer-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e4e2dd]">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-2xl tracking-wide text-[#333738]">
              YOUR BAG
            </h2>
            <span className="text-[11px] text-[#908c85]">({cart.itemCount})</span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="p-1 text-[#333738] hover:opacity-65 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="px-6 py-3.5 bg-[#faf9f6] border-b border-[#e4e2dd]">
          <p className="text-[11.5px] text-[#333738] mb-2">
            {remaining === 0
              ? "You have unlocked complimentary express shipping."
              : `Add ${formatPrice(remaining)} more for complimentary express shipping.`}
          </p>
          <div className="w-full h-1 bg-[#e4e2dd] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#8b6d55] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <ShoppingBag className="w-10 h-10 text-[#c9c4bc] stroke-[1.2] mb-4" />
              <p className="font-display text-2xl text-[#333738]">Your bag is empty</p>
              <p className="text-xs text-[#6b6864] mt-2 max-w-[240px]">
                Discover elevated knitwear, outerwear, and natural wardrobe essentials.
              </p>
              <div className="mt-6 flex gap-3">
                <PillLink href="/collections/men" variant="outline" size="sm">
                  Shop Men
                </PillLink>
                <PillLink href="/collections/women" variant="dark" size="sm">
                  Shop Women
                </PillLink>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#e4e2dd]">
              {cart.items.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-24 bg-[#e8e8e6] rounded-lg shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="text-[13px] text-[#333738] leading-snug hover:underline line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          disabled={cartLoading}
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#908c85] hover:text-[#333738] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#908c85] mt-1">
                        {item.size} · {item.color}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#e4e2dd]">
                        <button
                          type="button"
                          disabled={cartLoading}
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#333738] hover:bg-[#f7f6f3] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          disabled={cartLoading}
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#333738] hover:bg-[#f7f6f3] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-[13px] text-[#333738] font-medium">
                        {formatPrice(item.priceInr * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {cart.items.length > 0 && (
          <div className="border-t border-[#e4e2dd] px-6 py-5 bg-[#faf9f6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.14em] text-[#6b6864]">
                Subtotal
              </span>
              <span className="text-base font-medium text-[#333738]">
                {formatPrice(cart.subtotalInr)}
              </span>
            </div>
            <p className="text-[11px] text-[#908c85]">
              Taxes and shipping calculated cleanly at checkout.
            </p>
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full py-3 rounded-full bg-[#363c3f] text-white text-[11px] uppercase tracking-[0.18em] text-center hover:bg-[#222628] transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full py-2.5 rounded-full border border-[#363c3f]/70 text-[#333738] text-[10.5px] uppercase tracking-[0.18em] text-center hover:bg-[#363c3f] hover:text-white transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
