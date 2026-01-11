import { cn } from "@/app/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[#e5ddd2] bg-white/90 p-6 shadow-[0_18px_50px_-45px_rgba(31,27,25,0.45)]",
        className
      )}
      {...props}
    />
  );
}
