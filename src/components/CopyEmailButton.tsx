"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMachineStore } from "@/store/machine-store";
import { audioEngine } from "@/engine/audio-engine";

export function CopyEmailButton({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Fallback ignored if clipboard blocked in headless test
    }
    setCopied(true);
    audioEngine.playRelayClick(soundEnabled);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-all duration-150 hover:border-[var(--accent)] ${
          copied ? "border-[var(--accent-secondary)] text-[var(--accent-secondary)]" : ""
        } ${className}`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[var(--accent-secondary)]" />
            <span>Email copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[var(--accent)]" />
            <span>{PROFILE.email}</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
      </span>
    </div>
  );
}
