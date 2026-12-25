"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import React, { useRef } from "react";

export const EASE_CINEMATIC: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[1.5px] bg-gradient-to-r from-accent/40 via-accent to-[#c8b9ff]"
    />
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: EASE_CINEMATIC }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);

  const glow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(155, 130, 255, 0.11), transparent 72%)`;
  const borderGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(168, 146, 255, 0.42), transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleLeave = () => {
    mouseX.set(-320);
    mouseY.set(-320);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.15] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <motion.div
        aria-hidden="true"
        style={{
          background: borderGlow,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function ParallaxPlate({
  src,
  alt,
  className = "",
  imgClassName = "",
  offset = 36,
  priority = false,
  positioned = false,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
  priority?: boolean;
  positioned?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.1]);

  return (
    <div
      ref={ref}
      className={`${positioned ? "" : "relative "}overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        style={{ y, scale }}
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}
