import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createOrder, getCartBySession, listOrders, saveCartBySession } from "@/lib/db";
import { calculateShippingInr, calculateTaxInr } from "@/lib/utils";
import { isValidEmail, sanitizeText } from "@/lib/validation";
import type { CurrencyCode, OrderRecord } from "@/types/store";

const SESSION_COOKIE = "dune_cart_session";

export async function GET() {
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
  }

  const customer = body.customer ?? {};
  const email = sanitizeText(customer.email, 120);
  const firstName = sanitizeText(customer.firstName, 80);
  const lastName = sanitizeText(customer.lastName, 80);
  const phone = sanitizeText(customer.phone, 30);
  const address = sanitizeText(customer.address, 200);
  const city = sanitizeText(customer.city, 80);
  const state = sanitizeText(customer.state, 80);
  const postalCode = sanitizeText(customer.postalCode, 20);
  const country = sanitizeText(customer.country, 80) || "India";

  if (!isValidEmail(email) || !firstName || !address || !city || !postalCode) {
    return NextResponse.json(
      { error: "Please complete all required shipping details." },
      { status: 400 }
    );
  }

  const store = await cookies();
  const sessionId = store.get(SESSION_COOKIE)?.value;
  const serverCart = sessionId ? await getCartBySession(sessionId) : null;
  const items =
    serverCart && serverCart.items.length > 0
      ? serverCart.items
      : Array.isArray(body.items)
        ? body.items
        : [];

  if (items.length === 0) {
    return NextResponse.json({ error: "Your shopping bag is empty." }, { status: 400 });
  }

  const subtotalInr = items.reduce(
    (sum: number, item: { priceInr: number; quantity: number }) =>
      sum + Number(item.priceInr) * Number(item.quantity),
    0
  );
  const shippingInr = calculateShippingInr(subtotalInr);
  const taxInr = calculateTaxInr(subtotalInr);
  const totalInr = subtotalInr + shippingInr + taxInr;

  const allowedCurrencies: CurrencyCode[] = ["INR", "USD", "GBP", "EUR"];
  const currency: CurrencyCode = allowedCurrencies.includes(body.currency)
    ? body.currency
    : "INR";
  const paymentMethod =
    body.paymentMethod === "UPI" || body.paymentMethod === "COD"
      ? body.paymentMethod
      : "Card";

  const orderNumber = `DN-${Math.floor(100000 + Math.random() * 900000)}`;
  const order: OrderRecord = {
    id: crypto.randomUUID(),
    orderNumber,
    createdAt: new Date().toISOString(),
    status: "Confirmed",
    currency,
    customer: {
      email,
      firstName,
      lastName,
      phone,
      address,
      city,
      state,
      postalCode,
      country,
    },
    paymentMethod,
    items,
    subtotalInr,
    shippingInr,
    taxInr,
    totalInr,
  };

  await createOrder(order);
  if (sessionId) {
    await saveCartBySession(sessionId, []);
  }

  return NextResponse.json({ order }, { status: 201 });
}
