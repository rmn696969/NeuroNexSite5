"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionEyebrow } from "./ui/decorative-elements";
import AutoImage from "./ui/auto-image";

const cases = [
  {
    category: "Производственная компания",
    title: "Автоматизация обработки входящих обращений",
    challenge:
      "Большой поток заявок, длительное время ответа, потеря потенциальных клиентов.",
    solution:
      "Внедрение AI-продавца, автоматическая обработка обращений и маршрутизация запросов.",
    results: [
      "Ответ клиентам 24/7",
      "Сокращение времени обработки на 68%",
      "Увеличение количества обработанных обращений",
    ],
    placeholder: "AI Sales Infrastructure",
    reverse: false,
  },
  {
    category: "Сервисная компания",
    title: "Интеллектуальная автоматизация внутренних процессов",
    challenge: "Много ручных операций и согласований.",
    solution: "Создание единой цифровой инфраструктуры.",
    results: [
      "Автоматизация повторяющихся задач",
      "Быстрые согласования",
      "Снижение нагрузки на сотрудников",
    ],
    placeholder: "Business Automation",
    reverse: true,
  },
  {
    category: "Маркетинговое агентство",
    title: "AI-контент и цифровой маркетинг",
    challenge: "Большие сроки подготовки материалов.",
    solution: "AI-маркетолог и автоматизированное создание контента.",
    results: [
      "Более быстрый выпуск материалов",
      "Рост эффективности команды",
      "Масштабирование без увеличения штата",
    ],
    placeholder: "Content Factory",
    reverse: false,
  },
];

function CaseStudyCard({
  category,
  title,
  challenge,
  solution,
  results,
  placeholder,
  reverse,
}: {
  category: string;
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  placeholder: string;
  reverse: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="surface-panel overflow-hidden"
    >
      <div
        className={`grid gap-8 p-8 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:p-12 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div className="relative min-h-[320px] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(8,16,29,0.92),rgba(4,9,19,0.95))] p-6">
          <AutoImage
            alt={placeholder}
            className="absolute inset-0 rounded-[24px] -z-10"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
          <div className="absolute left-[8%] top-[16%] h-[180px] w-[180px] rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl" />
          <div className="absolute right-[12%] top-[20%] h-[150px] w-[150px] rounded-full border border-violet-500/20 bg-violet-500/10 blur-3xl" />
          <div className="absolute left-[24%] top-[36%] h-[220px] w-[220px] rounded-full border border-cyan-300/25" />
          <div className="absolute left-[50%] top-[54%] h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(41,182,255,0.3)]" />
          <div className="absolute inset-x-[14%] bottom-[12%] h-[84px] rounded-[999px] border border-cyan-400/15 bg-cyan-400/5 blur-2xl" />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-300">
              {category}
            </p>
            <h3 className="mt-4 font-['var(--font-space-grotesk)'] text-[1.55rem] font-semibold leading-[1.05] text-white sm:text-[2rem]">
              {title}
            </h3>
            <div className="mt-6 space-y-6 text-[0.98rem] leading-8 text-slate-300 sm:text-[1.02rem]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Вызов
                </p>
                <p className="mt-2">{challenge}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Решение
                </p>
                <p className="mt-2">{solution}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Результаты
                </p>
                <ul className="mt-3 space-y-3">
                  {results.map((result) => (
                    <li key={result} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(41,182,255,0.4)]" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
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
          <SectionEyebrow label="Кейсы" />
          <h2 className="mt-5 max-w-[13ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.04] text-white sm:text-[2.8rem] lg:text-[3.5rem]">
            Как компании меняют свой бизнес с NeuroXen
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Каждая компания приходит с разными задачами, но получает единый
            результат — более быстрые процессы, снижение нагрузки на команду и
            устойчивый рост.
          </p>
        </motion.div>

        <div className="space-y-8">
          {cases.map((item) => (
            <CaseStudyCard key={item.title} {...item} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="surface-panel relative overflow-hidden p-8 sm:p-10 lg:p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.14),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.13),transparent_28%)]" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[720px]">
              <h3 className="font-['var(--font-space-grotesk)'] text-[1.7rem] font-semibold leading-[1.05] text-white sm:text-[2.2rem]">
                Следующий успешный кейс может быть вашим.
              </h3>
              <p className="mt-4 text-[1rem] leading-8 text-slate-300 sm:text-[1.05rem]">
                Мы анализируем процессы компании, проектируем цифровую
                инфраструктуру и внедряем интеллектуальные решения, которые
                приносят измеримый результат.
              </p>
            </div>
            <Link href="#contact" className="button-primary px-6 py-3 text-sm">
              Обсудить проект
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
