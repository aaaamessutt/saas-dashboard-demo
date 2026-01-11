"use client";

import { Button } from "@/app/components/ui/Button";

export function Topbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-[#e6ddd1] bg-white/80 px-6 py-4 shadow-[0_18px_45px_-40px_rgba(30,27,25,0.5)]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6f685f]">
          Tuesday, 18 Mar
        </p>
        <h2 className="text-xl font-semibold text-[#1c1b1a]">
          Morning readiness pulse
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="rounded-full border border-[#e6ddd1] bg-white px-3 py-2 text-xs font-semibold text-[#6f685f]">
          6 locations - 24 team members
        </div>
        <Button variant="outline">Export report</Button>
      </div>
    </header>
  );
}
