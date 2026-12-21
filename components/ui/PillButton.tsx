import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "dark" | "outline" | "light" | "outline-light";

interface CommonProps {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  dark: "bg-[#363c3f] text-white border border-[#363c3f] hover:bg-[#222628] hover:border-[#222628]",
  outline:
    "bg-transparent text-[#333738] border border-[#363c3f]/75 hover:bg-[#363c3f] hover:text-white",
  light: "bg-white text-[#333738] border border-white hover:bg-[#f2f0ec]",
  "outline-light":
    "bg-transparent text-white border border-white/80 hover:bg-white hover:text-[#333738]",
};

const SIZE_CLASSES = {
  sm: "px-5 py-2 text-[10px] tracking-[0.18em]",
  md: "px-6 py-2.5 text-[10.5px] tracking-[0.18em]",
  lg: "px-8 py-3.5 text-[11px] tracking-[0.2em]",
};

export function PillLink({
  href,
  variant = "dark",
  size = "md",
  className,
  children,
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full uppercase font-medium transition-colors duration-200 whitespace-nowrap",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function PillButton({
  variant = "dark",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center rounded-full uppercase font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </button>
  );
}
