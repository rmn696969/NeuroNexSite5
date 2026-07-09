"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AmbientGlow,
  GridTexture,
  SectionEyebrow,
} from "./ui/decorative-elements";

type EventItem = {
  title: string;
  detail: string;
  destination: string;
};

type FeedItem = {
  text: string;
  accent: string;
};

type MetricItem = {
  label: string;
  value: number;
  suffix: string;
  step: number;
};

const eventStream: EventItem[] = [
  {
    title: "Новое обращение клиента",
    detail: "Поток заявок синхронизирован с CRM и сервисной командой.",
    destination: "Поддержка клиентов",
  },
  {
    title: "Документ принят к обработке",
    detail: "Контракт распределён по нужным задачам и маршрутам.",
    destination: "Документооборот",
  },
  {
    title: "Заказ обновлён в системе",
    detail: "Оперативный контур обновил статус и пересчитал приоритет.",
    destination: "Логистика",
  },
  {
    title: "Пакет аналитики обновлён",
    detail: "Сводка по эффективности отправлена в центр управления.",
    destination: "Аналитика",
  },
  {
    title: "Согласование завершено",
    detail: "Решение передано в следующий этап без ручной перепроверки.",
    destination: "Операции",
  },
];

const intelligenceFeed: FeedItem[] = [
  {
    text: "Рутина автоматизирована с минимальной задержкой.",
    accent: "Автоматизация",
  },
  {
    text: "Документы классифицированы и маршрутизированы.",
    accent: "Контроль",
  },
  { text: "Заявка клиента проанализирована за секунды.", accent: "Сервис" },
  { text: "Сделка выявлена по сигнальным данным.", accent: "Продажи" },
  {
    text: "Рабочий поток оптимизирован в реальном времени.",
    accent: "Операции",
  },
];

const statusItems = [
  { label: "Автоматизация", value: 98 },
  { label: "Аналитика", value: 99 },
  { label: "Инфраструктура", value: 100 },
];

const baseMetrics: MetricItem[] = [
  { label: "Документов обработано", value: 12480, suffix: "+", step: 6 },
  { label: "Запросов клиентов", value: 2860, suffix: "+", step: 3 },
  { label: "Автоматизировано задач", value: 1940, suffix: "+", step: 4 },
  { label: "Принято решений", value: 820, suffix: "+", step: 2 },
  { label: "Рост эффективности", value: 176, suffix: "%", step: 1 },
];

const subsystems = [
  { label: "Продажи", x: "14%", y: "24%" },
  { label: "Документы", x: "24%", y: "78%" },
  { label: "Сервис", x: "74%", y: "18%" },
  { label: "Операции", x: "78%", y: "72%" },
  { label: "Аналитика", x: "50%", y: "12%" },
  { label: "Логистика", x: "50%", y: "88%" },
];

