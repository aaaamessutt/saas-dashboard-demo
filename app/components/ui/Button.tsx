"use client";

import { cn } from "@/app/lib/utils";
import type { ButtonHTMLAttributes } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]/20 disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-[#1c1b1a] text-white hover:bg-[#2c2a28] shadow-[0_8px_20px_-12px_rgba(28,27,26,0.7)]",
  ghost: "bg-transparent text-[#1c1b1a] hover:bg-[#f1ebe1]",
  outline:
    "border border-[#d6cec2] text-[#1c1b1a] hover:bg-[#f7f2ea]",
  accent:
    "bg-[#c86b34] text-white hover:bg-[#b35e2b] shadow-[0_8px_20px_-12px_rgba(200,107,52,0.7)]",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  loading?: boolean;
};

export function Button({
  className,
  variant = "primary",
  loading,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Loading
        </span>
      ) : (
        children
      )}
    </button>
  );
}
