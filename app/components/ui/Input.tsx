import { cn } from "@/app/lib/utils";
import type { InputHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border border-[#ddd4c7] bg-white px-4 py-3 text-sm text-[#1c1b1a] placeholder:text-[#9b9387] focus:border-[#c86b34] focus:outline-none focus:ring-2 focus:ring-[#c86b34]/20",
        className
      )}
      {...props}
    />
  );
}
