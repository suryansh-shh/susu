"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
  variant?: "dark" | "light";
  className?: string;
}

export function BackButton({
  fallbackHref = "/",
  label = "Back",
  variant = "dark",
  className,
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10.5px] uppercase tracking-[0.18em] border transition-colors duration-200 cursor-pointer",
        variant === "light"
          ? "border-white/45 bg-black/20 backdrop-blur-[2px] text-white hover:bg-white hover:text-[#333738]"
          : "border-[#e4e2dd] bg-white text-[#333738] hover:border-[#333738] hover:bg-[#faf9f6]",
        className
      )}
    >
      <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:-translate-x-0.5" />
      <span>{label}</span>
    </button>
  );
}
