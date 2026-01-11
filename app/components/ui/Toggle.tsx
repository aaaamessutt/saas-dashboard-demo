"use client";

import { cn } from "@/app/lib/utils";

type ToggleProps = {
  enabled: boolean;
  onChange: (value: boolean) => void;
  label?: string;
};

export function Toggle({ enabled, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className="flex items-center justify-between gap-4 rounded-2xl border border-[#e3dacd] bg-white px-4 py-3 text-left"
    >
      <span className="text-sm font-medium text-[#1c1b1a]">{label}</span>
      <span
        className={cn(
          "relative h-6 w-11 rounded-full transition",
          enabled ? "bg-[#1c1b1a]" : "bg-[#d9d0c4]"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition",
            enabled ? "left-5" : "left-0.5"
          )}
        />
      </span>
    </button>
  );
}
