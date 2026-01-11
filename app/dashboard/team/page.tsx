"use client";

import { useState } from "react";
import { Card } from "@/app/components/ui/Card";
import { Badge } from "@/app/components/ui/Badge";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Select } from "@/app/components/ui/Select";
import { Modal } from "@/app/components/ui/Modal";
import { teamMembers } from "@/app/lib/mock-data";

const roleTone: Record<string, "info" | "neutral" | "warning"> = {
  "Clinic Lead": "info",
  Operations: "neutral",
  "Patient Success": "warning",
  Scheduling: "neutral",
};

export default function TeamPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
            Team
          </p>
          <h3 className="text-2xl font-semibold text-[#1c1b1a]">
            Care team &amp; roles
          </h3>
          <p className="text-sm text-[#6b6760]">
            Assign roles based on clinic coverage and workflows.
          </p>
        </div>
        <Button variant="accent" onClick={() => setOpen(true)}>
          Invite member
        </Button>
      </Card>

      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="flex items-center justify-between rounded-2xl border border-[#eee5d8] bg-[#fbf8f3] p-4"
            >
              <div>
                <p className="text-sm font-semibold text-[#1c1b1a]">
                  {member.name}
                </p>
                <p className="text-xs text-[#6b6760]">{member.status}</p>
              </div>
              <Badge tone={roleTone[member.role]}>{member.role}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Invite a new team member"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="accent">Send invite</Button>
          </>
        }
      >
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Work email
          </label>
          <Input placeholder="name@harborclinic.com" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Role
          </label>
          <Select defaultValue="Manager">
            <option>Clinic Lead</option>
            <option>Manager</option>
            <option>Editor</option>
            <option>Viewer</option>
          </Select>
        </div>
        <div className="rounded-2xl border border-dashed border-[#eadfd2] bg-[#faf6f0] p-4 text-xs text-[#6b6760]">
          Invites are sent instantly and expire after 7 days.
        </div>
      </Modal>
    </div>
  );
}
