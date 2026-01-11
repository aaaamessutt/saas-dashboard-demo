import { cn } from "@/app/lib/utils";
import type { SelectHTMLAttributes } from "react";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full appearance-none rounded-2xl border border-[#ddd4c7] bg-white px-4 py-3 text-sm text-[#1c1b1a] focus:border-[#c86b34] focus:outline-none focus:ring-2 focus:ring-[#c86b34]/20",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
