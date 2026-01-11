"use client";

import { useState } from "react";
import { Card } from "@/app/components/ui/Card";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { Select } from "@/app/components/ui/Select";
import { Toggle } from "@/app/components/ui/Toggle";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [smsUpdates, setSmsUpdates] = useState(false);
  const [digest, setDigest] = useState(true);

  const handleSave = () => {
    setSaving(true);
    setSaved(false);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 900);
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c86b34]">
            Settings
          </p>
          <h3 className="text-2xl font-semibold text-[#1c1b1a]">
            Clinic configuration
          </h3>
          <p className="text-sm text-[#6b6760]">
            Control how staff receive updates and reminders.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {saved ? (
            <span className="rounded-full bg-[#e6f4e8] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#1f6e3c]">
              Saved
            </span>
          ) : null}
          <Button variant="accent" onClick={handleSave} loading={saving}>
            Save changes
          </Button>
        </div>
      </Card>

      <Card className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
              Company name
            </label>
            <Input defaultValue="Harbor Clinic Network" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
              Primary time zone
            </label>
            <Select defaultValue="America/New_York">
              <option value="America/New_York">Eastern (New York)</option>
              <option value="America/Chicago">Central (Chicago)</option>
              <option value="America/Denver">Mountain (Denver)</option>
              <option value="America/Los_Angeles">Pacific (Los Angeles)</option>
            </Select>
          </div>
          <div className="rounded-2xl border border-dashed border-[#e4ded5] bg-[#faf6f0] p-4 text-sm text-[#6b6760]">
            Updates will follow the primary time zone for reminder sequences.
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6b6760]">
            Notifications
          </p>
          <Toggle
            enabled={emailUpdates}
            onChange={setEmailUpdates}
            label="Email schedule summaries"
          />
          <Toggle
            enabled={smsUpdates}
            onChange={setSmsUpdates}
            label="SMS alerts for last-minute changes"
          />
          <Toggle
            enabled={digest}
            onChange={setDigest}
            label="Weekly performance digest"
          />
        </div>
      </Card>
    </div>
  );
}
