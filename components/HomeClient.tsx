"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/profile";
import { useMode } from "./ModeContext";
import MachineView from "./MachineView";
import TerminusShowcase from "./TerminusShowcase";
import PublicationsSection from "./PublicationsSection";
import ProjectLedger from "./ProjectLedger";
import {
  EASE_CINEMATIC,
  ParallaxPlate,
  Reveal,
  SpotlightCard,
} from "./MotionPrimitives";

export default function HomeClient() {
  const { mode } = useMode();
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Fallback via mailto
    }
  };

  return (
    <AnimatePresence mode="wait">
      {mode === "machine" ? (
        <motion.div
          key="machine"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
          className="flex-1"
        >
          <MachineView />
        </motion.div>
      ) : (
        <motion.main
          key="human"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
          className="flex-1"
        >
          {/* Full-Bleed Cosmic Hero Plate (seamless edge-to-edge under floating header) */}
          <section className="relative flex min-h-[88vh] w-full items-end overflow-hidden border-b border-white/[0.06] sm:min-h-[92vh]">
            <ParallaxPlate
              src={profile.images.hero}
              alt="Cosmic research artwork"
              priority
              positioned
              offset={52}
              className="absolute inset-0 h-full w-full"
              imgClassName="opacity-62 saturate-[0.92]"
            >
              {/* Multi-layer progressive dark scrim melting into #05050a */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a] via-[#05050a]/42 to-[#05050a]/50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05050a]/85 via-[#05050a]/28 to-transparent"
              />
            </ParallaxPlate>

            <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-36 sm:px-8 sm:pb-28">
              <motion.h1
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.78, ease: EASE_CINEMATIC }}
                className="font-heading text-[3.4rem] font-medium leading-[0.96] tracking-[-0.045em] text-white sm:text-7xl lg:text-[5.75rem]"
              >
                {profile.name}
              </motion.h1>

              {/* Single clean founder attribution directly below name */}
              <motion.a
                href={profile.socials.compactIntelligence}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE_CINEMATIC }}
                className="group mt-5 inline-flex items-center gap-2.5 text-ink/90 transition-colors hover:text-white"
              >
                <Image
                  src={profile.images.ciMark}
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] object-contain opacity-95 transition-transform duration-500 group-hover:rotate-45"
                />
                <span className="font-heading text-[1.05rem] font-medium tracking-[-0.01em] sm:text-[1.15rem]">
                  Founder of Compact Intelligence
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[12px] text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </motion.a>

              <motion.p
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.72, delay: 0.18, ease: EASE_CINEMATIC }}
                className="mt-3 text-[16px] font-normal tracking-[-0.01em] text-ink/70 sm:text-[1.12rem]"
              >
                Intelligence, computation, and physics.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26, ease: EASE_CINEMATIC }}
                className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-[11.5px] tracking-[0.04em]"
              >
                <a
                  href="#terminus"
                  className="border-b border-accent/80 pb-0.5 text-white transition-colors hover:border-white hover:text-accent"
                >
                  Terminus 1 ↓
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/70 transition-colors hover:text-white"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.socials.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/70 transition-colors hover:text-white"
                >
                  Substack ↗
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-ink/55 transition-colors hover:text-white cursor-pointer"
                >
                  {emailCopied ? "Copied" : profile.email}
                </button>
              </motion.div>
            </div>
          </section>

          {/* Terminus 1 Plate */}
          <TerminusShowcase />

          {/* Publications (with bespoke quantum artwork) */}
          <PublicationsSection />

          {/* Filterable Projects Spotlight Grid */}
          <ProjectLedger />

          {/* Full-Bleed Cosmos Interlude (Compact Intelligence visual rhythm) */}
          <section className="my-12 w-full sm:my-20">
            <ParallaxPlate
              src={profile.images.cosmosObserver}
              alt="Observer looking out across cosmic horizon"
              offset={34}
              className="flex min-h-[44vh] w-full items-center justify-center sm:min-h-[54vh]"
              imgClassName="opacity-65 saturate-[0.82]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05050a] via-[#05050a]/30 to-[#05050a]"
              />
              <Reveal className="relative z-10 mx-auto max-w-3xl px-6 text-center">
                <p className="font-heading text-2xl font-normal leading-snug tracking-[-0.025em] text-white sm:text-4xl">
                  &ldquo;{profile.epigraph.quote}&rdquo;
                </p>
                <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-ink/70">
                  {profile.epigraph.author}
                </p>
              </Reveal>
            </ParallaxPlate>
          </section>

          {/* writing: compact intelligence 3-card artwork grid */}
          <section id="writing" className="scroll-mt-20 py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal className="mb-8 flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <h2 className="font-heading text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                  Writing
                </h2>
                <a
                  href={profile.socials.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] tracking-[0.05em] text-muted transition-colors hover:text-accent"
                >
                  Substack ↗
                </a>
              </Reveal>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {profile.writing.map((essay, idx) => (
                  <Reveal key={essay.url} delay={idx * 0.08}>
                    <a
                      href={essay.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      <SpotlightCard className="flex h-full flex-col rounded-2xl">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src={essay.image}
                            alt={essay.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080f] via-transparent to-transparent"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between bg-[#08080f]/80 p-5">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-muted">
                              <span className="text-accent">{essay.platform}</span>
                              <span className="text-white/15">·</span>
                              <span>{essay.date}</span>
                            </div>
                            <h3 className="mt-2 font-heading text-xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                              {essay.title}
                            </h3>
                            <p className="mt-1.5 text-[13.5px] leading-relaxed text-secondary">
                              {essay.description}
                            </p>
                          </div>

                          <div className="mt-5 font-mono text-[10.5px] tracking-[0.05em] text-muted transition-colors group-hover:text-ink">
                            Read ↗
                          </div>
                        </div>
                      </SpotlightCard>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Synthetic Soundscapes */}
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal className="mb-8 flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <h2 className="font-heading text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
                  Sound
                </h2>
                <Link
                  href="/music/"
                  className="font-mono text-[11px] tracking-[0.05em] text-muted transition-colors hover:text-accent"
                >
                  Open Archive →
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profile.music.tracks.map((track, idx) => (
                  <Reveal key={track.number} delay={idx * 0.08}>
                    <Link href="/music/" className="block">
                      <SpotlightCard className="rounded-xl p-3.5">
                        <div className="grid grid-cols-[78px_1fr] items-center gap-4">
                          <div className="aspect-square overflow-hidden rounded-lg border border-white/[0.08]">
                            <Image
                              src={track.poster}
                              alt={track.title}
                              width={156}
                              height={156}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-mono text-[10px] tracking-[0.04em] text-muted">
                              <span className="text-accent">{track.number}</span> · {track.duration}
                            </div>
                            <h3 className="mt-1 truncate font-heading text-lg font-medium text-ink transition-colors group-hover:text-accent">
                              {track.title}
                            </h3>
                          </div>
                        </div>
                      </SpotlightCard>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Closing Observatory Plate + Footer */}
          <footer id="footer" className="relative mt-10 overflow-hidden border-t border-white/[0.06]">
            <ParallaxPlate
              src={profile.images.observatoryHorizon}
              alt="Observatory night sky illustration"
              offset={28}
              className="w-full py-20 sm:py-28"
              imgClassName="opacity-35 saturate-[0.75]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05050a] via-[#05050a]/55 to-[#05050a]"
              />
              <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                  <div>
                    <p className="font-heading text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                      {profile.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-muted">
                      {profile.location} {"//"} {profile.year}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.04em]">
                    <a
                      href={profile.socials.compactIntelligence}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink/90 transition-colors hover:text-accent"
                    >
                      Compact Intelligence ↗
                    </a>
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      GitHub
                    </a>
                    <a
                      href={profile.socials.huggingface}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      HF
                    </a>
                    <a
                      href={profile.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      X
                    </a>
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      Email
                    </a>
                    <a
                      href="/llms.txt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      llms.txt
                    </a>
                  </div>
                </Reveal>
              </div>
            </ParallaxPlate>
          </footer>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
