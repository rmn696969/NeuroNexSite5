import type { Metadata, Viewport } from "next";
import { AnalyticsProvider } from "@/components/analytics-provider";
import "./globals.css";

const metadataBase = new URL("https://neuroxen.ai");
const siteUrl = "https://neuroxen.ai";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default:
      "NeuroXen | Интеллектуальная цифровая инфраструктура для роста бизнеса",
    template: "%s | NeuroXen",
  },
  description:
    "NeuroXen создает интеллектуальную цифровую инфраструктуру, которая помогает бизнесу повышать прибыль, автоматизировать рутинные процессы и масштабироваться уверенно.",
  keywords: [
    "NeuroXen",
    "цифровая инфраструктура",
    "AI бизнес-системы",
    "автоматизация",
    "рост бизнеса",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "NeuroXen | Интеллектуальная цифровая инфраструктура для роста бизнеса",
    description:
      "NeuroXen создает интеллектуальную цифровую инфраструктуру, которая помогает бизнесу повышать прибыль, автоматизировать рутинные процессы и масштабироваться уверенно.",
    url: "/",
    siteName: "NeuroXen",
    locale: "ru_RU",
    type: "website",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "NeuroXen" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "NeuroXen | Интеллектуальная цифровая инфраструктура для роста бизнеса",
    description:
      "NeuroXen создает интеллектуальную цифровую инфраструктуру, которая помогает бизнесу повышать прибыль, автоматизировать рутинные процессы и масштабироваться уверенно.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NeuroXen",
    url: siteUrl,
    logo: "/hero-core.svg",
    sameAs: ["https://www.linkedin.com", "https://x.com"],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NeuroXen",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="selection:bg-cyan-400/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
