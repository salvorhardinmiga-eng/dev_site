"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/profile";
import { EASE_CINEMATIC, Reveal, SpotlightCard } from "./MotionPrimitives";
import RoutingSchematic from "./RoutingSchematic";

export default function PublicationsSection() {
  const [openBib, setOpenBib] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="publications" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-8 flex items-baseline justify-between border-b border-white/[0.08] pb-4">
          <h2 className="font-heading text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
            Publications
          </h2>
          <span className="font-mono text-[10.5px] tracking-[0.06em] text-muted">
            Quantum
          </span>
        </Reveal>

        <div className="space-y-5">
          {profile.publications.map((pub, idx) => {
            const isBibOpen = openBib === pub.id;
            const isPra = pub.id === "pra-2026-routing";

            return (
              <Reveal key={pub.id} delay={idx * 0.08}>
                <SpotlightCard className="rounded-2xl">
                  <div className="bg-[#08080f]/70 p-6 sm:p-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                      <div className={isPra ? "lg:col-span-8" : "lg:col-span-12"}>
                        <div className="mb-2 font-mono text-[10.5px] tracking-[0.05em] text-accent">
                          {isPra ? `${pub.kind} · ${pub.identifier}` : pub.kind}
                        </div>
                        <h3 className="font-heading text-2xl font-medium tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                          {pub.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-muted">
                          {pub.authors.split("Varun Daiya").map((part, i, arr) => (
                            <span key={i}>
                              {part}
                              {i < arr.length - 1 && (
                                <span className="font-medium text-ink">
                                  Varun Daiya
                                </span>
                              )}
                            </span>
                          ))}
                          <span className="mx-2 text-white/15">·</span>
                          <span className="font-mono text-[11px]">{pub.venue}</span>
                        </p>

                        <p className="mt-3 max-w-xl text-[14.5px] leading-[1.6] text-secondary">
                          {pub.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.05em]">
                          {pub.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-ink transition-colors hover:text-accent"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                          <button
                            type="button"
                            onClick={() => setOpenBib(isBibOpen ? null : pub.id)}
                            aria-expanded={isBibOpen}
                            className="text-muted transition-colors hover:text-accent cursor-pointer"
                          >
                            {isBibOpen ? "− BibTeX" : "+ BibTeX"}
                          </button>
                        </div>
                      </div>

                      {isPra && (
                        <div className="lg:col-span-4">
                          <RoutingSchematic />
                        </div>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isBibOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 overflow-hidden rounded-lg border border-white/[0.08] bg-[#05050a]">
                            <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-muted">
                              <span>DOI {pub.doi}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(pub.id, pub.bibtex)}
                                className="transition-colors hover:text-accent cursor-pointer"
                              >
                                {copiedId === pub.id ? "Copied" : "Copy"}
                              </button>
                            </div>
                            <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-secondary">
                              <code>{pub.bibtex}</code>
                            </pre>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
