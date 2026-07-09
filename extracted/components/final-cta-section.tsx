"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionEyebrow } from "./ui/decorative-elements";

const trustIndicators = [
  "Индивидуальная стратегия",
  "Быстрый старт",
  "Масштабируемые решения",
];

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto flex min-h-[90vh] max-w-1440 items-center">
        <div className="relative z-10 grid w-full items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[720px]"
          >
            <SectionEyebrow label="Следующий шаг" />
            <h2 className="mt-5 max-w-[12ch] font-['var(--font-space-grotesk)'] text-[2.2rem] font-semibold leading-[0.95] text-white sm:text-[3rem] lg:text-[4.2rem]">
              Готовы построить бизнес будущего?
            </h2>
            <p className="mt-6 max-w-[650px] text-[1rem] leading-8 text-slate-300 sm:text-[1.08rem]">
              Мы анализируем процессы вашей компании, проектируем
              интеллектуальную цифровую инфраструктуру и внедряем решения,
              которые работают на рост бизнеса.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
                className="button-primary px-7 py-4 text-base shadow-[0_18px_55px_rgba(46,199,255,0.22)]"
              >
                Получить AI-стратегию
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3 }}
                className="button-secondary px-7 py-4 text-base"
              >
                Обсудить проект
              </motion.a>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {trustIndicators.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[620px]"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 0.35, 0],
                scale: [1, 1.008, 1],
              }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[1/1]"
            >
              <div className="absolute inset-0 rounded-[2.8rem] border border-cyan-400/20 bg-[radial-gradient(circle_at_top,_rgba(41,182,255,0.16),_transparent_58%)] shadow-[0_0_220px_rgba(41,182,255,0.16)]" />
              <div className="surface-panel absolute inset-[7%] overflow-hidden rounded-[2.45rem] p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
                <div className="absolute inset-x-[10%] top-[8%] h-[220px] rounded-full bg-cyan-400/10 blur-[120px]" />
                <div className="absolute left-[18%] top-[22%] h-[180px] w-[180px] rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl" />
                <div className="absolute right-[16%] top-[28%] h-[160px] w-[160px] rounded-full border border-violet-500/20 bg-violet-500/10 blur-3xl" />
                <div className="absolute left-[30%] top-[36%] h-[220px] w-[220px] rounded-full border border-cyan-300/25" />
                <div className="absolute left-[50%] top-[50%] h-[140px] w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.34)]" />
                <div className="absolute left-[14%] top-[18%] h-24 w-24 rounded-[1.3rem] border border-white/10 bg-white/[0.03]" />
                <div className="absolute bottom-[20%] left-[18%] h-20 w-20 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
                <div className="absolute bottom-[16%] right-[20%] h-[120px] w-[120px] rounded-[1.4rem] border border-white/10 bg-white/[0.03]" />
                <div className="absolute inset-x-[16%] bottom-[12%] h-[96px] rounded-[999px] border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
                <div className="absolute inset-x-8 bottom-6 rounded-full border border-cyan-400/15 bg-slate-950/75 px-4 py-3 text-center text-sm text-slate-300 backdrop-blur">
                  A futuristic intelligent business infrastructure
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
