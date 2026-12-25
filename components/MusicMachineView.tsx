"use client";

import { useMemo, useState } from "react";
import { buildMusicMarkdownSpec, profile } from "@/data/profile";

export default function MusicMachineView() {
  const [copied, setCopied] = useState(false);
  const spec = useMemo(() => buildMusicMarkdownSpec(), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(spec);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-5 pb-16 pt-24 font-mono sm:px-8 sm:pt-28">
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-accent/25 bg-accent/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[11px] font-medium tracking-[0.06em] text-accent">
            Audio Catalog Spec
          </div>
          <p className="mt-1 text-xs text-secondary">
            {profile.music.title} · {profile.music.tracks.length} tracks
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="self-start rounded-md bg-accent px-3 py-1.5 text-[11px] font-medium text-[#0b0b13] transition-opacity hover:opacity-90 sm:self-auto cursor-pointer"
        >
          {copied ? "Copied ✓" : "Copy Catalog"}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#08080f]">
        <div className="border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-[11px] text-ink">
          music_catalog.md
        </div>
        <pre className="overflow-x-auto p-6 text-[12px] leading-[1.72] text-secondary select-all whitespace-pre-wrap sm:text-[13px]">
          <code>{spec}</code>
        </pre>
      </div>
    </main>
  );
}
