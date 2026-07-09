"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlassPanel, SectionEyebrow } from "./ui/decorative-elements";

export function Footer() {
  return (
    <footer
      id="contact"
      role="contentinfo"
      className="px-6 py-24 sm:py-28 lg:px-10 lg:py-32"
    >
      <GlassPanel className="mx-auto flex max-w-1440 flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
        <div className="max-w-[700px]">
          <SectionEyebrow label="Контакты" />
          <h2 className="mt-4 max-w-[11ch] font-['var(--font-space-grotesk)'] text-[2rem] font-semibold leading-[1.02] text-white sm:text-[2.7rem]">
            Готовы усилить бизнес с помощью AI?
          </h2>
          <p className="mt-4 max-w-[600px] text-[1rem] leading-8 text-slate-300 sm:text-[1.05rem]">
            Давайте обсудим, где интеллектуальная инфраструктура способна дать
            бизнесу заметный эффект уже сейчас.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="mailto:hello@neuroxen.ai"
            className="text-lg text-slate-300 transition duration-300 hover:text-cyan-200 underline-offset-4 hover:underline"
          >
            hello@neuroxen.ai
          </Link>
          <a
            href="mailto:hello@neuroxen.ai"
            className="button-primary px-6 py-3 text-sm"
          >
            Получить консультацию
            <ArrowRight size={16} />
          </a>
        </div>
      </GlassPanel>
    </footer>
  );
}
