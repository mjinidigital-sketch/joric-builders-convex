export const GA_TRACKING_ID = "AW-11098427646";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function trackEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", action, params || {});
  }
}

export function trackContactConversion(params?: Record<string, unknown>) {
  trackEvent("ads_conversion_Contact_Us_1", params);
}

export function trackAboutConversion(params?: Record<string, unknown>) {
  trackEvent("ads_conversion_About_Us_1", params);
}
