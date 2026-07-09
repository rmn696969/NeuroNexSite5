"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Clock3,
  Compass,
  Layers3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { GlassPanel, SectionEyebrow } from "./ui/decorative-elements";

const cards = [
  {
    title: "Рост продаж",
    description:
      "Интеллектуальные цифровые сотрудники помогают обрабатывать обращения быстрее и работать без выходных.",
    icon: TrendingUp,
  },
  {
    title: "Экономия времени",
    description:
      "Автоматизация рутинных процессов освобождает команду для действительно важных задач.",
    icon: Clock3,
  },
  {
    title: "Автоматическое создание контента",
    description:
      "Тексты, изображения и рекламные материалы создаются значительно быстрее.",
    icon: BrainCircuit,
  },
  {
    title: "Единая цифровая экосистема",
    description:
      "Все бизнес-процессы объединяются в одну интеллектуальную систему.",
    icon: Layers3,
  },
  {
    title: "Полный контроль",
    description: "Все показатели компании доступны в режиме реального времени.",
    icon: ShieldCheck,
  },
  {
    title: "Быстрое масштабирование",
    description:
      "Новые процессы запускаются быстрее без увеличения нагрузки на команду.",
    icon: Compass,
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="px-6 py-24 sm:py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-1440">
        <div className="mb-16 max-w-[820px]">
          <SectionEyebrow label="Что получает ваш бизнес" />
          <h2 className="mt-5 max-w-[11ch] font-['var(--font-space-grotesk)'] text-[2.2rem] font-semibold leading-[1.02] text-white sm:text-[3rem] lg:text-[3.8rem]">
            Результат, который ощущается в каждом процессе.
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Системы работают так, чтобы каждая операция приводила к более
            быстрому и устойчивому росту.
          </p>
        </div>

        <div className="space-y-5">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -6,
                  scale: 1.005,
                  borderColor: "rgba(46, 199, 255, 0.28)",
                }}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 shadow-[0_24px_90px_rgba(2,8,23,0.22)] backdrop-blur-2xl transition-all lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="flex items-center gap-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-[1.45rem] border border-cyan-400/20 bg-cyan-400/10 text-cyan-200 shadow-[0_0_36px_rgba(46,199,255,0.12)]">
                      <Icon size={30} />
                    </div>
                    <div className="h-24 flex-1 rounded-[1.45rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(46,199,255,0.18),transparent_62%)]" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-['var(--font-space-grotesk)'] text-[1.55rem] text-white sm:text-[1.9rem]">
                        {card.title}
                      </h3>
                      <p className="mt-4 max-w-2xl text-[1rem] leading-8 text-slate-300 sm:text-[1.05rem]">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10 group-hover:text-cyan-200">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
