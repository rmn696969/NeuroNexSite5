"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "../ui/decorative-elements";
import { FlowStage } from "./flow-stage";

const stages = [
  {
    title: "Текущее состояние бизнеса",
    description:
      "Ручная работа, повторяющиеся операции и разрозненные системы тормозят развитие.",
    illustrationTitle: "Основа бизнеса",
  },
  {
    title: "Рутинная работа",
    description:
      "Сотрудники тратят ценное время на повторяющиеся задачи вместо стратегической работы.",
    illustrationTitle: "Операционный поток",
  },
  {
    title: "Цифровая инфраструктура",
    description:
      "Единая интеллектуальная экосистема объединяет коммуникации, документы, аналитику и бизнес-процессы.",
    illustrationTitle: "Связанные системы",
  },
  {
    title: "Автоматизация бизнеса",
    description:
      "Цифровые сотрудники выполняют рутинные задачи непрерывно и стабильно.",
    illustrationTitle: "Автоматизированные операции",
  },
  {
    title: "Бизнес-аналитика",
    description:
      "Аналитика в реальном времени помогает принимать более быстрые и точные решения.",
    illustrationTitle: "Предиктивная аналитика",
  },
  {
    title: "Рост бизнеса",
    description:
      "Компания становится быстрее, эффективнее и готовой к устойчивому масштабированию.",
    illustrationTitle: "Инфраструктура роста",
  },
];

export function TransformationFlowSection() {
  return (
    <section id="process" className="px-6 py-24 sm:py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-1440">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 max-w-[860px]"
        >
          <SectionEyebrow label="Как NeuroXen трансформирует бизнес" />
          <h2 className="mt-5 max-w-[12ch] font-['var(--font-space-grotesk)'] text-3xl font-semibold leading-[1.02] text-white sm:text-4xl lg:text-5xl">
            От ручной операционной модели к интеллектуальной системе роста.
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Каждая стадия делает бизнес более управляемым, быстрым и готовым к
            масштабированию.
          </p>
        </motion.div>

        <div className="relative hidden lg:block">
          <div className="absolute inset-x-[8%] top-[50%] h-px -translate-y-1/2 bg-gradient-to-r from-cyan-400/20 via-cyan-400/60 to-cyan-400/20" />
          <motion.div
            className="absolute inset-x-[8%] top-[50%] h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
            animate={{ opacity: [0.25, 0.7, 0.25], x: ["-3%", "3%", "-3%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {stages.map((stage, index) => (
              <div
                key={stage.title}
                className={`relative overflow-hidden ${index % 2 === 1 ? "lg:-mt-10 xl:-mt-8" : ""}`}
              >
                <FlowStage
                  title={stage.title}
                  description={stage.description}
                  illustrationTitle={stage.illustrationTitle}
                  isLast={index === stages.length - 1}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 lg:hidden">
          {stages.map((stage) => (
            <FlowStage
              key={stage.title}
              title={stage.title}
              description={stage.description}
              illustrationTitle={stage.illustrationTitle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
