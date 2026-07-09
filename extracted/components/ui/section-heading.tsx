"use client";

import { SectionEyebrow } from "./decorative-elements";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-[920px] ${className}`}>
      {eyebrow ? <SectionEyrowWrapper label={eyebrow} /> : null}
      <h2 className="mt-4 font-['var(--font-space-grotesk)'] text-[1.9rem] sm:text-[2.6rem] md:text-[3.2rem] lg:text-[3.8rem] font-semibold leading-[1.04] text-white max-w-[42ch]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[1.06rem] leading-7 text-slate-300 max-w-[72ch]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function SectionEyrowWrapper({ label }: { label: string }) {
  return <SectionEyebrow label={label} className="mb-2" />;
}
