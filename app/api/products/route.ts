import { NextRequest, NextResponse } from "next/server";
import { queryProducts } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const products = queryProducts({
    collection: sp.get("collection") ?? undefined,
    gender: sp.get("gender") ?? undefined,
    category: sp.get("category") ?? undefined,
    search: sp.get("q") ?? sp.get("search") ?? undefined,
    size: sp.get("size") ?? undefined,
    sort: sp.get("sort") ?? undefined,
    newArrival: sp.get("newArrival") === "true",
    bestSeller: sp.get("bestSeller") === "true",
  });

  return NextResponse.json({
    products,
    count: products.length,
  });
}
