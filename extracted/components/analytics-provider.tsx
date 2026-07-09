"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  analyticsConfig,
  getAnalyticsConsent,
  setAnalyticsConsent,
  trackPageView,
} from "@/lib/analytics";

export function AnalyticsProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [consent, setConsent] = useState<"granted" | "denied" | "unknown">(
    getAnalyticsConsent(),
  );
  const consentReady = consent !== "unknown";

  useEffect(() => {
    const nextConsent = getAnalyticsConsent();
    setConsent(nextConsent);

    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "consent_default",
        analytics_storage: nextConsent,
      });
      if (window.gtag) {
        window.gtag("consent", "default", {
          analytics_storage: nextConsent,
          ad_storage: "denied",
          functionality_storage: nextConsent,
          personalization_storage: "denied",
          security_storage: "granted",
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!consentReady || consent !== "granted") return;
    trackPageView(
      pathname +
        (searchParams?.toString() ? `?${searchParams.toString()}` : ""),
      document.title,
    );
  }, [consent, consentReady, pathname, searchParams]);

  return (
    <>
      {analyticsConfig.gtmId ? (
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analyticsConfig.gtmId}');`}
        </Script>
      ) : null}
      {analyticsConfig.gaMeasurementId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                functionality_storage: 'denied',
                personalization_storage: 'denied',
                security_storage: 'granted'
              });
            `}
          </Script>
        </>
      ) : null}
      {analyticsConfig.yandexMetrikaId ? (
        <Script id="ym-init" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(${analyticsConfig.yandexMetrikaId}, 'init', {clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
        </Script>
      ) : null}
      <div className="fixed bottom-4 right-4 z-[200] hidden rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-slate-300 backdrop-blur-xl md:block">
        <button
          type="button"
          onClick={() => {
            const nextConsent = consent === "granted" ? "denied" : "granted";
            setAnalyticsConsent(nextConsent);
            setConsent(nextConsent);
          }}
          className="focus:outline-none"
        >
          {consent === "granted" ? "Analytics enabled" : "Analytics disabled"}
        </button>
      </div>
    </>
  );
}
