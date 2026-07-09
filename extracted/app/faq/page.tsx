import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Ответы на частые вопросы о NeuroXen и интеллектуальной цифровой инфраструктуре.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Что делает NeuroXen?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NeuroXen создает интеллектуальную цифровую инфраструктуру для автоматизации операций, роста бизнеса и повышения эффективности.",
        },
      },
      {
        "@type": "Question",
        name: "Как быстро запускаются решения?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Скорость запуска зависит от масштабов задачи, но решения проектируются так, чтобы бизнес мог получить результат быстро и без лишних сложностей.",
        },
      },
    ],
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-24 text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1 className="font-['var(--font-space-grotesk)'] text-4xl font-semibold">
        FAQ
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
        NeuroXen помогает компаниям автоматизировать процессы, усиливать
        цифровую инфраструктуру и масштабировать бизнес быстрее.
      </p>
    </main>
  );
}
