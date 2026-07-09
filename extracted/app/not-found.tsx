"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden px-6 py-24 sm:px-8 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(41,182,255,0.18),_transparent_42%),radial-gradient(circle_at_80%_20%,rgba(107,77,255,0.16),transparent_36%)]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 backdrop-blur">
            <Sparkles size={15} />
            404
          </div>
          <h1 className="mt-6 max-w-[10ch] font-['var(--font-space-grotesk)'] text-[2.7rem] font-semibold leading-[0.95] text-white sm:text-[3.6rem] lg:text-[4.6rem]">
            Похоже, эта страница не существует.
          </h1>
          <p className="mt-6 max-w-[620px] text-lg leading-8 text-slate-300">
            Мы не нашли нужную страницу, но можем быстро вернуть вас на главный
            путь развития бизнеса.
          </p>
          <Link
            href="/"
            className="button-primary mt-8 inline-flex px-6 py-3 text-sm"
          >
            Вернуться на главную
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto aspect-square w-full max-w-[560px]"
        >
          <div className="absolute inset-0 rounded-[2.8rem] border border-cyan-400/20 bg-slate-950/60 shadow-[0_0_220px_rgba(41,182,255,0.16)]" />
          <div className="surface-panel absolute inset-[7%] overflow-hidden rounded-[2.45rem] p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,245,255,0.14),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(107,77,255,0.12),transparent_24%)]" />
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 0.4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[18%] top-[18%] h-[180px] w-[180px] rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl"
            />
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [0, -0.4, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] right-[16%] h-[160px] w-[160px] rounded-full border border-violet-500/20 bg-violet-500/10 blur-3xl"
            />
            <div className="absolute inset-x-[18%] bottom-[18%] h-[120px] rounded-full border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
            <div className="absolute left-[22%] top-[28%] h-[160px] w-[160px] rounded-[2rem] border border-white/10 bg-white/[0.03]" />
            <div className="absolute right-[24%] top-[34%] h-[120px] w-[120px] rounded-full border border-cyan-400/20 bg-cyan-400/10" />
            <div className="absolute left-[50%] top-[52%] h-[130px] w-[130px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.36)]" />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
