"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Globe,
  Ruler,
  Share2,
  Star,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";
import { SizeChartModal } from "./SizeChartModal";

export function QuickViewModal() {
  const router = useRouter();
  const {
    quickViewProduct: product,
    closeQuickView,
    addToCart,
    formatPrice,
    notify,
  } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "ONE SIZE");
  const [selectedColor, setSelectedColor] = useState(
    product?.colorSwatches?.[0]?.name ?? "Default"
  );
  const [shippingOpen, setShippingOpen] = useState(false);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [prevProductId, setPrevProductId] = useState<string | null>(product?.id ?? null);

  if ((product?.id ?? null) !== prevProductId) {
    setPrevProductId(product?.id ?? null);
    if (product) {
      setSelectedImage(0);
      setSelectedSize(product.sizes[0] ?? "ONE SIZE");
      setSelectedColor(product.colorSwatches?.[0]?.name ?? "Default");
      setShippingOpen(false);
      setQuestionOpen(false);
    }
  }

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const activeImage =
    product.images[selectedImage] ?? product.images[0];

  const handleAdd = async () => {
    await addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
      openDrawer: true,
    });
    closeQuickView();
  };

  const handleBuyNow = async () => {
    await addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
      openDrawer: false,
    });
    closeQuickView();
    router.push("/checkout");
  };

  const handleShare = () => {
    const url = `${window.location.origin}/products/${product.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    notify("Product link copied to clipboard");
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
          onClick={closeQuickView}
        />

        {/* Exact replica of Quick View Modal */}
        <div className="relative bg-white w-full max-w-[1040px] max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-modal-in">
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 p-1.5 text-[#333738] hover:opacity-60 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.4]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-10">
            {/* Left: Thumbnails + Main Studio Image */}
            <div className="md:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
              {product.images.length > 1 && (
                <div className="flex sm:flex-col gap-3 shrink-0">
                  {product.images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      className={cn(
                        "relative w-16 h-16 bg-[#e8e8e6] rounded-lg overflow-hidden border transition-colors cursor-pointer",
                        selectedImage === idx
                          ? "border-[#333738]"
                          : "border-transparent hover:border-[#c9c4bc]"
                      )}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="relative flex-1 aspect-square bg-[#e8e8e6] rounded-xl overflow-hidden">
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right: Product Meta, Size Picker, Ratings, Dual Pill CTAs, Specs & Accordions */}
            <div className="md:col-span-6 flex flex-col">
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#908c85]">
                {product.vendor}
              </p>

              <h2 className="font-display text-3xl sm:text-[38px] leading-[1.06] text-[#333738] uppercase mt-2">
                {product.name}
              </h2>

              <p className="text-[15px] text-[#333738] mt-3 font-medium">
                {formatPrice(product.priceInr)}
              </p>

              {/* Color Swatches if present */}
              {product.colorSwatches && product.colorSwatches.length > 1 && (
                <div className="mt-5">
                  <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#6b6864] mb-2">
                    Color — <span className="text-[#333738]">{selectedColor}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {product.colorSwatches.map((swatch) => (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => {
                          setSelectedColor(swatch.name);
                          const matchIdx = product.images.findIndex((i) => i === swatch.image);
                          if (matchIdx >= 0) setSelectedImage(matchIdx);
                        }}
                        title={swatch.name}
                        className={cn(
                          "w-6 h-6 rounded-full border p-0.5 cursor-pointer transition-all",
                          selectedColor === swatch.name
                            ? "border-[#333738]"
                            : "border-transparent hover:border-[#b5afa6]"
                        )}
                      >
                        <span
                          className="block w-full h-full rounded-full"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Picker + Size Chart link */}
              <div className="mt-5">
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#6b6864]">
                    Size
                  </span>
                  <span className="text-[#d2cec7]">—</span>
                  <button
                    type="button"
                    onClick={() => setSizeChartOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#333738] underline underline-offset-4 hover:text-[#8b6d55] cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 stroke-[1.4]" />
                    Size chart
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-[44px] h-10 px-3 text-[11.5px] tracking-[0.06em] border transition-colors cursor-pointer",
                        selectedSize === size
                          ? "border-[#333738] text-[#333738] font-semibold bg-[#faf9f6]"
                          : "border-[#e4e2dd] text-[#6b6864] hover:border-[#333738]/60"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-1.5 mt-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={cn(
                      "w-3.5 h-3.5",
                      star <= Math.round(product.rating)
                        ? "fill-[#333738] text-[#333738]"
                        : "text-[#c9c4bc]"
                    )}
                  />
                ))}
                <span className="text-[11px] text-[#908c85] ml-1">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Shipping & Stock badges */}
              <div className="mt-4 space-y-1.5 text-[12px] text-[#6b6864]">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 stroke-[1.4]" />
                  <span>Free worldwide shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#6b8e4e] inline-block ml-0.5 mr-0.5" />
                  <span>In stock, ready to ship</span>
                </div>
              </div>

              {/* Dual Full-Width Pill Buttons (Exact video match!) */}
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full py-3.5 rounded-full border border-[#363c3f] text-[#333738] text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#363c3f] hover:text-white transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-3.5 rounded-full bg-[#363c3f] text-white text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#222628] transition-colors cursor-pointer"
                >
                  Buy It Now
                </button>
              </div>

              {/* Short Description & Specs */}
              <p className="text-[12.5px] italic text-[#6b6864] mt-6 leading-relaxed">
                {product.shortDescription}
              </p>

              <ul className="mt-4 space-y-1.5 text-[12.5px] text-[#333738] list-disc pl-5">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>

              {/* Accordions matching frame 29 */}
              <div className="mt-6 border-t border-[#e4e2dd] divide-y divide-[#e4e2dd]">
                <div>
                  <button
                    type="button"
                    onClick={() => setShippingOpen((o) => !o)}
                    className="w-full py-3.5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-[#333738] cursor-pointer"
                  >
                    <span>Shipping Information</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 stroke-[1.4] transition-transform",
                        shippingOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {shippingOpen && (
                    <p className="pb-4 text-xs text-[#6b6864] leading-relaxed">
                      {product.shippingNote} Fabric origin: {product.fabricOrigin}.
                    </p>
                  )}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setQuestionOpen((o) => !o)}
                    className="w-full py-3.5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-[#333738] cursor-pointer"
                  >
                    <span>Ask a Question</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 stroke-[1.4] transition-transform",
                        questionOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {questionOpen && (
                    <p className="pb-4 text-xs text-[#6b6864] leading-relaxed">
                      Our stylists at Kala Ghoda respond within 2 hours at{" "}
                      <span className="text-[#333738]">concierge@susuatelier.com</span>.
                    </p>
                  )}
                </div>
              </div>

              {/* Footer Share + Full Details */}
              <div className="mt-5 flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 text-[11px] text-[#6b6864] hover:text-[#333738] cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={closeQuickView}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#333738] underline underline-offset-4 hover:text-[#8b6d55]"
                >
                  View Full Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SizeChartModal open={sizeChartOpen} onClose={() => setSizeChartOpen(false)} />
    </>
  );
}
