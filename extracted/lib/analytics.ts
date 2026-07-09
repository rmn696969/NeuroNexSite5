type AnalyticsConsentState = "granted" | "denied" | "unknown";

type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = "neuroxen.analytics.consent";

export const analyticsConfig = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  yandexMetrikaId: process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "",
  consentDefault: (process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT ||
    "denied") as "granted" | "denied",
};

function isBrowser() {
  return typeof window !== "undefined";
}

function getStoredConsent(): AnalyticsConsentState {
  if (!isBrowser()) return "unknown";
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (stored === "granted" || stored === "denied") return stored;
  return analyticsConfig.consentDefault === "granted" ? "granted" : "denied";
}

export function getAnalyticsConsent(): AnalyticsConsentState {
  return isBrowser() ? getStoredConsent() : "unknown";
}

export function setAnalyticsConsent(consent: "granted" | "denied") {
  if (!isBrowser()) return;

  window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_update",
    analytics_storage: consent,
  });

  if (window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: consent,
      ad_storage: "denied",
      functionality_storage: consent,
      personalization_storage: "denied",
      security_storage: "granted",
      wait_for_update: 500,
    });
  }
}

export function trackEvent(
  eventName: string,
  params: AnalyticsEventParams = {},
) {
  if (getAnalyticsConsent() !== "granted") return;

  const normalized = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined),
  ) as AnalyticsEventParams;

  if (window.gtag) {
    window.gtag("event", eventName, normalized);
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...normalized });

  if (window.ym && analyticsConfig.yandexMetrikaId) {
    window.ym(
      Number(analyticsConfig.yandexMetrikaId),
      "reachGoal",
      eventName,
      normalized,
    );
  }
}

export function trackPageView(path: string, title?: string) {
  if (getAnalyticsConsent() !== "granted") return;

  const pagePath = path.startsWith("/") ? path : `/${path}`;
  const pageTitle = title || document.title;

  if (window.gtag && analyticsConfig.gaMeasurementId) {
    window.gtag("config", analyticsConfig.gaMeasurementId, {
      page_path: pagePath,
      page_title: pageTitle,
      anonymize_ip: true,
    });
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle,
      page_location: window.location.href,
    });
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "page_view",
    page_path: pagePath,
    page_title: pageTitle,
  });

  if (window.ym && analyticsConfig.yandexMetrikaId) {
    window.ym(Number(analyticsConfig.yandexMetrikaId), "hit", pagePath);
  }
}

export function trackServicePageView(serviceSlug: string) {
  trackEvent("service_page_view", { service_slug: serviceSlug });
}

export function trackCaseStudyView(caseSlug: string) {
  trackEvent("case_study_view", { case_slug: caseSlug });
}

export function trackScrollDepth(scrollPercent: number) {
  trackEvent("scroll_depth", { scroll_percent: scrollPercent });
}

export function trackCtaClick(location: string, label: string) {
  trackEvent("cta_click", { location, label });
}

export function trackContactFormSubmit() {
  trackEvent("contact_form_submit");
}

export function trackPhoneClick(location: string) {
  trackEvent("phone_click", { location });
}

export function trackEmailClick(location: string) {
  trackEvent("email_click", { location });
}

export function trackMessengerClick(location: string) {
  trackEvent("messenger_click", { location });
}
