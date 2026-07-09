"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { SectionEyebrow } from "./ui/decorative-elements";

type ScenarioId =
  | "sales"
  | "marketing"
  | "documents"
  | "manufacturing"
  | "logistics"
  | "service";
type ViewportMode = "desktop" | "tablet" | "mobile";

type ScenarioNode = {
  id: string;
  label: string;
  desktop: { x: number; y: number };
  tablet: { x: number; y: number };
  mobile: { x: number; y: number };
};

type Scenario = {
  id: ScenarioId;
  name: string;
  challenge: string;
  solution: string;
  result: string;
  nodes: ScenarioNode[];
};

const scenarios: Scenario[] = [
  {
    id: "sales",
    name: "Продажи",
    challenge: "Сделки теряются в ручных согласованиях.",
    solution: "AI координирует лиды, встречи и контекст.",
    result: "Выше конверсия и быстрее закрытие.",
    nodes: [
      {
        id: "crm",
        label: "CRM",
        desktop: { x: 82, y: 18 },
        tablet: { x: 82, y: 20 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "signals",
        label: "Сигналы",
        desktop: { x: 73, y: 78 },
        tablet: { x: 74, y: 78 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "follow-up",
        label: "Поток",
        desktop: { x: 20, y: 72 },
        tablet: { x: 22, y: 72 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
  {
    id: "marketing",
    name: "Маркетинг",
    challenge: "Контент создаетя медленно и хаотично.",
    solution: "Контент-система синхронизирует кампании и материалы.",
    result: "Больше охвата при меньшей нагрузке.",
    nodes: [
      {
        id: "content",
        label: "Контент",
        desktop: { x: 82, y: 22 },
        tablet: { x: 82, y: 24 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "channels",
        label: "Каналы",
        desktop: { x: 74, y: 76 },
        tablet: { x: 76, y: 76 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "audience",
        label: "Аудитория",
        desktop: { x: 20, y: 67 },
        tablet: { x: 20, y: 70 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
  {
    id: "documents",
    name: "Документы",
    challenge: "Согласования теряют скорость и контроль.",
    solution: "Нейросеть структурирует документы и маршруты.",
    result: "Меньше ошибок и быстрее принятие.",
    nodes: [
      {
        id: "docflow",
        label: "Поток",
        desktop: { x: 84, y: 18 },
        tablet: { x: 84, y: 20 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "knowledge",
        label: "Знания",
        desktop: { x: 74, y: 76 },
        tablet: { x: 74, y: 76 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "review",
        label: "Согласование",
        desktop: { x: 18, y: 70 },
        tablet: { x: 20, y: 70 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
  {
    id: "manufacturing",
    name: "Производство",
    challenge: "Операции ломаются из-за разрозненных данных.",
    solution: "AI объединяет планирование, состояние и ресурсы.",
    result: "Более стабильный выпуск и ниже издержки.",
    nodes: [
      {
        id: "plans",
        label: "Планы",
        desktop: { x: 82, y: 18 },
        tablet: { x: 82, y: 20 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "ops",
        label: "Операции",
        desktop: { x: 74, y: 78 },
        tablet: { x: 74, y: 78 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "quality",
        label: "Качество",
        desktop: { x: 20, y: 69 },
        tablet: { x: 20, y: 70 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
  {
    id: "logistics",
    name: "Логистика",
    challenge: "Маршруты и статусы управляются вручную.",
    solution: "Система прогнозирует нагрузку и синхронизует цепочки.",
    result: "Точнее доставка и быстрее реакции.",
    nodes: [
      {
        id: "routes",
        label: "Маршруты",
        desktop: { x: 82, y: 20 },
        tablet: { x: 82, y: 24 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "fleet",
        label: "Ресурсы",
        desktop: { x: 74, y: 76 },
        tablet: { x: 74, y: 76 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "status",
        label: "Статус",
        desktop: { x: 20, y: 70 },
        tablet: { x: 20, y: 70 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
  {
    id: "service",
    name: "Сервис",
    challenge: "Клиенты ждут ответа, а команда перегружена.",
    solution: "AI-ассистенты сопровождают запросы и решения.",
    result: "Лучший сервис без роста затрат.",
    nodes: [
      {
        id: "requests",
        label: "Запросы",
        desktop: { x: 82, y: 18 },
        tablet: { x: 82, y: 22 },
        mobile: { x: 54, y: 24 },
      },
      {
        id: "knowledge-base",
        label: "База",
        desktop: { x: 74, y: 78 },
        tablet: { x: 74, y: 78 },
        mobile: { x: 54, y: 42 },
      },
      {
        id: "resolution",
        label: "Решение",
        desktop: { x: 20, y: 68 },
        tablet: { x: 20, y: 70 },
        mobile: { x: 54, y: 60 },
      },
    ],
  },
];

function ScenarioTabButton({
  label,
  isActive,
  onSelect,
  reduce,
}: {
  label: string;
  isActive: boolean;
  onSelect: () => void;
  reduce: boolean;
}) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onSelect}
      whileHover={!reduce ? { y: -2, scale: 1.01 } : undefined}
      whileTap={!reduce ? { scale: 0.98 } : undefined}
      transition={
        !reduce ? { type: "spring", stiffness: 260, damping: 24 } : undefined
      }
      role="tab"
      aria-selected={isActive}
      className={`rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl transition-colors ${
        isActive
          ? "border-cyan-400/35 bg-cyan-400/12 text-cyan-100 shadow-[0_0_24px_rgba(46,199,255,0.12)]"
          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/20 hover:text-white"
      }`}
    >
      {label}
    </motion.button>
  );
}

function ScenarioVisual({
  scenario,
  viewport,
  reduce,
}: {
  scenario: Scenario;
  viewport: ViewportMode;
  reduce: boolean;
}) {
  const activePositions =
    viewport === "desktop"
      ? "desktop"
      : viewport === "tablet"
        ? "tablet"
        : "mobile";
  const positions = scenario.nodes.map((node) => node[activePositions]);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(46,199,255,0.16),transparent_32%),linear-gradient(135deg,rgba(8,16,29,0.96),rgba(4,9,19,0.98))] p-4 sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.12),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.12),transparent_24%)]" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[40px]"
        animate={
          !reduce
            ? { opacity: [0.38, 0.7, 0.38], scale: [0.95, 1.06, 0.95] }
            : undefined
        }
        transition={
          !reduce
            ? { duration: 8, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20 bg-[radial-gradient(circle,rgba(46,199,255,0.16),transparent_70%)]"
        animate={
          !reduce
            ? { rotate: [0, 4, 0], y: [0, -8, 0], scale: [1, 1.01, 1] }
            : undefined
        }
        transition={
          !reduce
            ? { duration: 14, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[146px] w-[146px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_85px_rgba(46,199,255,0.34)]"
        animate={
          !reduce
            ? { scale: [1, 1.035, 1], opacity: [0.95, 1, 0.95] }
            : undefined
        }
        transition={
          !reduce
            ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[176px] w-[176px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20"
        animate={
          !reduce ? { rotate: [0, 360], scale: [1, 1.02, 1] } : undefined
        }
        transition={
          !reduce
            ? { duration: 24, repeat: Infinity, ease: "linear" }
            : undefined
        }
      />
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-100/90">
          AI Core
        </span>
        <span className="mt-2 text-xs text-slate-200/90">
          Живая инфраструктура
        </span>
      </div>

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {scenario.nodes.map((node, index) => {
          const position = node[activePositions];
          return (
            <motion.path
              key={`${scenario.id}-${node.id}-line`}
              d={`M 50 50 L ${position.x} ${position.y}`}
              fill="none"
              stroke="rgba(94, 231, 255, 0.5)"
              strokeWidth={1.35}
              strokeLinecap="round"
              strokeDasharray="7 9"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={
                !reduce
                  ? {
                      pathLength: 1,
                      opacity: [0.2, 0.7, 0.2],
                      strokeDashoffset: [0, -30, 0],
                    }
                  : { pathLength: 1, opacity: 0.55 }
              }
              transition={
                !reduce
                  ? {
                      duration: 0.8,
                      delay: index * 0.08,
                      repeat: Infinity,
                      repeatDelay: 4.4,
                      ease: "easeInOut",
                    }
                  : undefined
              }
            />
          );
        })}
      </svg>

      <div className="relative aspect-square w-full max-w-[760px]">
        {scenario.nodes.map((node, index) => {
          const position = node[activePositions];
          return (
            <motion.button
              key={`${scenario.id}-${node.id}`}
              type="button"
              aria-label={`${scenario.name}: ${node.label}`}
              whileHover={
                !reduce
                  ? { scale: 1.08, boxShadow: "0 0 24px rgba(46,199,255,0.26)" }
                  : undefined
              }
              whileTap={!reduce ? { scale: 0.98 } : undefined}
              transition={
                !reduce
                  ? {
                      type: "spring",
                      stiffness: 240,
                      damping: 24,
                      delay: index * 0.07,
                    }
                  : undefined
              }
              className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-center text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cyan-100 shadow-[0_16px_46px_rgba(2,8,23,0.24)] backdrop-blur-xl"
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="max-w-[3.65ch] leading-4">{node.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function ScenarioInfoPanel({ scenario }: { scenario: Scenario }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/60 p-5 shadow-[0_18px_70px_rgba(2,8,23,0.24)] backdrop-blur-2xl sm:p-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(46,199,255,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.1),transparent_28%)]" />
      <div className="relative z-10 space-y-4">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
            Сценарий
          </p>
          <h3 className="mt-2 text-[1.28rem] font-semibold text-white">
            {scenario.name}
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
              Бизнес-задача
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {scenario.challenge}
            </p>
          </div>
          <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
              Решение NeuroXen
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {scenario.solution}
            </p>
          </div>
          <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
              Результат
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {scenario.result}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function BusinessScenariosSection() {
  const [activeScenario, setActiveScenario] = useState<ScenarioId>("sales");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const reduce = useReducedMotion();

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 640) {
        setViewport("mobile");
      } else if (window.innerWidth < 1024) {
        setViewport("tablet");
      } else {
        setViewport("desktop");
      }
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const activeScenarioData = useMemo(
    () =>
      scenarios.find((scenario) => scenario.id === activeScenario) ??
      scenarios[0],
    [activeScenario],
  );

  return (
    <section
      id="business-scenarios"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.08),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.08),transparent_36%)]" />
      <div className="mx-auto flex max-w-1440 flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[940px]"
        >
          <SectionEyebrow label="Как NeuroXen работает в вашем бизнесе" />
          <h2 className="mt-5 max-w-[14ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.02] text-white sm:text-[2.85rem] lg:text-[3.6rem]">
            Одна интеллектуальная система перестраивает каждую операцию.
          </h2>
          <p className="mt-5 max-w-[780px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Переключайте сценарии и наблюдайте, как NeuroXen перестраивает
            продажи, маркетинг, документы, производство, логистику и сервис в
            единый живой контур.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="surface-panel relative overflow-hidden rounded-[2.8rem] p-6 sm:p-8 lg:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(0,245,255,0.08),transparent_24%),radial-gradient(circle_at_75%_80%,rgba(107,77,255,0.08),transparent_24%)]" />
          <div className="relative z-10 flex flex-col gap-6">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Сценарии работы NeuroXen"
            >
              {scenarios.map((scenario) => (
                <ScenarioTabButton
                  key={scenario.id}
                  label={scenario.name}
                  isActive={scenario.id === activeScenario}
                  onSelect={() => setActiveScenario(scenario.id)}
                  reduce={Boolean(reduce)}
                />
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <ScenarioVisual
                scenario={activeScenarioData}
                viewport={viewport}
                reduce={Boolean(reduce)}
              />
              <AnimatePresence mode="wait">
                <ScenarioInfoPanel
                  key={activeScenarioData.id}
                  scenario={activeScenarioData}
                />
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
