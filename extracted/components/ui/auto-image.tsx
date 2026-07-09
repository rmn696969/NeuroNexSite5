"use client";

import Image from "next/image";

export default function AutoImage({
  alt,
  className,
}: {
  alt?: string;
  className?: string;
}) {
  const src = "/hero-core.svg";

  return (
    <div className={className ?? ""}>
      <Image
        src={src}
        alt={alt ?? "Decorative image"}
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
