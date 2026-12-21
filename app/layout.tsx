import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchDrawer } from "@/components/layout/SearchDrawer";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SUSU — Elevated Comfort Wear & Luxury Apparel",
  description:
    "Discover SUSU's curated full-stack fashion house featuring timeless Men's & Women's knitwear, structured outerwear, heritage flannel, and everyday essentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#333738]">
        <StoreProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <SearchDrawer />
          <QuickViewModal />
        </StoreProvider>
      </body>
    </html>
  );
}
