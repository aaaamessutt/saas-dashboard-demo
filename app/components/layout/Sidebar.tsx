"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/app/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/appointments", label: "Appointments" },
  { href: "/dashboard/team", label: "Team" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col gap-6 rounded-[32px] border border-[#e6ddd1] bg-white/80 p-6 shadow-[0_20px_50px_-40px_rgba(30,27,25,0.6)]">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
          Harbor Ops
        </p>
        <h1 className="text-2xl font-semibold text-[#1c1b1a]">Admin Console</h1>
        <p className="text-sm text-[#6b6760]">
          Keep clinic operations on track with daily signal checks.
        </p>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                active
                  ? "bg-[#1c1b1a] text-white"
                  : "text-[#4f4a43] hover:bg-[#f5efe5]"
              )}
            >
              <span>{item.label}</span>
              <span className="text-xs font-medium text-white/70">
                {active ? "Viewing" : "Open"}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl border border-dashed border-[#e4ded5] bg-[#faf7f2] p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
          Next sync
        </p>
        <p className="mt-2 text-sm font-semibold text-[#1c1b1a]">
          3:30 PM - Patient flow review
        </p>
      </div>
    </aside>
  );
}
