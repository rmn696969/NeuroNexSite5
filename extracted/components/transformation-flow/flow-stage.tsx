"use client";

import { motion } from "framer-motion";

interface FlowStageProps {
  title: string;
  description: string;
  illustrationTitle: string;
  isLast?: boolean;
}

export function FlowStage({
  title,
  description,
  illustrationTitle,
  isLast = false,
}: FlowStageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
      whileHover={{
        y: -4,
        scale: 1.004,
        borderColor: "rgba(46, 199, 255, 0.2)",
      }}
      className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(9,18,35,0.95),rgba(7,13,25,0.92))] p-8 shadow-[0_24px_90px_rgba(2,8,23,0.24)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.1),transparent_35%)]" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <h3 className="font-['var(--font-space-grotesk)'] text-2xl font-semibold leading-tight text-white sm:text-[1.85rem] break-words">
          {title}
        </h3>
        <p className="mt-4 w-full text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 break-words whitespace-normal">
          {description}
        </p>
      </div>
      <div className="relative z-10 mt-8 flex flex-col items-center text-center">
        <div className="h-28 w-full max-w-[180px] rounded-[1.25rem] border border-cyan-400/15 bg-[radial-gradient(circle_at_25%_20%,rgba(0,245,255,0.12),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />
        <div className="mt-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
          {illustrationTitle}
        </div>
      </div>
      {!isLast && (
        <div className="pointer-events-none absolute left-1/2 top-full hidden h-12 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/60 to-transparent lg:block" />
      )}
    </motion.div>
  );
}
