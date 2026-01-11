"use client";

import { cn } from "@/app/lib/utils";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Modal({ open, onClose, title, children, footer }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6">
      <div className="w-full max-w-lg rounded-3xl border border-[#eadfd2] bg-white p-6 shadow-[0_25px_70px_-40px_rgba(28,27,26,0.8)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c86b34]">
              Invite
            </p>
            <h3 className="text-xl font-semibold text-[#1c1b1a]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={cn(
              "rounded-full border border-[#eadfd2] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#6f685f]",
              "hover:bg-[#f7f2ea]"
            )}
          >
            Close
          </button>
        </div>
        <div className="mt-6 space-y-4">{children}</div>
        {footer ? <div className="mt-6 flex gap-3">{footer}</div> : null}
      </div>
    </div>
  );
}
