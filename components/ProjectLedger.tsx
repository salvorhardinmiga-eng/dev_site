"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { PROJECT_CATEGORIES, profile, type ProjectCategory } from "@/data/profile";
import { EASE_CINEMATIC, Reveal } from "./MotionPrimitives";

export default function ProjectLedger() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    category === "All"
      ? profile.projects
      : profile.projects.filter((p) => p.category === category);

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-6 flex flex-col gap-4 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-baseline gap-3">
            <h2 className="font-heading text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl">
              Projects
            </h2>
            <span className="tabular-nums font-mono text-[11px] text-muted">
              {String(filtered.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-5"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative py-1 font-mono text-[11px] tracking-[0.04em] transition-colors cursor-pointer ${
                    active ? "text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="project-filter-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Architectural hairline index with focus-dimming and sliding highlight */}
        <motion.ul
          layout
          onMouseLeave={() => setHoveredId(null)}
          className="divide-y divide-white/[0.06] border-b border-white/[0.06]"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, idx) => {
              const primaryLink = project.links[0];
              const secondaryLinks = project.links.slice(1);
              const isDimmed = hoveredId !== null && hoveredId !== project.id;

              return (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: isDimmed ? 0.38 : 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_CINEMATIC }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  className="group relative"
                >
                  {hoveredId === project.id && (
                    <motion.span
                      layoutId="project-row-hover"
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-3 inset-y-0 rounded-lg bg-white/[0.03]"
                    />
                  )}

                  <div className="relative grid grid-cols-1 items-baseline gap-2 py-4 sm:py-4.5 md:grid-cols-[2.25rem_12.5rem_1fr_auto] md:gap-5">
                    <span className="hidden tabular-nums font-mono text-[10.5px] text-muted/70 md:block">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-baseline justify-between gap-3 md:block">
                      <a
                        href={primaryLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-1.5 font-heading text-[1.08rem] font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-white"
                      >
                        <span>{project.name}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[10px] text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        >
                          ↗
                        </span>
                      </a>
                      <span className="tabular-nums font-mono text-[10px] text-muted md:hidden">
                        {project.date}
                      </span>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-secondary">
                      {project.summary}
                    </p>

                    <div className="flex items-center justify-end gap-4 font-mono text-[10.5px] text-muted">
                      {secondaryLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent/85 transition-colors hover:text-accent"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                      <span className="hidden whitespace-nowrap sm:inline">
                        {project.tag}
                      </span>
                      <span className="hidden tabular-nums whitespace-nowrap md:inline">
                        {project.date}
                      </span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
