"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "./ui/decorative-elements";
import AutoImage from "./ui/auto-image";

const valueBlocks = [
  {
    badge: "24/7",
    title: "Непрерывная работа",
    description:
      "Интеллектуальные процессы продолжают работать без выходных и перерывов.",
  },
  {
    badge: "⚡",
    title: "Быстрое масштабирование",
    description:
      "Новые процессы внедряются значительно быстрее благодаря автоматизации.",
  },
  {
    badge: "∞",
    title: "Рост без хаоса",
    description:
      "Компания развивается без пропорционального увеличения нагрузки на сотрудников.",
  },
  {
    badge: "AI",
    title: "Единая экосистема",
    description:
      "Все цифровые решения работают как одна интеллектуальная инфраструктура.",
  },
  {
    badge: "DATA",
    title: "Управление на основе данных",
    description: "Решения принимаются быстрее благодаря актуальной аналитике.",
  },
  {
    badge: "ROI",
    title: "Инвестиция в развитие",
    description: "Автоматизация становится долгосрочным активом компании.",
  },
];

function ValueBlock({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="surface-panel flex flex-col justify-between p-7 sm:p-8"
    >
      <div className="text-[1.15rem] font-semibold uppercase tracking-[0.28em] text-cyan-300">
        {badge}
      </div>
      <div className="mt-6">
        <h3 className="font-['var(--font-space-grotesk)'] text-[1.28rem] font-semibold text-white">
          {title}
        </h3>
        <p className="mt-3 text-[0.98rem] leading-7 text-slate-300">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

export function LongTermValueSection() {
  return (
    <section
      id="long-term-value"
      className="px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto flex max-w-1440 flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[860px]"
        >
          <SectionEyebrow label="Результат" />
          <h2 className="mt-5 max-w-[12ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.04] text-white sm:text-[2.8rem] lg:text-[3.5rem]">
            Бизнес становится быстрее, умнее и прибыльнее
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            После внедрения NeuroXen компания получает не отдельные инструменты,
            а единую интеллектуальную цифровую инфраструктуру.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="surface-panel relative overflow-hidden p-8 sm:p-10 lg:p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.14),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.13),transparent_30%)]" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <h3 className="font-['var(--font-space-grotesk)'] text-[1.7rem] font-semibold leading-[1.05] text-white sm:text-[2.3rem]">
                Цифровая инфраструктура становится новым конкурентным
                преимуществом.
              </h3>
            </div>
            <div className="relative min-h-[280px] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(8,16,29,0.92),rgba(4,9,19,0.95))] p-6">
              <AutoImage
                alt="Премиальный AI Core"
                className="absolute inset-0 rounded-[24px] -z-10"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_22%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
              <div className="absolute left-[12%] top-[18%] h-[190px] w-[190px] rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl" />
              <div className="absolute right-[12%] top-[22%] h-[160px] w-[160px] rounded-full border border-violet-500/20 bg-violet-500/10 blur-3xl" />
              <div className="absolute left-[25%] top-[34%] h-[220px] w-[220px] rounded-full border border-cyan-300/20" />
              <div className="absolute left-[50%] top-[54%] h-[130px] w-[130px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.3)]" />
              <div className="absolute inset-x-[14%] bottom-[16%] h-[92px] rounded-[999px] border border-cyan-400/10 bg-cyan-400/5 blur-2xl" />
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {valueBlocks.map((block) => (
            <ValueBlock key={block.title} {...block} />
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="surface-panel overflow-hidden p-8 sm:p-10 lg:p-12"
        >
          <p className="font-['var(--font-space-grotesk)'] text-[1.45rem] font-semibold leading-[1.15] text-white sm:text-[2rem] lg:text-[2.5rem]">
            “Будущее принадлежит компаниям, которые автоматизируют не отдельные
            задачи, а всю цифровую экосистему.”
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
