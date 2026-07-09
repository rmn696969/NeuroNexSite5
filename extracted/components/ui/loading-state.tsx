"use client";

import { motion } from "framer-motion";

export function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-24 sm:px-8 lg:px-10"
    >
      <div className="h-3 w-36 animate-pulse rounded-full bg-white/10" />
      <div className="h-12 w-3/4 animate-pulse rounded-full bg-white/10" />
      <div className="h-5 w-2/3 animate-pulse rounded-full bg-white/10" />
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-panel h-[320px] animate-pulse overflow-hidden rounded-[28px] p-8">
          <div className="h-6 w-1/2 rounded-full bg-white/10" />
          <div className="mt-6 h-4 w-full rounded-full bg-white/10" />
          <div className="mt-3 h-4 w-5/6 rounded-full bg-white/10" />
          <div className="mt-3 h-4 w-4/6 rounded-full bg-white/10" />
          <div className="mt-10 h-10 w-40 rounded-full bg-cyan-400/20" />
        </div>
        <div className="surface-panel h-[320px] animate-pulse overflow-hidden rounded-[28px] p-8">
          <div className="h-6 w-2/3 rounded-full bg-white/10" />
          <div className="mt-6 space-y-3">
            <div className="h-4 w-full rounded-full bg-white/10" />
            <div className="h-4 w-5/6 rounded-full bg-white/10" />
            <div className="h-4 w-4/6 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
