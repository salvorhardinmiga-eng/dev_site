"use client";

import { motion } from "framer-motion";

export default function RoutingSchematic() {
  const nodes = [24, 78, 132, 186, 240];

  return (
    <figure className="rounded-lg border border-white/[0.08] bg-black/35 p-4">
      <svg
        viewBox="0 0 264 114"
        className="h-auto w-full"
        role="img"
        aria-label="Comparison of SWAP routing (3L primitives) versus spectral qudit bus routing (2L+1 primitives) on near-neighbor hardware."
      >
        <defs>
          <filter id="photon-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <text
          x="8"
          y="14"
          fill="#8b8ba0"
          fontSize="7.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          letterSpacing="0.8"
        >
          SWAP · 3L
        </text>
        <line
          x1={nodes[0]}
          y1="36"
          x2={nodes[4]}
          y2="36"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        {[0, 1, 2].map((i) => {
          const x1 = nodes[i];
          const x2 = nodes[i + 1];
          const mid = (x1 + x2) / 2;
          return (
            <g key={i}>
              <path
                d={`M ${x1 + 4} 30 Q ${mid} 20 ${x2 - 4} 30`}
                fill="none"
                stroke="rgba(185,185,202,0.42)"
                strokeWidth="1"
              />
              <path
                d={`M ${x2 - 4} 42 Q ${mid} 52 ${x1 + 4} 42`}
                fill="none"
                stroke="rgba(185,185,202,0.42)"
                strokeWidth="1"
              />
            </g>
          );
        })}
        {nodes.map((x, i) => (
          <circle
            key={`s-${i}`}
            cx={x}
            cy="36"
            r="3.6"
            fill={i === 0 || i === 4 ? "#f3f3f8" : "#0b0b13"}
            stroke="rgba(243,243,248,0.68)"
            strokeWidth="1.1"
          />
        ))}

        <line
          x1="8"
          y1="62"
          x2="256"
          y2="62"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />

        <text
          x="8"
          y="78"
          fill="#9b82ff"
          fontSize="7.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          letterSpacing="0.8"
        >
          Spectral Bus · 2L + 1
        </text>
        <line
          x1={nodes[0]}
          y1="91"
          x2={nodes[4]}
          y2="91"
          stroke="#9b82ff"
          strokeOpacity="0.55"
          strokeWidth="1.3"
        />
        <line
          x1={nodes[0]}
          y1="104"
          x2={nodes[4]}
          y2="104"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />

        {/* Animated photon traveling along orthogonal upper spectral bus */}
        <motion.circle
          cy="91"
          r="2.6"
          fill="#e2d9ff"
          filter="url(#photon-glow)"
          initial={{ cx: nodes[0], opacity: 0 }}
          animate={{
            cx: [nodes[0], nodes[4]],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            repeatDelay: 0.9,
            ease: [0.4, 0, 0.2, 1],
          }}
        />

        {nodes.map((x, i) => (
          <g key={`q-${i}`}>
            <line
              x1={x}
              y1="88"
              x2={x}
              y2="107"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
            />
            <circle
              cx={x}
              cy="104"
              r="3"
              fill={i === 0 || i === 4 ? "#f3f3f8" : "#0b0b13"}
              stroke="rgba(243,243,248,0.65)"
              strokeWidth="1.1"
            />
            <rect
              x={x - 2.6}
              y="88.4"
              width="5.2"
              height="5.2"
              rx="1"
              fill={i === 0 || i === 4 ? "#9b82ff" : "#0b0b13"}
              stroke="#9b82ff"
              strokeWidth="1.1"
            />
          </g>
        ))}
        <polygon
          points={`${nodes[4] - 10},88.2 ${nodes[4] - 4.5},91 ${nodes[4] - 10},93.8`}
          fill="#9b82ff"
        />
      </svg>
      <figcaption className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
        <span>No state swaps</span>
        <span>d ≥ 2^(K+1)</span>
      </figcaption>
    </figure>
  );
}
