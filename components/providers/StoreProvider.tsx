"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { formatPrice as formatCurrency } from "@/lib/currency";
import type { CartState, CurrencyCode, Product } from "@/types/store";

interface ToastMessage {
  id: string;
  text: string;
}

interface StoreContextValue {
  cart: CartState;
  cartLoading: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (input: {
    product: Product;
    size?: string;
    color?: string;
    quantity?: number;
    openDrawer?: boolean;
  }) => Promise<void>;
  updateCartQuantity: (key: string, quantity: number) => Promise<void>;
  removeFromCart: (key: string) => Promise<void>;
  clearCart: () => Promise<void>;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInr: number) => string;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  notify: (text: string) => void;
}

const EMPTY_CART: CartState = {
  items: [],
  subtotalInr: 0,
  itemCount: 0,
  updatedAt: "",
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const currency = useSyncExternalStore<CurrencyCode>(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      window.addEventListener("storage", onStoreChange);
      window.addEventListener("susu-currency-change", onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener("susu-currency-change", onStoreChange);
      };
    },
    () => {
      if (typeof window === "undefined") return "INR";
      const saved = window.localStorage.getItem("dune_currency");
      if (saved === "INR" || saved === "USD" || saved === "GBP" || saved === "EUR") {
        return saved;
      }
      return "INR";
    },
    () => "INR"
  );

  const notify = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("dune_currency", code);
      window.dispatchEvent(new Event("susu-currency-change"));
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/cart")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: CartState | null) => {
        if (active && data && Array.isArray(data.items)) {
          setCart(data);
        }
      })
      .catch(() => {
        // Keep empty cart silently if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const addToCart = useCallback(
    async ({
      product,
      size,
      color,
      quantity = 1,
      openDrawer = true,
    }: {
      product: Product;
      size?: string;
      color?: string;
      quantity?: number;
      openDrawer?: boolean;
    }) => {
      setCartLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: product.id,
            size: size ?? product.sizes[0] ?? "ONE SIZE",
            color: color ?? product.colorSwatches?.[0]?.name ?? "Default",
            quantity,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as CartState;
          setCart(data);
          notify(`Added ${product.name} to bag`);
          if (openDrawer) setIsCartOpen(true);
        }
      } finally {
        setCartLoading(false);
      }
    },
    [notify]
  );

  const updateCartQuantity = useCallback(async (key: string, quantity: number) => {
    setCartLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, quantity }),
      });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(data);
      }
    } finally {
      setCartLoading(false);
    }
  }, []);

  const removeFromCart = useCallback(async (key: string) => {
    setCartLoading(true);
    try {
      const res = await fetch(`/api/cart?key=${encodeURIComponent(key)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(data);
      }
    } finally {
      setCartLoading(false);
    }
  }, []);

  const clearCart = useCallback(async () => {
    setCartLoading(true);
    try {
      const res = await fetch("/api/cart", { method: "DELETE" });
      if (res.ok) {
        const data = (await res.json()) as CartState;
        setCart(data);
      }
    } finally {
      setCartLoading(false);
    }
  }, []);

  const formatPrice = useCallback(
    (amountInr: number) => formatCurrency(amountInr, currency),
    [currency]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartLoading,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      currency,
      setCurrency,
      formatPrice,
      quickViewProduct,
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      isSearchOpen,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      notify,
    }),
    [
      cart,
      cartLoading,
      isCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      currency,
      setCurrency,
      formatPrice,
      quickViewProduct,
      isSearchOpen,
      notify,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {/* Subtle toast stack — left-aligned so it never overlaps right-side Bag Drawer */}
      <div className="fixed bottom-5 left-5 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="animate-modal-in bg-[#333738] text-white text-xs tracking-[0.04em] px-4 py-3 rounded-sm shadow-lg"
          >
            {toast.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
