import { cn } from "@/app/lib/utils";
import type { HTMLAttributes } from "react";

const variants = {
  neutral: "bg-[#f3eee7] text-[#4f4a43]",
  success: "bg-[#e6f4e8] text-[#1f6e3c]",
  warning: "bg-[#fef1d7] text-[#8a5b1e]",
  danger: "bg-[#fde6df] text-[#9a3b2a]",
  info: "bg-[#e7f1fb] text-[#2a567f]",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: keyof typeof variants;
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variants[tone],
        className
      )}
      {...props}
    />
  );
}
