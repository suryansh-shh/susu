import { promises as fs } from "fs";
import path from "path";
import { PRODUCTS } from "@/data/products";
import type { CartItem, CartState, NewsletterRecord, OrderRecord } from "@/types/store";

const DATA_DIR = path.join(process.cwd(), ".data");
const CARTS_FILE = path.join(DATA_DIR, "carts.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");

type CartStore = Record<string, CartItem[]>;

// Process-level fallback cache so API remains resilient even if disk is read-only
const memoryStore: {
  carts: CartStore;
  orders: OrderRecord[];
  newsletter: NewsletterRecord[];
} = {
  carts: {},
  orders: [],
  newsletter: [],
};

async function ensureDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Ignore in read-only environments
  }
}

async function readJson<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(filePath: string, data: T): Promise<void> {
  try {
    await ensureDir();
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Keep memoryStore as active fallback
  }
}

export function buildCartState(items: CartItem[]): CartState {
  const subtotalInr = items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return {
    items,
    subtotalInr,
    itemCount,
    updatedAt: new Date().toISOString(),
  };
}

export async function getCartBySession(sessionId: string): Promise<CartState> {
  const allCarts = await readJson<CartStore>(CARTS_FILE, memoryStore.carts);
  memoryStore.carts = allCarts;
  const validIds = new Set(PRODUCTS.map((p) => p.id));
  const items = (allCarts[sessionId] ?? []).filter((item) => validIds.has(item.productId));
  return buildCartState(items);
}

export async function saveCartBySession(sessionId: string, items: CartItem[]): Promise<CartState> {
  const allCarts = await readJson<CartStore>(CARTS_FILE, memoryStore.carts);
  allCarts[sessionId] = items;
  memoryStore.carts = allCarts;
  await writeJson(CARTS_FILE, allCarts);
  return buildCartState(items);
}

export async function listOrders(): Promise<OrderRecord[]> {
  const orders = await readJson<OrderRecord[]>(ORDERS_FILE, memoryStore.orders);
  memoryStore.orders = orders;
  return orders;
}

export async function createOrder(order: OrderRecord): Promise<OrderRecord> {
  const orders = await readJson<OrderRecord[]>(ORDERS_FILE, memoryStore.orders);
  orders.unshift(order);
  memoryStore.orders = orders;
  await writeJson(ORDERS_FILE, orders);
  return order;
}

export async function addNewsletterSubscriber(email: string): Promise<{ created: boolean; email: string }> {
  const normalized = email.trim().toLowerCase();
  const list = await readJson<NewsletterRecord[]>(NEWSLETTER_FILE, memoryStore.newsletter);
  const exists = list.some((entry) => entry.email === normalized);
  if (exists) {
    return { created: false, email: normalized };
  }
  list.unshift({ email: normalized, subscribedAt: new Date().toISOString() });
  memoryStore.newsletter = list;
  await writeJson(NEWSLETTER_FILE, list);
  return { created: true, email: normalized };
}
