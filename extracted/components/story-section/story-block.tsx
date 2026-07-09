"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GlassPanel } from "../ui/decorative-elements";

interface StoryBlockProps {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  illustrationTitle: string;
  imagePosition: "left" | "right";
  accent?: string;
  detail?: string;
}

export function StoryBlock({
  eyebrow,
  title,
  description,
  cta,
  illustrationTitle,
  imagePosition,
}: StoryBlockProps) {
  const isImageRight = imagePosition === "right";

  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative flex min-h-[78vh] items-center overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.025] px-8 py-16 shadow-[0_30px_120px_rgba(2,8,23,0.2)] backdrop-blur-2xl sm:px-10 lg:px-16 lg:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.09),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.08),transparent_28%)]" />
      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1fr_1fr]">
        {isImageRight ? (
          <>
            <div className="order-2 lg:order-1">
              <div className="max-w-[620px]">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-300">
                  {eyebrow}
                </p>
                <h3 className="mt-5 font-['var(--font-space-grotesk)'] text-[2.2rem] font-semibold leading-[0.96] text-white sm:text-[2.8rem] lg:text-[3.3rem]">
                  {title}
                </h3>
                <p className="mt-6 max-w-[560px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
                  {description}
                </p>
                <Link
                  href="#contact"
                  className="mt-8 inline-flex items-center text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200 transition duration-300 hover:text-white"
                >
                  {cta}
                </Link>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.01, y: -4 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="order-1 lg:order-2"
            >
              <GlassPanel className="relative mx-auto aspect-[1.05/1] w-full max-w-[560px] overflow-hidden p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.14),transparent_22%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.14),transparent_20%)]" />
                <div className="absolute inset-x-8 top-8 h-32 rounded-full bg-cyan-400/12 blur-3xl" />
                <div className="absolute left-[16%] top-[24%] h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
                <div className="absolute right-[16%] top-[32%] h-36 w-36 rounded-full border border-violet-500/20 bg-violet-500/10" />
                <div className="absolute left-[28%] top-[36%] h-[200px] w-[200px] rounded-full border border-cyan-300/25" />
                <div className="absolute left-[50%] top-[52%] h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.28)]" />
                <div className="absolute bottom-[18%] left-[20%] h-24 w-24 rounded-[1.2rem] border border-white/10 bg-white/[0.03]" />
                <div className="absolute bottom-[16%] right-[20%] h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
                <div className="absolute left-[28%] top-[18%] h-[140px] w-[2px] rounded-full bg-gradient-to-b from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute right-[26%] top-[34%] h-[2px] w-[120px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute bottom-[24%] left-[40%] h-[2px] w-[90px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute inset-x-[14%] bottom-[10%] h-[84px] rounded-[999px] border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
                <div className="absolute inset-x-8 bottom-6 rounded-full border border-cyan-400/15 bg-slate-950/70 px-4 py-3 text-center text-sm text-slate-300 backdrop-blur">
                  {illustrationTitle}
                </div>
              </GlassPanel>
            </motion.div>
          </>
        ) : (
          <>
            <motion.div
              whileHover={{ scale: 1.01, y: -4 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="order-1"
            >
              <GlassPanel className="relative mx-auto aspect-[1.05/1] w-full max-w-[560px] overflow-hidden p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.14),transparent_22%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.14),transparent_20%)]" />
                <div className="absolute inset-x-8 top-8 h-32 rounded-full bg-cyan-400/12 blur-3xl" />
                <div className="absolute left-[16%] top-[24%] h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
                <div className="absolute right-[16%] top-[32%] h-36 w-36 rounded-full border border-violet-500/20 bg-violet-500/10" />
                <div className="absolute left-[28%] top-[36%] h-[200px] w-[200px] rounded-full border border-cyan-300/25" />
                <div className="absolute left-[50%] top-[52%] h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.28)]" />
                <div className="absolute bottom-[18%] left-[20%] h-24 w-24 rounded-[1.2rem] border border-white/10 bg-white/[0.03]" />
                <div className="absolute bottom-[16%] right-[20%] h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
                <div className="absolute left-[28%] top-[18%] h-[140px] w-[2px] rounded-full bg-gradient-to-b from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute right-[26%] top-[34%] h-[2px] w-[120px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute bottom-[24%] left-[40%] h-[2px] w-[90px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-cyan-400/0" />
                <div className="absolute inset-x-[14%] bottom-[10%] h-[84px] rounded-[999px] border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
                <div className="absolute inset-x-8 bottom-6 rounded-full border border-cyan-400/15 bg-slate-950/70 px-4 py-3 text-center text-sm text-slate-300 backdrop-blur">
                  {illustrationTitle}
                </div>
              </GlassPanel>
            </motion.div>
            <div className="order-2">
              <div className="max-w-[620px]">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-300">
                  {eyebrow}
                </p>
                <h3 className="mt-5 font-['var(--font-space-grotesk)'] text-[2.2rem] font-semibold leading-[0.96] text-white sm:text-[2.8rem] lg:text-[3.3rem]">
                  {title}
                </h3>
                <p className="mt-6 max-w-[560px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
                  {description}
                </p>
                <Link
                  href="#contact"
                  className="mt-8 inline-flex items-center text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200 transition duration-300 hover:text-white"
                >
                  {cta}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="absolute inset-x-8 bottom-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent lg:inset-x-16" />
    </motion.section>
  );
}
