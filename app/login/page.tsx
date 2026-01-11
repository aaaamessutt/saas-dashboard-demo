"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthShell } from "@/app/components/layout/AuthShell";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      setError("That email or password does not match our records.");
    }, 900);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to review today's clinic flow."
      footer={
        <span>
          New here?{" "}
          <Link href="/register" className="font-semibold text-[#1c1b1a]">
            Create an account
          </Link>
        </span>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Email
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
          Sign in
        </Button>
        <div className="flex items-center justify-between text-xs text-[#6b6760]">
          <span>Last updated 2 hours ago</span>
          <span className="font-semibold">SSO not required</span>
        </div>
      </form>
    </AuthShell>
  );
}
