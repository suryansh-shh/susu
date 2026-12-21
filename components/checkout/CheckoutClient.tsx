"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { calculateShippingInr, calculateTaxInr } from "@/lib/utils";
import { PillLink } from "@/components/ui/PillButton";
import { BackButton } from "@/components/ui/BackButton";
import type { OrderRecord } from "@/types/store";

export function CheckoutClient() {
  const { cart, currency, formatPrice, clearCart } = useStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Card" | "COD">("Card");

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const shipping = calculateShippingInr(cart.subtotalInr);
  const tax = calculateTaxInr(cart.subtotalInr);
  const total = cart.subtotalInr + shipping + tax;

  if (order) {
    return (
      <section className="max-w-2xl mx-auto px-6 py-20 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#2f4834] stroke-[1.3] mx-auto mb-5" />
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#908c85]">
          Order Confirmed
        </p>
        <h1 className="font-display text-5xl text-[#333738] uppercase mt-2">
          Thank You, {order.customer.firstName}
        </h1>
        <p className="text-sm text-[#6b6864] mt-3">
          Order <strong className="text-[#333738]">{order.orderNumber}</strong> has been received and saved to your account. A confirmation email has been prepared for{" "}
          <span className="text-[#333738]">{order.customer.email}</span>.
        </p>
        <div className="mt-8 bg-[#faf9f6] border border-[#e4e2dd] p-6 text-left text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-[#6b6864]">Payment Method</span>
            <span>{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6b6864]">Shipping To</span>
            <span>
              {order.customer.city}, {order.customer.country}
            </span>
          </div>
          <div className="flex justify-between font-medium pt-2 border-t border-[#e4e2dd]">
            <span>Total Paid</span>
            <span>{formatPrice(order.totalInr)}</span>
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <PillLink href="/account" variant="outline">
            View Orders
          </PillLink>
          <PillLink href="/" variant="dark">
            Continue Shopping
          </PillLink>
        </div>
      </section>
    );
  }

  if (cart.items.length === 0) {
    return (
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-[#333738] uppercase">
          Checkout
        </h1>
        <p className="text-sm text-[#6b6864] mt-3">
          Add items to your bag before checking out.
        </p>
        <div className="mt-7">
          <PillLink href="/collections/all" variant="dark">
            Explore Collection
          </PillLink>
        </div>
      </section>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          paymentMethod,
          currency,
          items: cart.items,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to place order.");
        return;
      }
      setOrder(data.order);
      await clearCart();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
      <div className="mb-6">
        <BackButton fallbackHref="/cart" />
      </div>
      <div className="flex items-center justify-between border-b border-[#e4e2dd] pb-5 mb-10">
        <h1 className="font-display text-4xl sm:text-5xl text-[#333738] uppercase">
          Checkout
        </h1>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#6b6864]">
          <Lock className="w-3.5 h-3.5" /> Encrypted Order Prototype
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl text-[#333738] uppercase">
              1. Contact & Shipping
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="sm:col-span-2 border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="First name"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="Last name"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="sm:col-span-2 border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="Street address & apartment"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="sm:col-span-2 border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="State / Province"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="Postal / PIN code"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
              <input
                required
                placeholder="Country"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="border border-[#e4e2dd] px-4 py-3 text-sm outline-none focus:border-[#333738]"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl text-[#333738] uppercase">
              2. Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(["Card", "UPI", "COD"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`py-3.5 px-4 border text-xs uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    paymentMethod === method
                      ? "border-[#333738] bg-[#363c3f] text-white"
                      : "border-[#e4e2dd] text-[#333738] hover:border-[#333738]"
                  }`}
                >
                  {method === "COD" ? "Cash on Delivery" : method}
                </button>
              ))}
            </div>
            <p className="text-[11.5px] text-[#908c85]">
              This is a business-grade prototype checkout — placing an order records a real persisted order entry in the server store without charging any card.
            </p>
          </div>

          {error && <p className="text-sm text-[#9c442b]">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-full bg-[#363c3f] text-white text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#222628] transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Placing Order..." : `Complete Order · ${formatPrice(total)}`}
          </button>
        </div>

        <aside className="lg:col-span-5 bg-[#faf9f6] border border-[#e4e2dd] p-7 h-fit space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-[#333738] uppercase">
              Bag Summary
            </h2>
            <Link href="/cart" className="text-[11px] underline text-[#6b6864]">
              Edit
            </Link>
          </div>

          <ul className="divide-y divide-[#e4e2dd]">
            {cart.items.map((item) => (
              <li key={item.key} className="py-3.5 flex gap-3.5 items-center">
                <div className="relative w-16 h-16 bg-[#e8e8e6] shrink-0 overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#333738] truncate">{item.name}</p>
                  <p className="text-[10.5px] text-[#908c85]">
                    {item.size} · {item.color} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#333738]">
                  {formatPrice(item.priceInr * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="space-y-2 text-sm border-t border-[#e4e2dd] pt-4">
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Subtotal</span>
              <span>{formatPrice(cart.subtotalInr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Shipping</span>
              <span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b6864]">Tax (12% GST)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-base font-medium text-[#333738] pt-2 border-t border-[#e4e2dd]">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}
