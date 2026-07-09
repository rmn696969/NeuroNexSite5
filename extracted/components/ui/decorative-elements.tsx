"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AmbientGlow() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-16 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-cyan-400/12 blur-[160px] opacity-80" />
        <div className="absolute right-0 top-[28%] h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-[140px] opacity-70" />
        <div className="absolute left-[8%] top-[18%] h-[260px] w-[260px] rounded-full bg-sky-400/10 blur-[130px] opacity-70" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-16 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-cyan-400/12 blur-[160px]"
        animate={{ opacity: [0.2, 0.42, 0.2], scale: [0.97, 1.06, 0.97] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-[28%] h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-[140px]"
        animate={{
          opacity: [0.12, 0.24, 0.12],
          scale: [0.96, 1.05, 0.96],
          x: [0, 24, 0],
          y: [0, -12, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[8%] top-[18%] h-[260px] w-[260px] rounded-full bg-sky-400/10 blur-[130px]"
        animate={{
          opacity: [0.1, 0.2, 0.1],
          scale: [0.92, 1.04, 0.92],
          x: [0, -18, 0],
          y: [0, 10, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-x-[8%] top-[35%] h-[1px] bg-gradient-to-r from-transparent via-cyan-200/20 to-transparent blur-[1px]"
        animate={{ opacity: [0.25, 0.55, 0.25], x: ["-6%", "6%", "-6%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function GridTexture() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.16]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "84px 84px",
      }}
    />
  );
}

export function SectionDivider() {
  return (
    <div className="mx-auto mt-24 flex w-full max-w-5xl items-center justify-center gap-3 opacity-80">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="h-2 w-2 rounded-full bg-cyan-300/60 shadow-[0_0_16px_rgba(41,182,255,0.4)]" />
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

export function SectionEyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200 backdrop-blur-xl ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(41,182,255,0.6)]" />
      {label}
    </p>
  );
}

export function AnimatedParticles({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const particles = Array.from({ length: 8 }, (_, index) => ({
    id: index,
    left: `${8 + index * 10}%`,
    top: `${14 + (index % 4) * 16}%`,
    duration: 7 + index * 0.7,
    delay: index * 0.4,
  }));

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((particle) =>
        reduce ? (
          <span
            key={particle.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/24"
            style={{ left: particle.left, top: particle.top }}
          />
        ) : (
          <motion.span
            key={particle.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/40"
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: [0.15, 0.55, 0.15],
              y: [0, -20, 0],
              x: [0, 8, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
            style={{ left: particle.left, top: particle.top }}
          />
        ),
      )}
    </div>
  );
}

export function GlassPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`surface-panel ${className}`}>{children}</div>;
}
