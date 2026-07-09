"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "./ui/section-heading";

const faqs = [
  {
    id: "faq-1",
    question: "Как быстро можно запустить первый пилот?",
    answer:
      "Обычно мы готовим рабочий пилот в течение нескольких недель, если у вас уже есть доступные данные и бизнес-контекст.",
  },
  {
    id: "faq-2",
    question: "Нужны ли нам внутренние разработчики?",
    answer:
      "Нет. Мы проектируем и внедряем решение таким образом, чтобы ваша команда могла быстро включиться в работу и поддерживать систему.",
  },
  {
    id: "faq-3",
    question: "Можно ли начать с одного процесса?",
    answer:
      "Да. Мы рекомендуем стартовать с одного критичного процесса, чтобы быстро получить эффект и затем масштабировать его.",
  },
  {
    id: "faq-4",
    question: "Как вы обеспечиваете качество внедрения?",
    answer:
      "Мы фиксируем цели, контролируем KPI и делаем внедрение прозрачным на каждом этапе.",
  },
  {
    id: "faq-5",
    question: "Подходит ли это для среднего бизнеса?",
    answer:
      "Да. Мы создаём решения, которые одновременно удобны для роста и управляемы на уровне бизнеса.",
  },
  {
    id: "faq-6",
    question: "Какие данные нужны для старта?",
    answer:
      "Обычно достаточно информации о процессах, текущих проблемах и желаемом результате. Мы помогаем собрать недостающий контекст.",
  },
  {
    id: "faq-7",
    question: "Что вы делаете после запуска?",
    answer:
      "Мы сопровождаем рост системы, отслеживаем эффективность и постепенно расширяем её функциональность.",
  },
  {
    id: "faq-8",
    question: "Можем ли мы интегрировать решение с текущими сервисами?",
    answer:
      "Да. Мы прорабатываем интеграции с существующей инфраструктурой и делаем их управляемыми.",
  },
  {
    id: "faq-9",
    question: "Насколько это масштабируемо?",
    answer:
      "Архитектура строится так, чтобы решение могло расти вместе с вашим бизнесом и новыми задачами.",
  },
  {
    id: "faq-10",
    question: "С чего начинается сотрудничество?",
    answer:
      "С короткой консультации и анализа текущих процессов. После этого мы формируем стратегию и дорожную карту.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState(-1);
  const reduce = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-6 py-24 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-1440">
        <SectionHeading
          eyebrow="FAQ"
          title="Частые вопросы о внедрении"
          description="Ниже — ответы на вопросы, которые чаще всего возникают у руководителей и продуктовых команд на старте сотрудничества."
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }),
          }}
        />

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openId === index;
            return (
              <div
                key={item.id}
                className="surface-panel overflow-hidden rounded-[24px]"
              >
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-medium text-slate-100 sm:px-8"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    reduce ? (
                      <div
                        id={`${item.id}-panel`}
                        className="overflow-hidden px-6 pb-6 text-sm leading-7 text-slate-300 sm:px-8"
                      >
                        {item.answer}
                      </div>
                    ) : (
                      <motion.div
                        id={`${item.id}-panel`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-7 text-slate-300 sm:px-8">
                          {item.answer}
                        </p>
                      </motion.div>
                    )
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
