"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthShell } from "@/app/components/layout/AuthShell";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      setError("Invite required. Ask your clinic lead to add you.");
    }, 1000);
  };

  return (
    <AuthShell
      title="Request access"
      subtitle="Create your workspace profile in seconds."
      footer={
        <span>
          Already have access?{" "}
          <Link href="/login" className="font-semibold text-[#1c1b1a]">
            Sign in
          </Link>
        </span>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Full name
          </label>
          <Input placeholder="Taylor Morgan" required />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Work email
          </label>
          <Input type="email" placeholder="you@harborclinic.com" required />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Password
          </label>
          <Input type="password" placeholder="********" required />
        </div>
        {error ? (
          <div className="rounded-2xl border border-[#f3d0c2] bg-[#fdeee7] px-4 py-3 text-sm text-[#9a3b2a]">
            {error}
          </div>
        ) : null}
        <Button type="submit" loading={loading} className="w-full">
          Create account
        </Button>
        <div className="flex items-center justify-between text-xs text-[#6b6760]">
          <span>Invite-only access</span>
          <span className="font-semibold">SOC2-ready</span>
        </div>
      </form>
    </AuthShell>
  );
}
