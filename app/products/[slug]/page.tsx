import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  return <ProductDetailClient product={product} related={related} />;
}

export default function ProductPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-6 py-24 text-center text-sm text-[#908c85]">
          Loading product...
        </div>
      }
    >
      <ProductContent params={props.params} />
    </Suspense>
  );
}
