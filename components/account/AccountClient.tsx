"use client";

import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { PillLink } from "@/components/ui/PillButton";
import { BackButton } from "@/components/ui/BackButton";
import type { OrderRecord } from "@/types/store";

export function AccountClient() {
  const { formatPrice } = useStore();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => (res.ok ? res.json() : { orders: [] }))
      .then((data) => setOrders(data.orders ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
      <div className="mb-6">
        <BackButton />
      </div>
      <div className="border-b border-[#e4e2dd] pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#908c85]">
            Client Portal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#333738] uppercase mt-1">
            Order History
          </h1>
        </div>
        <PillLink href="/collections/new-arrivals" variant="outline" size="sm">
          Shop New Arrivals
        </PillLink>
      </div>

      {loading ? (
        <p className="text-sm text-[#6b6864]">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="bg-[#faf9f6] border border-[#e4e2dd] p-12 text-center space-y-4">
          <Package className="w-9 h-9 text-[#c9c4bc] stroke-[1.2] mx-auto" />
          <p className="font-display text-3xl text-[#333738]">No orders yet</p>
          <p className="text-xs text-[#6b6864] max-w-sm mx-auto">
            Once you complete checkout, your persisted order confirmation and tracking status will appear here.
          </p>
          <div className="pt-2">
            <PillLink href="/collections/all" variant="dark" size="md">
              Explore Collections
            </PillLink>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-[#e4e2dd] bg-white p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4e2dd] pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
                    Order Number
                  </p>
                  <p className="text-base font-medium text-[#333738]">
                    {order.orderNumber}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
                    Customer
                  </p>
                  <p className="text-sm text-[#333738]">
                    {order.customer.firstName} {order.customer.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
                    Status
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#eef2eb] text-[#2f4834] text-[10.5px] uppercase tracking-[0.12em]">
                    {order.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#908c85]">
                    Total
                  </p>
                  <p className="text-sm font-medium text-[#333738]">
                    {formatPrice(order.totalInr)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-[#6b6864]">
                {order.items.map((item) => (
                  <span
                    key={item.key}
                    className="bg-[#faf9f6] border border-[#e4e2dd] px-3 py-1.5"
                  >
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
