"use client";

import { useMemo, useState } from "react";
import { Card } from "@/app/components/ui/Card";
import { Badge } from "@/app/components/ui/Badge";
import { Button } from "@/app/components/ui/Button";
import { appointmentData } from "@/app/lib/mock-data";

const filters = ["All", "Confirmed", "Rescheduled", "No-show"] as const;

const statusTone: Record<string, "success" | "warning" | "danger"> = {
  Confirmed: "success",
  Rescheduled: "warning",
  "No-show": "danger",
};

export default function AppointmentsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    if (filter === "All") return appointmentData;
    return appointmentData.filter((row) => row.status === filter);
  }, [filter]);

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
            Appointments
          </p>
          <h3 className="text-2xl font-semibold text-[#1c1b1a]">
            Today&apos;s clinic flow
          </h3>
          <p className="text-sm text-[#6b6760]">
            Keep an eye on reschedules before lunch.
          </p>
        </div>
        <Button variant="outline">Download roster</Button>
      </Card>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                  filter === item
                    ? "border-[#1c1b1a] bg-[#1c1b1a] text-white"
                    : "border-[#e4ded5] text-[#6f685f] hover:bg-[#f6f1e8]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#6f685f]">
            {rows.length} results
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#e4ded5] bg-[#faf6f0] p-10 text-center">
            <p className="text-sm font-semibold text-[#1c1b1a]">
              No appointments match this filter.
            </p>
            <p className="mt-2 text-sm text-[#6b6760]">
              Try another status or clear the filter to see full schedule.
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#eee5d8]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#fbf8f3] text-xs uppercase tracking-widest text-[#6f685f]">
                <tr>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee5d8] bg-white">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#fcfaf7]">
                    <td className="px-4 py-4 font-semibold text-[#1c1b1a]">
                      {row.client}
                    </td>
                    <td className="px-4 py-4 text-[#4f4a43]">{row.date}</td>
                    <td className="px-4 py-4">
                      <Badge tone={statusTone[row.status]}>{row.status}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs font-semibold uppercase tracking-widest text-[#6f685f]">
                      {row.id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
