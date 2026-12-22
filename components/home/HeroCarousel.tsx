"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/homepage";
import { PillLink } from "@/components/ui/PillButton";
import { cn } from "@/lib/utils";

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8500);
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative w-full h-[74vh] min-h-[500px] sm:h-[82vh] sm:min-h-[580px] max-h-[880px] overflow-hidden bg-[#2b2622]">
      {HERO_SLIDES.map((item, idx) => (
        <div
          key={item.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out",
            idx === active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          )}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src={item.video} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/26 to-black/50" />
        </div>
      ))}

      {/* Centered Editorial Copy with Staggered Entrance Animation */}
      <div
        key={slide.id}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-5 sm:px-8 pt-14 sm:pt-16"
      >
        <p className="animate-fade-up text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-medium opacity-95">
          {slide.eyebrow}
        </p>

        <h1
          className="animate-fade-up font-display text-[42px] sm:text-[66px] md:text-[86px] leading-[0.95] tracking-[0.02em] uppercase mt-2.5 drop-shadow-[0_2px_20px_rgba(0,0,0,0.32)]"
          style={{ animationDelay: "90ms" }}
        >
          {slide.title}
        </h1>

        <p
          className="animate-fade-up text-[13px] sm:text-[15px] font-normal tracking-[0.02em] mt-3 sm:mt-3.5 max-w-xs sm:max-w-md opacity-95"
          style={{ animationDelay: "180ms" }}
        >
          {slide.subtitle}
        </p>

        <div
          className="animate-fade-up mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "260ms" }}
        >
          <PillLink
            href={slide.primaryCta.href}
            variant="dark"
            size="md"
            className="bg-[#363c3f]/95 hover:bg-[#1e2122] border-transparent px-6 sm:px-7 min-h-[44px]"
          >
            {slide.primaryCta.label}
          </PillLink>

          {slide.secondaryCta && (
            <PillLink
              href={slide.secondaryCta.href}
              variant="dark"
              size="md"
              className="bg-[#363c3f]/90 hover:bg-[#1e2122] border-transparent px-6 sm:px-7 min-h-[44px]"
            >
              {slide.secondaryCta.label}
            </PillLink>
          )}
        </div>
      </div>

      {/* Subtle Carousel Arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 stroke-[1.4]" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 stroke-[1.4]" />
      </button>

      {/* Bottom Dots */}
      <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setActive(idx)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
              idx === active ? "w-7 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
            )}
          />
        ))}
      </div>
    </section>
  );
}
