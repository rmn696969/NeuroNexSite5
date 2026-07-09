"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { SectionEyebrow } from "./ui/decorative-elements";

type NodeId =
  | "requests"
  | "documents"
  | "processes"
  | "automation"
  | "analytics"
  | "growth";

type InfrastructureNode = {
  id: NodeId;
  title: string;
  benefit: string;
  desktop: { x: number; y: number };
  tablet: { x: number; y: number };
};

const nodes: InfrastructureNode[] = [
  {
    id: "requests",
    title: "Обращения",
    benefit: "Более быстрый и точный клиентский сервис.",
    desktop: { x: 18, y: 18 },
    tablet: { x: 20, y: 20 },
  },
  {
    id: "documents",
    title: "Документы",
    benefit: "Единое пространство знаний и согласований.",
    desktop: { x: 82, y: 20 },
    tablet: { x: 80, y: 22 },
  },
  {
    id: "processes",
    title: "Бизнес-процессы",
    benefit: "Стабильные операционные потоки без ручного контроля.",
    desktop: { x: 12, y: 50 },
    tablet: { x: 15, y: 52 },
  },
  {
    id: "automation",
    title: "Автоматизация",
    benefit: "Рутинные действия выполняются непрерывно и точно.",
    desktop: { x: 88, y: 50 },
    tablet: { x: 85, y: 52 },
  },
  {
    id: "analytics",
    title: "Аналитика",
    benefit: "Лучшие решения на основе живых данных.",
    desktop: { x: 24, y: 82 },
    tablet: { x: 24, y: 82 },
  },
  {
    id: "growth",
    title: "Рост бизнеса",
    benefit: "Масштабирование без дополнительной нагрузки на команду.",
    desktop: { x: 76, y: 82 },
    tablet: { x: 76, y: 82 },
  },
];

