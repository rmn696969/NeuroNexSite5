"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AmbientGlow,
  AnimatedParticles,
  GridTexture,
} from "./ui/decorative-elements";

const metrics = [
  "Работает 24/7",
  "Быстрый запуск",
  "Масштабируется вместе с бизнесом",
];

const nodes = [
  { label: "Бизнес-системы", className: "left-[8%] top-[18%]" },
  { label: "Коммуникации", className: "right-[10%] top-[24%]" },
  { label: "Аналитика", className: "left-[16%] bottom-[24%]" },
  { label: "Маркетинг", className: "right-[16%] bottom-[18%]" },
  { label: "Документы", className: "left-[48%] top-[12%]" },
  { label: "Облачные сервисы", className: "left-[46%] bottom-[26%]" },
];

export function HeroSection() {
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduce || typeof window === "undefined") return;
    const handleMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 10;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      setTilt({ x: -y, y: x });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduce]);

  const entrance = reduce
    ? { initial: {}, animate: {} }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: "easeOut" },
      };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 py-20 sm:py-24 lg:px-10 lg:py-28"
    >
      <AmbientGlow />
      <GridTexture />
      <AnimatedParticles />

      <div className="relative mx-auto flex w-full max-w-1440 flex-col items-center justify-center gap-12 lg:flex-row lg:gap-14 xl:gap-20">
        <motion.div
          {...(!reduce
            ? {
                initial: entrance.initial,
                animate: entrance.animate,
                transition: entrance.transition,
              }
            : {})}
          className="w-full max-w-[760px]"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/18 bg-cyan-400/8 px-4 py-2 text-sm text-cyan-200 backdrop-blur-sm">
            <Sparkles size={16} aria-hidden />
            <span className="sr-only">Новинка</span>
            AI-инфраструктура корпоративного уровня
          </div>

          <h1 className="max-w-[36ch] font-['var(--font-space-grotesk)'] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.02em] text-white sm:text-[3.6rem] lg:text-[4.6rem] xl:text-[5.2rem]">
            Будущее бизнеса
            <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
              работает автоматически
            </span>
          </h1>

          <p className="mt-6 max-w-[720px] text-[1.125rem] leading-7 text-slate-300 sm:text-[1.125rem]">
            Создаем интеллектуальные цифровые системы, которые помогают
            компаниям повышать прибыль, ускорять процессы и освобождать людей от
            рутинной работы.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <motion.a
              href="#contact"
              aria-label="Получить AI-стратегию"
              whileHover={!reduce ? { scale: 1.02, y: -2 } : undefined}
              transition={!reduce ? { duration: 0.28 } : undefined}
              className="button-primary px-6 py-3 text-base flex items-center gap-3"
            >
              Получить AI-стратегию
              <ArrowRight size={18} aria-hidden />
            </motion.a>
            <motion.a
              href="#benefits"
              aria-label="Посмотреть возможности"
              whileHover={!reduce ? { scale: 1.02, y: -2 } : undefined}
              transition={!reduce ? { duration: 0.28 } : undefined}
              className="button-secondary px-6 py-3 text-base flex items-center gap-2"
            >
              Посмотреть возможности
            </motion.a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric}
                className="surface-panel px-4 py-4 text-sm text-slate-200"
              >
                {metric}
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-slate-400">
            <span className="muted">Доверяют:</span>
            <span className="surface-panel px-3 py-1 text-xs">
              Enterprise A
            </span>
            <span className="surface-panel px-3 py-1 text-xs">Retail B</span>
            <span className="surface-panel px-3 py-1 text-xs">Fintech C</span>
          </div>
        </motion.div>

        <motion.div
          {...(!reduce
            ? {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.8, delay: 0.1, ease: "easeOut" },
              }
            : {})}
          className="relative w-full max-w-[620px]"
        >
          <motion.div
            animate={
              !reduce
                ? { y: [0, -8, 0], rotate: [0, 0.25, 0], scale: [1, 1.008, 1] }
                : undefined
            }
            transition={
              !reduce
                ? { duration: 14, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
            className="relative mx-auto aspect-[1.02/1] w-full"
            style={{
              transform: reduce
                ? undefined
                : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-[2.8rem] border border-cyan-400/20 bg-[radial-gradient(circle_at_top,_rgba(41,182,255,0.18),_transparent_58%)] shadow-[0_0_200px_rgba(41,182,255,0.16)]"
              animate={
                !reduce
                  ? { opacity: [0.9, 1, 0.9], scale: [0.99, 1.01, 0.99] }
                  : undefined
              }
              transition={
                !reduce
                  ? { duration: 12, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
            />
            <motion.div
              className="surface-panel absolute inset-[7%] overflow-hidden rounded-[2.45rem] p-8"
              whileHover={
                !reduce
                  ? {
                      y: -4,
                      scale: 1.005,
                      borderColor: "rgba(46, 199, 255, 0.24)",
                    }
                  : undefined
              }
              transition={
                !reduce
                  ? { type: "spring", stiffness: 180, damping: 22 }
                  : undefined
              }
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
              <div className="absolute inset-x-[10%] top-[10%] h-[160px] rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="absolute left-[20%] top-[24%] h-[160px] w-[160px] rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl" />
              <div className="absolute right-[18%] top-[36%] h-[140px] w-[140px] rounded-full border border-violet-500/20 bg-violet-500/10 blur-3xl" />
              <div className="absolute left-[27%] top-[32%] h-[200px] w-[200px] rounded-full border border-cyan-300/30" />
              <div className="absolute left-[50%] top-[50%] h-[140px] w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.36)]" />
              <div className="absolute left-[12%] top-[20%] h-24 w-24 rounded-[1.35rem] border border-white/10 bg-white/[0.03]" />
              <div className="absolute right-[15%] top-[26%] h-20 w-20 rounded-full border border-cyan-400/20 bg-cyan-400/10" />
              <div className="absolute bottom-[22%] left-[16%] h-20 w-20 rounded-full border border-violet-500/20 bg-violet-500/10" />
              <div className="absolute bottom-[15%] right-[17%] h-[120px] w-[120px] rounded-[1.5rem] border border-white/10 bg-white/[0.03]" />
              <div className="absolute left-[28%] top-[22%] h-[170px] w-[2px] rounded-full bg-gradient-to-b from-cyan-400/0 via-cyan-400/70 to-cyan-400/0" />
              <div className="absolute right-[24%] top-[32%] h-[2px] w-[130px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/70 to-cyan-400/0" />
              <div className="absolute bottom-[24%] left-[36%] h-[2px] w-[100px] rounded-full bg-gradient-to-r from-cyan-400/0 via-cyan-400/70 to-cyan-400/0" />
              <div className="absolute inset-x-[14%] bottom-[12%] h-[100px] rounded-[999px] border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
              {nodes.map((node) => (
                <div
                  key={node.label}
                  className={`absolute rounded-full border border-cyan-400/20 bg-slate-950/70 px-4 py-2 text-sm text-slate-200 backdrop-blur ${node.className}`}
                >
                  {node.label}
                </div>
              ))}
            </motion.div>
            <div className="absolute inset-x-8 bottom-4 rounded-full border border-cyan-400/15 bg-slate-950/70 px-5 py-3 text-center text-sm text-slate-300 backdrop-blur">
              AI Business Command Center
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
