"use client";

import { motion } from "framer-motion";
import { SectionDivider, SectionEyebrow } from "../ui/decorative-elements";
import { StoryBlock } from "./story-block";

const stories = [
  {
    eyebrow: "Продажи",
    title: "Продажи работают круглосуточно",
    description:
      "Цифровые сотрудники помогают обрабатывать обращения, сопровождать клиентов и поддерживать стабильную работу бизнеса без перерывов.",
    cta: "Подробнее",
    illustrationTitle: "Premium AI sales ecosystem",
    imagePosition: "left" as const,
    accent: "sales",
    detail: "Abstract conversations",
  },
  {
    eyebrow: "Автоматизация",
    title: "Рутинные процессы исчезают",
    description:
      "Повторяющиеся задачи выполняются автоматически, освобождая время команды для развития бизнеса.",
    cta: "Подробнее",
    illustrationTitle: "Automation infrastructure",
    imagePosition: "right" as const,
    accent: "automation",
    detail: "Documents and approvals",
  },
  {
    eyebrow: "Контент",
    title: "Контент создается автоматически",
    description:
      "Тексты, изображения, презентации, рекламные материалы и страницы сайта создаются значительно быстрее.",
    cta: "Подробнее",
    illustrationTitle: "AI Content Factory",
    imagePosition: "left" as const,
    accent: "content",
    detail: "Creative workflow",
  },
  {
    eyebrow: "Инфраструктура",
    title: "Все работает как единая система",
    description:
      "Интеллектуальная инфраструктура объединяет коммуникации, аналитику, документы и внутренние процессы.",
    cta: "Подробнее",
    illustrationTitle: "AI Core",
    imagePosition: "right" as const,
    accent: "core",
    detail: "Connected business categories",
  },
  {
    eyebrow: "Аналитика",
    title: "Решения принимаются на основе данных",
    description:
      "Актуальная аналитика помогает быстрее замечать изменения и принимать более точные управленческие решения.",
    cta: "Подробнее",
    illustrationTitle: "Business intelligence",
    imagePosition: "left" as const,
    accent: "analytics",
    detail: "Predictive analytics",
  },
  {
    eyebrow: "Масштабирование",
    title: "Бизнес масштабируется быстрее",
    description:
      "Новые направления и процессы запускаются быстрее благодаря интеллектуальной автоматизации.",
    cta: "Подробнее",
    illustrationTitle: "Expanding digital ecosystem",
    imagePosition: "right" as const,
    accent: "growth",
    detail: "Scalability infrastructure",
  },
];

export function BusinessValueSection() {
  return (
    <section
      id="business-value"
      className="px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto flex max-w-1440 flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10 max-w-[860px]"
        >
          <SectionEyebrow label="Что получает ваш бизнес" />
          <h2 className="mt-5 max-w-[11ch] font-['var(--font-space-grotesk)'] text-[2.2rem] font-semibold leading-[1.02] text-white sm:text-[2.9rem] lg:text-[3.7rem]">
            Интеллектуальная цифровая инфраструктура, которая помогает компании
            работать быстрее, эффективнее и прибыльнее.
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Каждый слой системы усиливает операционную эффективность и создает
            прочную основу для роста.
          </p>
        </motion.div>

        <div className="space-y-8">
          {stories.map((story, index) => (
            <StoryBlock
              key={story.title}
              eyebrow={story.eyebrow}
              title={story.title}
              description={story.description}
              cta={story.cta}
              illustrationTitle={story.illustrationTitle}
              imagePosition={story.imagePosition}
              accent={story.accent}
              detail={story.detail}
            />
          ))}
        </div>
        <SectionDivider />
      </div>
    </section>
  );
}
