import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  COLLECTIONS,
  MEN_VISUAL_SUBCATEGORIES,
  WOMEN_VISUAL_SUBCATEGORIES,
} from "@/data/collections";
import { getCollectionBySlug, queryProducts } from "@/lib/catalog";
import { CollectionClient } from "@/components/collection/CollectionClient";
import { BackButton } from "@/components/ui/BackButton";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

async function CollectionContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const products = queryProducts({ collection: slug });
  const visualStrip =
    slug === "men"
      ? MEN_VISUAL_SUBCATEGORIES
      : slug === "women"
        ? WOMEN_VISUAL_SUBCATEGORIES
        : null;

  return (
    <>
      {/* Editorial Collection Hero */}
      <section className="relative h-[320px] sm:h-[380px] overflow-hidden bg-[#2b2622]">
        <Image
          src={collection.heroImage}
          alt={collection.title}
          fill
          priority
          className="object-cover object-[center_14%]"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute top-6 left-5 sm:left-8 lg:left-12 z-20">
          <BackButton variant="light" />
        </div>
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 flex flex-col items-center justify-center text-center text-white">
          <p className="text-[10.5px] uppercase tracking-[0.26em] opacity-90">
            {collection.eyebrow}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-[0.03em] mt-2">
            {collection.title}
          </h1>
          <p className="text-[13.5px] max-w-lg mt-3 opacity-92 leading-relaxed">
            {collection.description}
          </p>
        </div>
      </section>

      {/* Visual Category Quick-Strip for Men & Women */}
      {visualStrip && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {visualStrip.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group block text-center"
              >
                <div className="relative aspect-square bg-[#e8e8e6] rounded-xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="inline-block mt-2.5 text-[10.5px] uppercase tracking-[0.16em] text-[#333738] group-hover:text-[#8b6d55] transition-colors">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CollectionClient
        products={products}
        initialCategory={sp.category ?? "all"}
      />
    </>
  );
}

export default function CollectionPage(props: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-6 py-24 text-center text-sm text-[#908c85]">
          Loading collection...
        </div>
      }
    >
      <CollectionContent
        params={props.params}
        searchParams={props.searchParams}
      />
    </Suspense>
  );
}
