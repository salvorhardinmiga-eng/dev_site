"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  buildJsonLdObject,
  buildMarkdownSpec,
  buildPlainTextSpec,
  profile,
} from "@/data/profile";

type Format = "markdown" | "json" | "text";

export default function MachineView() {
  const [format, setFormat] = useState<Format>("markdown");
  const [copied, setCopied] = useState(false);

  const outputs = useMemo(
    () => ({
      markdown: buildMarkdownSpec(),
      json: JSON.stringify(buildJsonLdObject(), null, 2),
      text: buildPlainTextSpec(),
    }),
    []
  );

  const content = outputs[format];
  const bytes = new TextEncoder().encode(content).length;
  const approxTokens = Math.round(content.length / 4);
  const ext = format === "json" ? "jsonld" : format === "text" ? "txt" : "md";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-5 pb-16 pt-24 font-mono sm:px-8 sm:pt-28">
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-accent/25 bg-accent/[0.06] p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[11px] font-medium tracking-[0.06em] text-accent">
            Machine Mode
          </div>
          <p className="mt-1 text-xs text-secondary">
            Structured transcript · {profile.updated}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] text-secondary transition-colors hover:border-accent/50 hover:text-ink"
          >
            /llms.txt ↗
          </a>
          <a
            href="/llms-full.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] text-secondary transition-colors hover:border-accent/50 hover:text-ink"
          >
            /llms-full.txt ↗
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md bg-accent px-3 py-1.5 text-[11px] font-medium text-[#0b0b13] transition-opacity hover:opacity-90 cursor-pointer"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#08080f]/95 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-[11px]">
          <div className="flex items-center gap-3 text-muted">
            <span className="text-ink">varundaiya.{ext}</span>
            <span className="tabular-nums">
              {(bytes / 1024).toFixed(1)} KB · ~{approxTokens.toLocaleString()} tok
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Output format"
            className="relative flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-black/40 p-0.5"
          >
            {(
              [
                { id: "markdown", label: "Markdown" },
                { id: "json", label: "JSON-LD" },
                { id: "text", label: "Plain Text" },
              ] as const
            ).map((tab) => {
              const active = format === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFormat(tab.id);
                    setCopied(false);
                  }}
                  className={`relative z-10 rounded px-2.5 py-0.5 text-[10.5px] tracking-[0.04em] transition-colors cursor-pointer ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="machine-format-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded bg-white/[0.12]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <pre className="overflow-x-auto p-6 text-[12px] leading-[1.72] text-secondary select-all whitespace-pre-wrap sm:text-[13px]">
          <code>{content}</code>
        </pre>
      </div>
    </main>
  );
}
