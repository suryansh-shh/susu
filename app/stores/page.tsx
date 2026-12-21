import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { STORES } from "@/data/homepage";
import { PillLink } from "@/components/ui/PillButton";
import { BackButton } from "@/components/ui/BackButton";

export const metadata = {
  title: "Experience Our Stores — SUSU",
};

export default function StoresPage() {
  return (
    <>
      <section className="relative h-[340px] overflow-hidden bg-[#2e2924]">
        <Image
          src="/images/ext-rack.jpg"
          alt="SUSU Flagship Boutiques"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/48" />
        <div className="absolute top-6 left-5 sm:left-8 lg:left-12 z-20">
          <BackButton variant="light" />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <p className="text-[10.5px] uppercase tracking-[0.26em] opacity-90">
            Visit Us
          </p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-[0.03em] mt-2">
            Our Boutiques
          </h1>
          <p className="text-[13.5px] max-w-md mt-3 opacity-92">
            Calm architectural spaces crafted to experience our fabrics, tailoring, and seasonal capsules in person.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-22">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {STORES.map((store) => (
            <article
              key={store.city}
              className="border border-[#e4e2dd] bg-[#faf9f6] p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <h2 className="font-display text-3xl text-[#333738]">
                  {store.city}
                </h2>
                <p className="text-[13px] text-[#6b6864] leading-relaxed">
                  {store.note}
                </p>
                <div className="space-y-2.5 text-xs text-[#333738] pt-2">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#8b6d55]" />
                    <span>{store.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 shrink-0 text-[#8b6d55]" />
                    <span>{store.hours}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#8b6d55]" />
                    <span>{store.phone}</span>
                  </p>
                </div>
              </div>

              <PillLink href="/collections/all" variant="outline" size="sm">
                Browse Store Capsule
              </PillLink>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
