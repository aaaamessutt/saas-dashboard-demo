import type { ReactNode } from "react";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { Topbar } from "@/app/components/layout/Topbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen px-4 pb-10 pt-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="flex flex-col gap-6">
          <Topbar />
          <main className="space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
