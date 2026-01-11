"use client";

import { useState } from "react";
import { Card } from "@/app/components/ui/Card";
import { Button } from "@/app/components/ui/Button";
import { Badge } from "@/app/components/ui/Badge";
import { kpis, timeline } from "@/app/lib/mock-data";

const ranges = ["Monthly", "Quarterly"] as const;

export default function DashboardOverview() {
  const [range, setRange] = useState<(typeof ranges)[number]>("Monthly");

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
                Signals
              </p>
              <h3 className="text-2xl font-semibold text-[#1c1b1a]">
                Booking momentum
              </h3>
              <p className="text-sm text-[#6b6760]">
                Average booking pace across all clinics.
              </p>
            </div>
            <div className="flex rounded-full border border-[#e1d7c9] bg-white p-1">
              {ranges.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRange(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                    range === item
                      ? "bg-[#1c1b1a] text-white"
                      : "text-[#6f685f]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {kpis.map((kpi) => (
              <div
                key={kpi.title}
                className="rounded-2xl border border-[#eee5d8] bg-[#fbf8f3] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
                  {kpi.title}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-2xl font-semibold text-[#1c1b1a]">
                    {kpi.value}
                  </p>
                  <Badge tone="success" className="text-[10px]">
                    {kpi.change}
                  </Badge>
                </div>
                <p className="mt-2 text-xs text-[#8b847b]">{kpi.note}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6b6760]">
              Focus
            </p>
            <h3 className="text-xl font-semibold text-[#1c1b1a]">
              Clinic capacity mix
            </h3>
            <p className="text-sm text-[#6b6760]">
              Most demand sits in mid-day windows.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            {["Morning", "Midday", "Evening"].map((label, index) => (
              <div key={label} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold uppercase text-[#6b6760]">
                  <span>{label}</span>
                  <span>{["32%", "46%", "22%"][index]}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#efe7db]">
                  <div
                    className="h-2 rounded-full bg-[#c86b34]"
                    style={{ width: ["32%", "46%", "22%"][index] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6b6760]">
                Trendline
              </p>
              <h3 className="text-xl font-semibold text-[#1c1b1a]">
                Booking confidence index
              </h3>
            </div>
            <Badge tone="info">Stable</Badge>
          </div>
          <div className="mt-6 grid grid-cols-12 items-end gap-2">
            {timeline.map((value, index) => (
              <div key={value + index} className="flex h-36 items-end">
                <div
                  className="w-full rounded-full bg-gradient-to-t from-[#c86b34] to-[#f3c5a7]"
                  style={{ height: `${value}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-[#8b847b]">
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
          </div>
        </Card>
        <Card className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6b6760]">
              Action
            </p>
            <h3 className="text-xl font-semibold text-[#1c1b1a]">
              Today&apos;s priorities
            </h3>
          </div>
          <ul className="mt-6 space-y-4">
            {[
              "Confirm 5 pending reschedules",
              "Review no-show follow-ups",
              "Verify staffing for Friday",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#c86b34]" />
                <span className="text-sm text-[#4f4a43]">{item}</span>
              </li>
            ))}
          </ul>
          <Button variant="accent" className="mt-6">
            Send update to managers
          </Button>
        </Card>
      </section>
    </div>
  );
}