function NodeButton({
  node,
  isActive,
  onActivate,
  reduce,
  layout,
}: {
  node: InfrastructureNode;
  isActive: boolean;
  onActivate: (id: NodeId) => void;
  reduce: boolean;
  layout: "desktop" | "tablet";
}) {
  const position = layout === "desktop" ? node.desktop : node.tablet;

  return (
    <motion.button
      type="button"
      onMouseEnter={() => onActivate(node.id)}
      onFocus={() => onActivate(node.id)}
      aria-pressed={isActive}
      aria-label={`${node.title}. ${node.benefit}`}
      whileHover={!reduce ? { scale: 1.05, y: -2 } : undefined}
      whileTap={!reduce ? { scale: 0.98 } : undefined}
      transition={
        !reduce ? { type: "spring", stiffness: 220, damping: 24 } : undefined
      }
      className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/70 px-4 py-3 text-left text-sm font-medium text-slate-100 shadow-[0_18px_60px_rgba(2,8,23,0.28)] backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${isActive ? "border-cyan-400/40 bg-cyan-400/12 shadow-[0_0_36px_rgba(46,199,255,0.2)]" : "hover:border-cyan-400/24 hover:bg-cyan-400/8"}`}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
    >
      <span className="block text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-cyan-200/90">
        {node.title}
      </span>
      <span className="mt-1 block text-[0.74rem] text-slate-300 group-hover:text-slate-100">
        {node.benefit}
      </span>
    </motion.button>
  );
}

export function InfrastructureSection() {
  const [activeNode, setActiveNode] = useState<NodeId>("requests");
  const reduce = useReducedMotion();

  const activeData = useMemo(
    () => nodes.find((node) => node.id === activeNode) ?? nodes[0],
    [activeNode],
  );

  return (
    <section
      id="infrastructure"
      className="relative isolate overflow-hidden px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(41,182,255,0.07),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(107,77,255,0.07),transparent_34%)]" />
      <div className="mx-auto flex max-w-1440 flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[900px]"
        >
          <SectionEyebrow label="Интеллектуальная инфраструктура бизнеса" />
          <h2 className="mt-5 max-w-[13ch] font-['var(--font-space-grotesk)'] text-[2.15rem] font-semibold leading-[1.04] text-white sm:text-[2.8rem] lg:text-[3.6rem]">
            Каждое направление связано в одну живую цифровую систему.
          </h2>
          <p className="mt-5 max-w-[720px] text-[1.02rem] leading-8 text-slate-300 sm:text-[1.08rem]">
            Внутренние потоки, документы, коммуникации и аналитика работают как
            единый интеллектуальный контур — быстрее, точнее и устойчивее.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="surface-panel relative overflow-hidden rounded-[2.8rem] p-6 sm:p-8 lg:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,245,255,0.1),transparent_24%),radial-gradient(circle_at_70%_80%,rgba(107,77,255,0.1),transparent_24%)]" />
          <motion.div
            className="absolute left-1/2 top-8 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[140px]"
            animate={
              !reduce
                ? { opacity: [0.18, 0.42, 0.18], scale: [0.95, 1.04, 0.95] }
                : undefined
            }
            transition={
              !reduce
                ? { duration: 18, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
          />

          <div className="relative z-10 mx-auto max-w-[1100px]">
            <div className="relative mx-auto hidden aspect-square w-full max-w-[760px] lg:block">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {nodes.map((node) => {
                  const isActive = activeNode === node.id;
                  return (
                    <motion.path
                      key={`${node.id}-line`}
                      d={`M 50 50 L ${node.desktop.x} ${node.desktop.y}`}
                      fill="none"
                      stroke={isActive ? "#5ee7ff" : "rgba(94, 231, 255, 0.35)"}
                      strokeWidth={isActive ? 1.8 : 1.2}
                      strokeLinecap="round"
                      strokeDasharray="8 10"
                      initial={{ opacity: 0.28 }}
                      animate={
                        !reduce
                          ? {
                              opacity: [0.24, isActive ? 0.95 : 0.48, 0.24],
                              strokeDashoffset: [0, -80, 0],
                            }
                          : { opacity: isActive ? 0.9 : 0.35 }
                      }
                      transition={
                        !reduce
                          ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                          : undefined
                      }
                    />
                  );
                })}
              </svg>

              <motion.div
                className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/25 bg-[radial-gradient(circle,_rgba(46,199,255,0.16),_transparent_68%)] shadow-[0_0_120px_rgba(46,199,255,0.18)]"
                animate={
                  !reduce
                    ? {
                        y: [0, -8, 0],
                        rotate: [0, 0.3, 0],
                        scale: [1, 1.01, 1],
                      }
                    : undefined
                }
                transition={
                  !reduce
                    ? { duration: 14, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[152px] w-[152px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_90px_rgba(46,199,255,0.36)]"
                animate={
                  !reduce
                    ? { scale: [1, 1.03, 1], opacity: [0.95, 1, 0.95] }
                    : undefined
                }
                transition={
                  !reduce
                    ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[182px] w-[182px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/25"
                animate={
                  !reduce
                    ? { rotate: [0, 360], scale: [1, 1.02, 1] }
                    : undefined
                }
                transition={
                  !reduce
                    ? { duration: 24, repeat: Infinity, ease: "linear" }
                    : undefined
                }
              />
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-cyan-200/90">
                  AI Core
                </span>
                <span className="mt-2 text-sm text-slate-200/90">
                  Intelligent business layer
                </span>
              </div>

              {nodes.map((node) => (
                <NodeButton
                  key={node.id}
                  node={node}
                  isActive={activeNode === node.id}
                  onActivate={setActiveNode}
                  reduce={Boolean(reduce)}
                  layout="desktop"
                />
              ))}
            </div>

            <div className="relative mx-auto hidden aspect-square w-full max-w-[620px] md:block lg:hidden">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {nodes.map((node) => {
                  const isActive = activeNode === node.id;
                  return (
                    <motion.path
                      key={`${node.id}-line-tablet`}
                      d={`M 50 50 L ${node.tablet.x} ${node.tablet.y}`}
                      fill="none"
                      stroke={isActive ? "#5ee7ff" : "rgba(94, 231, 255, 0.32)"}
                      strokeWidth={isActive ? 1.5 : 1}
                      strokeLinecap="round"
                      strokeDasharray="7 8"
                      initial={{ opacity: 0.24 }}
                      animate={
                        !reduce
                          ? {
                              opacity: [0.2, isActive ? 0.9 : 0.45, 0.2],
                              strokeDashoffset: [0, -70, 0],
                            }
                          : { opacity: isActive ? 0.8 : 0.3 }
                      }
                      transition={
                        !reduce
                          ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                          : undefined
                      }
                    />
                  );
                })}
              </svg>

              <motion.div
                className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/25 bg-[radial-gradient(circle,_rgba(46,199,255,0.14),_transparent_68%)] shadow-[0_0_90px_rgba(46,199,255,0.16)]"
                animate={
                  !reduce
                    ? {
                        y: [0, -6, 0],
                        rotate: [0, 0.22, 0],
                        scale: [1, 1.008, 1],
                      }
                    : undefined
                }
                transition={
                  !reduce
                    ? { duration: 13, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[124px] w-[124px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_70px_rgba(46,199,255,0.3)]"
                animate={
                  !reduce
                    ? { scale: [1, 1.025, 1], opacity: [0.92, 1, 0.92] }
                    : undefined
                }
                transition={
                  !reduce
                    ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
              />
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-cyan-200/90">
                  AI Core
                </span>
              </div>

              {nodes.map((node) => (
                <NodeButton
                  key={`${node.id}-tablet`}
                  node={node}
                  isActive={activeNode === node.id}
                  onActivate={setActiveNode}
                  reduce={Boolean(reduce)}
                  layout="tablet"
                />
              ))}
            </div>

            <div className="block space-y-3 md:hidden">
              {nodes.map((node) => (
                <motion.button
                  key={`${node.id}-mobile`}
                  type="button"
                  onFocus={() => setActiveNode(node.id)}
                  onMouseEnter={() => setActiveNode(node.id)}
                  aria-pressed={activeNode === node.id}
                  aria-label={`${node.title}. ${node.benefit}`}
                  whileHover={!reduce ? { y: -2, scale: 1.01 } : undefined}
                  transition={
                    !reduce
                      ? { type: "spring", stiffness: 220, damping: 26 }
                      : undefined
                  }
                  className={`flex w-full items-start justify-between rounded-[20px] border px-4 py-4 text-left backdrop-blur-xl ${activeNode === node.id ? "border-cyan-400/30 bg-cyan-400/10" : "border-white/10 bg-white/[0.03]"}`}
                >
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                      {node.title}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      {node.benefit}
                    </p>
                  </div>
                  <div
                    className={`mt-1 h-2.5 w-2.5 rounded-full ${activeNode === node.id ? "bg-cyan-300 shadow-[0_0_16px_rgba(46,199,255,0.5)]" : "bg-white/25"}`}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div
            id="infrastructure-panel"
            key={activeData.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-20 mx-auto mt-8 max-w-[760px] rounded-[24px] border border-white/10 bg-slate-950/60 px-6 py-5 shadow-[0_18px_70px_rgba(2,8,23,0.24)] backdrop-blur-2xl"
          >
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-cyan-200">
              Сейчас активно
            </p>
            <h3 className="mt-2 font-['var(--font-space-grotesk)'] text-[1.35rem] font-semibold text-white">
              {activeData.title}
            </h3>
            <p className="mt-2 text-[0.98rem] leading-7 text-slate-300">
              {activeData.benefit}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
