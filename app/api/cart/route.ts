import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { getProductById } from "@/lib/catalog";
import { getCartBySession, saveCartBySession } from "@/lib/db";
import { makeCartKey } from "@/lib/utils";
import { isPositiveInt, sanitizeText } from "@/lib/validation";

const SESSION_COOKIE = "dune_cart_session";

async function resolveSessionId(): Promise<{ sessionId: string; isNew: boolean }> {
  const store = await cookies();
  const existing = store.get(SESSION_COOKIE)?.value;
  if (existing && /^[a-zA-Z0-9_-]{8,80}$/.test(existing)) {
    return { sessionId: existing, isNew: false };
  }
  const created = `sess_${crypto.randomUUID().replace(/-/g, "")}`;
  return { sessionId: created, isNew: true };
}

function attachCookie(res: NextResponse, sessionId: string, isNew: boolean): NextResponse {
  if (isNew) {
    res.cookies.set(SESSION_COOKIE, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return res;
}

export async function GET() {
  const { sessionId, isNew } = await resolveSessionId();
  const cart = await getCartBySession(sessionId);
  return attachCookie(NextResponse.json(cart), sessionId, isNew);
}

export async function POST(request: NextRequest) {
  const { sessionId, isNew } = await resolveSessionId();
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const productId = sanitizeText(body.productId, 60);
  const product = getProductById(productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const size = sanitizeText(body.size, 20) || product.sizes[0] || "ONE SIZE";
  const color =
    sanitizeText(body.color, 40) || product.colorSwatches?.[0]?.name || "Default";
  const quantity = isPositiveInt(body.quantity) ? body.quantity : 1;
  const matchedSwatch = product.colorSwatches?.find(
    (s) => s.name.toLowerCase() === color.toLowerCase()
  );

  const key = makeCartKey(product.id, size, color);
  const current = await getCartBySession(sessionId);
  const items = [...current.items];
  const existingIdx = items.findIndex((i) => i.key === key);

  if (existingIdx >= 0) {
    items[existingIdx] = {
      ...items[existingIdx],
      quantity: Math.min(99, items[existingIdx].quantity + quantity),
    };
  } else {
    items.push({
      key,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      vendor: product.vendor,
      priceInr: product.priceInr,
      image: matchedSwatch?.image ?? product.images[0],
      size,
      color,
      quantity,
    });
  }

  const updated = await saveCartBySession(sessionId, items);
  return attachCookie(NextResponse.json(updated), sessionId, isNew);
}

export async function PATCH(request: NextRequest) {
  const { sessionId, isNew } = await resolveSessionId();
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const key = sanitizeText(body.key, 120);
  const qty = Number(body.quantity);
  if (!key || Number.isNaN(qty)) {
    return NextResponse.json({ error: "Missing key or quantity" }, { status: 400 });
  }

  const current = await getCartBySession(sessionId);
  const items =
    qty <= 0
      ? current.items.filter((i) => i.key !== key)
      : current.items.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(99, Math.floor(qty)) } : i
        );

  const updated = await saveCartBySession(sessionId, items);
  return attachCookie(NextResponse.json(updated), sessionId, isNew);
}

export async function DELETE(request: NextRequest) {
  const { sessionId, isNew } = await resolveSessionId();
  const key = request.nextUrl.searchParams.get("key");

  if (!key) {
    const cleared = await saveCartBySession(sessionId, []);
    return attachCookie(NextResponse.json(cleared), sessionId, isNew);
  }

  const current = await getCartBySession(sessionId);
  const items = current.items.filter((i) => i.key !== key);
  const updated = await saveCartBySession(sessionId, items);
  return attachCookie(NextResponse.json(updated), sessionId, isNew);
}
