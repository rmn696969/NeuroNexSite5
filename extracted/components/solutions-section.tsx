"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionEyebrow } from "./ui/decorative-elements";

type SolutionCardProps = {
  title: string;
  description: string;
  accent: string;
};

const solutions: SolutionCardProps[] = [
  {
    title: "AI-операции",
    description:
      "Объединяет продажи, документы, сервис и внутренние процессы в единый интеллектуальный контур.",
    accent: "Продажи и сервис",
  },
  {
    title: "Контент и рост",
    description:
      "Преобразует идеи в материалы, кампании, страницы и предложения без ручной сборки.",
    accent: "Маркетинг и контент",
  },
  {
    title: "Премиальная инфраструктура",
    description:
      "Разворачивает прозрачную систему контроля, аналитики и автоматизации для роста бизнеса.",
    accent: "Управление и аналитика",
  },
  {
    title: "Стабильная масштабируемость",
    description:
      "Позволяет расширять операции без потери качества, скорости и управляемости.",
    accent: "Масштабирование",
  },
];

function SolutionCard({ title, description, accent }: SolutionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.005, borderColor: "rgba(46,199,255,0.24)" }}
      className="surface-panel relative overflow-hidden p-7 sm:p-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(46,199,255,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.12),transparent_24%)]" />
      <div className="relative z-10 flex flex-col gap-5">
        <div className="inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-cyan-200">
          {accent}
        </div>
        <h3 className="font-['var(--font-space-grotesk)'] text-[1.45rem] font-semibold leading-[1.08] text-white sm:text-[1.7rem]">
          {title}
        </h3>
        <p className="text-[0.98rem] leading-7 text-slate-300">{description}</p>
      </div>
    </motion.article>
  );
}

export function SolutionsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="solutions"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.08),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.08),transparent_34%)]" />
      <div className="mx-auto flex max-w-1440 flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[900px]"
        >
          <SectionEyebrow label="Решения NeuroXen" />
          <h2 className="mt-5 max-w-[14ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.02] text-white sm:text-[2.8rem] lg:text-[3.6rem]">
            От одной операции к целой цифровой фабрике роста.
          </h2>
          <p className="mt-5 max-w-[760px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            NeuroXen объединяет интеллектуальные процессы, контент,
            аналитический контроль и операционную стабильность в единый опыт
            роста.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={solution.title}
              title={solution.title}
              description={solution.description}
              accent={solution.accent}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
