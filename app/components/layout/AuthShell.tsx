import type { ReactNode } from "react";
import Link from "next/link";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10">
      <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#f3c5a7] opacity-60 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 translate-x-1/4 translate-y-1/4 rounded-full bg-[#f7e8db] opacity-90 blur-3xl" />
      <div className="relative w-full max-w-md rounded-[32px] border border-[#e7ded1] bg-white/90 p-8 shadow-[0_30px_80px_-60px_rgba(28,27,26,0.8)]">
        <div className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
            Harbor Ops
          </p>
          <h1 className="text-3xl font-semibold text-[#1c1b1a]">{title}</h1>
          <p className="text-sm text-[#6b6760]">{subtitle}</p>
        </div>
        {children}
        <div className="mt-6 text-sm text-[#6b6760]">{footer}</div>
        <div className="mt-6 rounded-2xl border border-dashed border-[#eadfd2] bg-[#faf6f0] px-4 py-3 text-xs text-[#6b6760]">
          Need access? Ask your clinic lead to invite you.
        </div>
        <div className="mt-6 text-xs text-[#6b6760]">
          <Link href="/dashboard" className="font-semibold text-[#1c1b1a]">
            Go to dashboard demo
          </Link>
        </div>
      </div>
    </div>
  );
}
