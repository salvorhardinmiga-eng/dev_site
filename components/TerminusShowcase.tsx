"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";
import { EASE_CINEMATIC, Reveal, SpotlightCard } from "./MotionPrimitives";

export default function TerminusShowcase() {
  const f = profile.featured;
  const [cmdId, setCmdId] = useState(f.quickstarts[0].id);
  const [copied, setCopied] = useState(false);

  const active = f.quickstarts.find((q) => q.id === cmdId) ?? f.quickstarts[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="terminus" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SpotlightCard className="rounded-2xl">
            {/* Full-width cinematic horizon banner (Compact Intelligence staging) */}
            <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:h-80">
              <Image
                src={profile.images.terminusHorizon}
                alt="Terminus 1 horizon artwork"
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Seamless vignette fade into dark card body */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080f] via-[#08080f]/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080f]/70 via-transparent to-[#08080f]/40"
              />

              {/* Subtle floating plate label */}
              <div className="absolute left-6 top-5 flex items-center gap-2.5 sm:left-8 sm:top-6">
                <Image
                  src={profile.images.ciMark}
                  alt="Compact Intelligence"
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain opacity-95"
                />
                <span className="font-mono text-[11px] tracking-[0.06em] text-ink/85">
                  {f.org} · {f.date}
                </span>
              </div>

              {/* Anchored title over lower horizon */}
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 sm:bottom-6 sm:left-8 sm:right-8">
                <div>
                  <h2 className="font-heading text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
                    {f.title}
                  </h2>
                  <p className="mt-1 font-heading text-base text-secondary sm:text-lg">
                    {f.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.05em]">
                  {f.links.slice(0, 2).map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        link.primary
                          ? "border-b border-accent pb-0.5 text-white transition-colors hover:border-white hover:text-accent"
                          : "text-ink/80 transition-colors hover:text-white"
                      }
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Lean lower body */}
            <div className="grid grid-cols-1 gap-7 bg-[#08080f]/80 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="max-w-lg text-[15px] leading-[1.65] text-secondary">
                  {f.description}
                </p>

                <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.07] pt-4">
                  {f.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="font-mono text-[10px] tracking-[0.04em] text-muted">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 tabular-nums font-mono text-[12px] text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.04em] text-muted">
                  {f.links.slice(2).map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-white/[0.09] bg-[#05050a]">
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-1.5">
                    <div
                      role="tablist"
                      aria-label="Run Terminus 1 locally"
                      className="relative flex items-center gap-0.5"
                    >
                      {f.quickstarts.map((q) => {
                        const isActive = cmdId === q.id;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => {
                              setCmdId(q.id);
                              setCopied(false);
                            }}
                            className={`relative z-10 rounded px-2.5 py-1 font-mono text-[10.5px] tracking-[0.04em] transition-colors cursor-pointer ${
                              isActive ? "text-ink" : "text-muted hover:text-ink"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="terminus-cmd-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 32,
                                }}
                                className="absolute inset-0 -z-10 rounded bg-white/[0.1]"
                              />
                            )}
                            {q.label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-mono text-[10.5px] tracking-[0.04em] text-muted transition-colors hover:text-accent cursor-pointer"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <div className="relative min-h-[52px] overflow-x-auto px-4 py-3.5">
                    <AnimatePresence mode="wait">
                      <motion.pre
                        key={active.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE_CINEMATIC }}
                        className="font-mono text-[11.5px] leading-relaxed text-ink/90"
                      >
                        <code>
                          <span className="select-none text-accent">$ </span>
                          {active.command}
                        </code>
                      </motion.pre>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
