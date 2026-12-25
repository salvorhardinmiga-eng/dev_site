"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { profile } from "@/data/profile";
import { useMode } from "./ModeContext";
import MusicMachineView from "./MusicMachineView";
import { EASE_CINEMATIC, Reveal, SpotlightCard } from "./MotionPrimitives";

export default function MusicClient() {
  const { mode } = useMode();

  return (
    <AnimatePresence mode="wait">
      {mode === "machine" ? (
        <motion.div
          key="music-machine"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
          className="flex-1"
        >
          <MusicMachineView />
        </motion.div>
      ) : (
        <motion.main
          key="music-human"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
          className="flex-1"
        >
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28">
            <Link
              href="/"
              className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.05em] text-muted transition-colors hover:text-accent"
            >
              ← Back
            </Link>

            <header className="mb-14 border-b border-white/[0.08] pb-8 animate-in">
              <p className="mb-2 font-mono text-[11px] tracking-[0.06em] text-accent">
                {profile.music.year}
              </p>
              <h1 className="font-heading text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
                {profile.music.title}
              </h1>
              <p className="mt-3 text-[16px] text-secondary">
                {profile.music.subtitle}
              </p>
            </header>

            <div className="space-y-8">
              {profile.music.tracks.map((track, idx) => (
                <Reveal key={track.number} delay={idx * 0.1}>
                  <SpotlightCard className="grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-5">
                      <div className="aspect-square overflow-hidden rounded-xl border border-white/[0.1] bg-black/50">
                        <video
                          controls
                          preload="metadata"
                          poster={track.poster}
                          src={track.file}
                          aria-label={track.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] tracking-[0.05em] text-muted">
                        <span className="text-accent">Track {track.number}</span>
                        <span className="text-white/15">·</span>
                        <span className="tabular-nums">{track.duration}</span>
                        <span className="text-white/15">·</span>
                        <span>{track.format}</span>
                      </div>

                      <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.03em] text-white">
                        {track.title}
                      </h2>

                      <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-secondary">
                        {track.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>

            <footer className="mt-20 border-t border-white/[0.06] pt-8 text-center">
              <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted">
                Synthetic Soundscapes {"//"} {profile.music.year}
              </span>
            </footer>
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
