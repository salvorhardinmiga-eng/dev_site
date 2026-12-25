"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tinted: boolean;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let stars: Star[] = [];

    let mouseX = 0;
    let mouseY = 0;
    let smoothX = 0;
    let smoothY = 0;

    function buildStars() {
      const count = Math.min(180, Math.max(90, Math.floor((width * height) / 10500)));
      stars = Array.from({ length: count }, () => {
        const z = 0.25 + Math.random() * 0.95;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: z < 0.55 ? 0.55 : z < 0.95 ? 0.85 : 1.15,
          baseAlpha: 0.14 + z * 0.38,
          phase: Math.random() * Math.PI * 2,
          speed: 0.004 + Math.random() * 0.012,
          tinted: Math.random() < 0.14,
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      if (reduceMotion) draw(false);
    }

    function draw(animate: boolean) {
      ctx!.clearRect(0, 0, width, height);
      if (animate) {
        smoothX += (mouseX - smoothX) * 0.04;
        smoothY += (mouseY - smoothY) * 0.04;
      }

      for (const s of stars) {
        if (animate) {
          s.y += 0.035 * s.z;
          s.x += smoothX * 0.00025 * s.z;
          s.y += smoothY * 0.00025 * s.z;
          if (s.y > height + 4) {
            s.y = -4;
            s.x = Math.random() * width;
          } else if (s.y < -4) {
            s.y = height + 4;
          }
          if (s.x > width + 4) s.x = -4;
          else if (s.x < -4) s.x = width + 4;
          s.phase += s.speed;
        }

        const twinkle = animate ? 0.78 + Math.sin(s.phase) * 0.22 : 1;
        const alpha = s.baseAlpha * twinkle;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = s.tinted
          ? `rgba(176, 158, 255, ${alpha})`
          : `rgba(235, 236, 248, ${alpha})`;
        ctx!.fill();
      }
    }

    function loop() {
      draw(true);
      rafId = window.requestAnimationFrame(loop);
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX - width / 2;
      mouseY = e.clientY - height / 2;
    };

    resize();
    if (!reduceMotion) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      rafId = window.requestAnimationFrame(loop);
    }
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[-1] pointer-events-none"
    />
  );
}
