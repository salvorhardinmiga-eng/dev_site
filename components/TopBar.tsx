"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMode } from "./ModeContext";
import { EASE_CINEMATIC, ScrollProgress } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/#terminus", label: "Terminus" },
  { href: "/#publications", label: "Papers" },
  { href: "/#projects", label: "Work" },
  { href: "/#writing", label: "Writing" },
  { href: "/music/", label: "Music" },
];

export default function TopBar() {
  const { mode, setMode } = useMode();
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const isMusic = pathname?.startsWith("/music");

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 220);
  });

  const showBrand = !isHome || scrolled || mode === "machine";
  const showChrome = scrolled || !isHome || mode === "machine";

  return (
    <>
      <ScrollProgress />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          showChrome
            ? "border-b border-white/[0.07] bg-[#05050a]/78 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
          {/* Left brand: only appears once scrolled past hero (or on subpages / machine mode) */}
          <div className="flex items-center">
            <motion.div
              initial={false}
              animate={{
                opacity: showBrand ? 1 : 0,
                y: showBrand ? 0 : -6,
              }}
              transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
              className={showBrand ? "pointer-events-auto" : "pointer-events-none"}
            >
              <Link
                href="/"
                tabIndex={showBrand ? 0 : -1}
                className="font-heading text-[13px] font-medium tracking-[0.06em] text-ink/95 transition-colors hover:text-white"
              >
                Varun Daiya
              </Link>
            </motion.div>
          </div>

          {/* Center nav */}
          {mode === "human" ? (
            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 md:flex"
            >
              {NAV_LINKS.map((item) => {
                const active = item.href === "/music/" && isMusic;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative py-1 font-mono text-[11px] tracking-[0.05em] transition-colors ${
                      active ? "text-ink" : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          ) : (
            <div className="hidden md:block" />
          )}

          {/* Right minimal mode switcher (no heavy pill box) */}
          <div className="flex items-center justify-end">
            <div
              role="group"
              aria-label="View format"
              className="flex items-center gap-4 font-mono text-[11px] tracking-[0.05em]"
            >
              {(["human", "machine"] as const).map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    aria-pressed={active}
                    className={`relative py-1 transition-colors cursor-pointer ${
                      active ? "text-white" : "text-ink/45 hover:text-ink/85"
                    }`}
                  >
                    {m === "human" ? "Human" : "Machine"}
                    {active && (
                      <motion.span
                        layoutId="mode-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
