"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ANNOUNCEMENTS } from "@/data/homepage";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="sticky top-0 z-50 h-8 w-full bg-[#8b6d55] text-white flex items-center justify-center px-3 sm:px-10">
      <button
        type="button"
        aria-label="Previous announcement"
        onClick={() =>
          setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
        }
        className="hidden sm:flex items-center justify-center absolute left-4 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
      >
        <ChevronLeft className="w-3.5 h-3.5 stroke-[1.5]" />
      </button>

      <p className="text-[9px] sm:text-[10px] tracking-[0.07em] sm:tracking-[0.14em] uppercase font-medium text-center truncate">
        {ANNOUNCEMENTS[index]}
      </p>

      <button
        type="button"
        aria-label="Next announcement"
        onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
        className="hidden sm:flex items-center justify-center absolute right-4 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
      >
        <ChevronRight className="w-3.5 h-3.5 stroke-[1.5]" />
      </button>
    </div>
  );
}
