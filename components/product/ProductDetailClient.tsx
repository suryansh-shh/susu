"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Globe, Ruler, Share2, Star } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/home/ProductCard";
import { SizeChartModal } from "@/components/product/SizeChartModal";
import { BackButton } from "@/components/ui/BackButton";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/store";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, formatPrice, notify } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "ONE SIZE");
  const [selectedColor, setSelectedColor] = useState(
    product.colorSwatches?.[0]?.name ?? "Default"
  );
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("shipping");

  const handleAdd = () =>
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
      openDrawer: true,
    });

  const handleBuyNow = async () => {
    await addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
      openDrawer: false,
    });
    router.push("/checkout");
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-16">
      {/* Back + Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <BackButton />
        <nav className="text-[11px] uppercase tracking-[0.14em] text-[#908c85] flex items-center gap-2">
          <Link href="/" className="hover:text-[#333738]">Home</Link>
          <span>/</span>
          <Link
            href={`/collections/${product.gender === "women" ? "women" : "men"}`}
            className="hover:text-[#333738]"
          >
            {product.gender === "women" ? "Women" : "Men"}
          </Link>
          <span>/</span>
          <span className="text-[#333738] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {product.images.length > 1 && (
            <div className="flex sm:flex-col gap-3 shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 h-20 bg-[#e8e8e6] rounded-lg overflow-hidden border cursor-pointer",
                    selectedImage === i ? "border-[#333738]" : "border-transparent"
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="relative flex-1 aspect-square bg-[#e8e8e6] rounded-2xl overflow-hidden">
            <Image
              src={product.images[selectedImage] ?? product.images[0]}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-5 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#908c85]">
            {product.vendor}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#333738] uppercase leading-[1.03] mt-2">
            {product.name}
          </h1>
          <p className="text-xl text-[#333738] mt-4 font-medium">
            {formatPrice(product.priceInr)}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "w-3.5 h-3.5",
                  s <= Math.round(product.rating)
                    ? "fill-[#333738] text-[#333738]"
                    : "text-[#c9c4bc]"
                )}
              />
            ))}
            <span className="text-xs text-[#908c85] ml-1">
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Swatches */}
          {product.colorSwatches && product.colorSwatches.length > 1 && (
            <div className="mt-6">
              <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#6b6864] mb-2.5">
                Color — <span className="text-[#333738]">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colorSwatches.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => {
                      setSelectedColor(sw.name);
                      const idx = product.images.indexOf(sw.image);
                      if (idx >= 0) setSelectedImage(idx);
                    }}
                    className={cn(
                      "w-7 h-7 rounded-full border p-0.5 cursor-pointer",
                      selectedColor === sw.name ? "border-[#333738]" : "border-transparent"
                    )}
                    title={sw.name}
                  >
                    <span
                      className="block w-full h-full rounded-full"
                      style={{ backgroundColor: sw.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          <div className="mt-6">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#6b6864]">
                Size
              </span>
              <span className="text-[#d2cec7]">—</span>
              <button
                type="button"
                onClick={() => setSizeChartOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] text-[#333738] underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                Size chart
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={cn(
                    "min-w-[48px] h-11 px-4 text-xs border transition-colors cursor-pointer",
                    selectedSize === sz
                      ? "border-[#333738] bg-[#faf9f6] text-[#333738] font-semibold"
                      : "border-[#e4e2dd] text-[#6b6864] hover:border-[#333738]"
                  )}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="mt-5 space-y-1.5 text-xs text-[#6b6864]">
            <p className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" /> Free worldwide shipping over Rs. 10,000
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#6b8e4e]" /> In stock ({product.stockCount} available) — ready to ship
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-7 space-y-3">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-4 rounded-full border border-[#363c3f] text-[#333738] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#363c3f] hover:text-white transition-colors cursor-pointer"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full py-4 rounded-full bg-[#363c3f] text-white text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#222628] transition-colors cursor-pointer"
            >
              Buy It Now
            </button>
          </div>

          <p className="text-[13.5px] text-[#6b6864] leading-relaxed mt-7">
            {product.description}
          </p>

          <ul className="mt-5 space-y-1.5 text-[13px] text-[#333738] list-disc pl-5">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>

          {/* Accordions */}
          <div className="mt-7 border-t border-[#e4e2dd] divide-y divide-[#e4e2dd]">
            {[
              { id: "shipping", label: "Shipping & Returns", content: product.shippingNote },
              { id: "care", label: "Garment Care", content: product.care },
              { id: "origin", label: "Origin & Craft", content: product.fabricOrigin },
            ].map((acc) => (
              <div key={acc.id}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === acc.id ? null : acc.id)
                  }
                  className="w-full py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#333738] cursor-pointer"
                >
                  <span>{acc.label}</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform",
                      openAccordion === acc.id && "rotate-180"
                    )}
                  />
                </button>
                {openAccordion === acc.id && (
                  <p className="pb-4 text-xs text-[#6b6864] leading-relaxed">
                    {acc.content}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href).catch(() => {});
              notify("Link copied to clipboard");
            }}
            className="mt-5 inline-flex items-center gap-2 text-xs text-[#6b6864] hover:text-[#333738] self-start cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" /> Share this piece
          </button>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 pt-14 border-t border-[#e4e2dd]">
        <h2 className="font-display text-3xl sm:text-4xl text-center text-[#333738] uppercase mb-10">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} showSwatches />
          ))}
        </div>
      </section>

      <SizeChartModal open={sizeChartOpen} onClose={() => setSizeChartOpen(false)} />
    </div>
  );
}