export function AICommandCenterSection() {
  const reduce = useReducedMotion();
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [activeFeedIndex, setActiveFeedIndex] = useState(0);
  const [pulseTick, setPulseTick] = useState(0);
  const [metrics, setMetrics] = useState(baseMetrics);

  useEffect(() => {
    const eventTimer = window.setInterval(() => {
      setActiveEventIndex((current) => (current + 1) % eventStream.length);
      setPulseTick((current) => current + 1);
    }, 3200);

    const feedTimer = window.setInterval(() => {
      setActiveFeedIndex((current) => (current + 1) % intelligenceFeed.length);
    }, 2400);

    const metricTimer = window.setInterval(() => {
      setMetrics((current) =>
        current.map((item) => ({ ...item, value: item.value + item.step })),
      );
    }, 1800);

    return () => {
      window.clearInterval(eventTimer);
      window.clearInterval(feedTimer);
      window.clearInterval(metricTimer);
    };
  }, []);

  const activeEvent = eventStream[activeEventIndex];
  const activeFeed = intelligenceFeed[activeFeedIndex];

  const pulsePaths = useMemo(
    () => ["M 12 50 C 24 50, 34 48, 48 50", "M 52 50 C 66 50, 76 48, 88 50"],
    [],
  );

  return (
    <section
      id="command-center"
      aria-labelledby="command-center-title"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <AmbientGlow />
      <GridTexture />

      <div className="mx-auto flex max-w-1440 flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[920px]"
        >
          <SectionEyebrow label="AI Command Center" />
          <h2
            id="command-center-title"
            className="mt-5 max-w-[14ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.03] text-white sm:text-[2.8rem] lg:text-[3.6rem]"
          >
            Наблюдайте, как NeuroXen координирует процессы компании в режиме
            реального времени.
          </h2>
          <p className="mt-5 max-w-[760px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Живая симуляция операционного центра показывает, как заявки,
            документы, аналитика и рабочие потоки сливаются в единый
            интеллектуальный контур.
          </p>
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.15fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="surface-panel flex flex-col gap-4 rounded-[28px] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
                  Живая активность
                </p>
                <h3 className="mt-2 text-[1.2rem] font-semibold text-white">
                  Бизнес-события
                </h3>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-cyan-200">
                In motion
              </div>
            </div>

            <div className="space-y-3" aria-live="polite">
              {eventStream.map((event, index) => {
                const isActive = index === activeEventIndex;
                return (
                  <motion.div
                    key={`${event.title}-${index}`}
                    initial={false}
                    animate={
                      isActive
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0.55, y: 4, scale: 0.98 }
                    }
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`rounded-[20px] border px-4 py-4 backdrop-blur-xl ${isActive ? "border-cyan-400/30 bg-cyan-400/12 shadow-[0_0_32px_rgba(46,199,255,0.18)]" : "border-white/10 bg-white/[0.03]"}`}
                  >
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-cyan-200">
                      {event.destination}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {event.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {event.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="surface-panel relative overflow-hidden rounded-[32px] p-6 sm:p-8 lg:p-10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="flex flex-wrap items-center justify-center gap-3 text-center">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-cyan-200">
                  Реальное время
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Координация процессов
                </span>
              </div>

              <div className="relative flex h-[340px] w-full max-w-[360px] items-center justify-center sm:h-[400px] sm:max-w-[420px]">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {pulsePaths.map((path, index) => (
                    <motion.path
                      key={`${path}-${index}`}
                      d={path}
                      fill="none"
                      stroke="rgba(94,231,255,0.55)"
                      strokeWidth="0.75"
                      strokeLinecap="round"
                      pathLength={1}
                      initial={{ pathLength: 0, opacity: 0.2 }}
                      animate={
                        reduce
                          ? { pathLength: 1, opacity: 0.45 }
                          : { pathLength: 1, opacity: [0.18, 0.55, 0.18] }
                      }
                      transition={
                        reduce
                          ? undefined
                          : {
                              duration: 1.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.18,
                            }
                      }
                    />
                  ))}

                  {subsystems.map((subsystem, index) => {
                    const isLeft = index % 2 === 0;
                    const lineD = `M 50 50 C ${isLeft ? 35 : 65} ${isLeft ? 32 : 30}, ${subsystem.x.replace("%", "")} ${subsystem.y.replace("%", "")}`;
                    return (
                      <motion.path
                        key={subsystem.label}
                        d={lineD}
                        fill="none"
                        stroke="rgba(46,199,255,0.2)"
                        strokeWidth="0.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={
                          reduce
                            ? { pathLength: 1, opacity: 0.35 }
                            : {
                                pathLength: [0, 1, 1],
                                opacity: [0.2, 0.35, 0.2],
                              }
                        }
                        transition={
                          reduce
                            ? undefined
                            : {
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: index * 0.16,
                              }
                        }
                      />
                    );
                  })}
                </svg>

                <motion.div
                  animate={
                    reduce ? undefined : { y: [0, -8, 0], scale: [1, 1.01, 1] }
                  }
                  transition={
                    reduce
                      ? undefined
                      : { duration: 6, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="relative h-[220px] w-[220px] rounded-full border border-cyan-400/25 bg-[radial-gradient(circle,_rgba(46,199,255,0.16),_transparent_70%)] shadow-[0_0_140px_rgba(46,199,255,0.2)] sm:h-[250px] sm:w-[250px]"
                >
                  <motion.div
                    className="absolute inset-[14%] rounded-full border border-cyan-400/25"
                    animate={
                      reduce
                        ? undefined
                        : { rotate: [0, 360], scale: [0.98, 1.01, 0.98] }
                    }
                    transition={
                      reduce
                        ? undefined
                        : { duration: 18, repeat: Infinity, ease: "linear" }
                    }
                  />
                  <motion.div
                    className="absolute inset-[30%] rounded-full border border-cyan-300/25"
                    animate={
                      reduce
                        ? undefined
                        : { rotate: [360, 0], scale: [1, 0.98, 1] }
                    }
                    transition={
                      reduce
                        ? undefined
                        : { duration: 12, repeat: Infinity, ease: "linear" }
                    }
                  />
                  <motion.div
                    className="absolute inset-[10%] rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_90px_rgba(46,199,255,0.3)]"
                    animate={
                      reduce
                        ? undefined
                        : { scale: [0.96, 1.03, 0.96], opacity: [0.9, 1, 0.9] }
                    }
                    transition={
                      reduce
                        ? undefined
                        : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                    }
                  />
                  <motion.div
                    className="absolute inset-[22%] rounded-full border border-white/20"
                    animate={
                      reduce
                        ? undefined
                        : {
                            opacity: [0.2, 0.7, 0.2],
                            scale: [0.92, 1.04, 0.92],
                          }
                    }
                    transition={
                      reduce
                        ? undefined
                        : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                    }
                  />
                </motion.div>

                {subsystems.map((subsystem) => (
                  <div
                    key={subsystem.label}
                    className="absolute rounded-full border border-cyan-400/20 bg-slate-950/80 px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-200 backdrop-blur-xl"
                    style={{
                      left: subsystem.x,
                      top: subsystem.y,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {subsystem.label}
                  </div>
                ))}
              </div>

              <div className="w-full rounded-[24px] border border-white/10 bg-slate-950/60 p-4 text-center backdrop-blur-xl">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
                  Поток данных
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {activeEvent.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {activeEvent.detail}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="surface-panel flex flex-col gap-4 rounded-[28px] p-6 sm:p-7"
          >
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
                Система Intelligence
              </p>
              <h3 className="mt-2 text-[1.2rem] font-semibold text-white">
                Живой поток рекомендаций
              </h3>
            </div>

            <div
              className="rounded-[24px] border border-white/10 bg-slate-950/50 p-4 backdrop-blur-xl"
              aria-live="polite"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
                {activeFeed.accent}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                {activeFeed.text}
              </p>
            </div>

            <div className="space-y-3">
              {statusItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                    <span>{item.label}</span>
                    <span className="font-semibold text-white">
                      {item.value}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {metrics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
                    {item.label}
                  </p>
                  <motion.p
                    key={`${item.label}-${item.value}`}
                    initial={{ opacity: 0.8, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 text-[1.35rem] font-semibold text-white"
                  >
                    {item.value.toLocaleString("ru-RU")}
                    {item.suffix}
                  </motion.p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="surface-panel relative overflow-hidden rounded-[32px] p-8 sm:p-10 lg:p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.12),transparent_28%)]" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <h3 className="font-['var(--font-space-grotesk)'] text-[1.7rem] font-semibold leading-[1.05] text-white sm:text-[2.2rem]">
                Готовы увидеть NeuroXen в работе именно для вашего бизнеса?
              </h3>
              <p className="mt-4 text-[1rem] leading-8 text-slate-300 sm:text-[1.05rem]">
                Мы покажем, как интеллектуальная координация процессов сокращает
                ручную нагрузку и ускоряет принятие решений.
              </p>
            </div>
            <Link href="#contact" className="button-primary px-6 py-3 text-sm">
              Запросить персональную демонстрацию
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
