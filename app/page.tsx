import {
  getAllProducts,
  queryProducts,
} from "@/lib/catalog";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ProductGridSection } from "@/components/home/ProductGridSection";
import { MenWomenShowcase } from "@/components/home/MenWomenShowcase";
import {
  CategoryGrid,
  FullBleedEditorial,
  LookbookMosaic,
  ProductSpotlight,
  SplitBannerGridOne,
  SplitBannerGridTwo,
  StoreExperienceBanner,
  WildwoodFeature,
} from "@/components/home/HomeEditorialSections";
import { ShopTheLook } from "@/components/home/ShopTheLook";

export default function HomePage() {
  const allProducts = getAllProducts();
  const mensProducts = queryProducts({ collection: "men" });
  const womensProducts = queryProducts({ collection: "women" });
  const newArrivals = queryProducts({ collection: "new-arrivals" });
  const bestSellerApparel = queryProducts({ collection: "best-sellers" });
  const spotlightDress =
    allProducts.find((p) => p.slug === "terracotta-drape-midi-dress") ??
    allProducts[0];
  const navySpotlight =
    allProducts.find((p) => p.slug === "camping-hoodie-cross-stitch-quilt-navy") ??
    allProducts[0];

  return (
    <>
      {/* 1. Full-bleed Video Hero Carousel */}
      <HeroCarousel />

      {/* 2. Men's Wear & Women's Wear Product Cards with Show More */}
      <MenWomenShowcase
        mensProducts={mensProducts}
        womensProducts={womensProducts}
      />

      {/* 3. New Arrivals — Mini-Hero + Expandable Grid */}
      <ProductGridSection
        eyebrow="Just Landed"
        title="New Arrivals"
        subtitle="Seasonal drops across oversized streetwear, casual shirts, western silhouettes, and everyday essentials."
        bannerImage="/images/women-western-dress.jpg"
        bannerPosition="center 20%"
        products={newArrivals}
        showSwatches={true}
      />

      {/* 4. Full-bleed Streetwear Editorial Banner */}
      <FullBleedEditorial spotlightProduct={spotlightDress} />

      {/* 5. 2-Column Split Grid: Kurti Suits & Premium Flannel */}
      <SplitBannerGridOne />

      {/* 6. Shop By Category: T-Shirts, Jackets, Hoodies */}
      <CategoryGrid />

      {/* 7. 2-Column Split Grid: The Original (Men) & Crafted Quality (Women) */}
      <SplitBannerGridTwo />

      {/* 8. Store Experience Full-width Strip */}
      <StoreExperienceBanner />

      {/* 9. Interactive Shop The Look Hotspots */}
      <ShopTheLook products={allProducts} />

      {/* 11. Wildwood Essentials Feature Story */}
      <WildwoodFeature />

      {/* 12. Best Sellers — Mini-Hero + Expandable Grid */}
      <ProductGridSection
        eyebrow="Iconic Staples"
        title="Best Sellers"
        subtitle="Signature silhouettes chosen season after season for unmatched weight, drape, and craftsmanship."
        bannerImage="/images/look-men-olive.jpg"
        bannerPosition="center 20%"
        products={bestSellerApparel}
        showSwatches={true}
      />

      {/* 13. 6-Tile Editorial Lookbook Mosaic */}
      <LookbookMosaic />

      {/* 14. Featured Product Spotlight */}
      <ProductSpotlight product={navySpotlight} />
    </>
  );
}
