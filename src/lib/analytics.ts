/**
 * Optional, privacy-respecting Google Analytics 4 (GA4) loader.
 * Activates ONLY when VITE_GA4_MEASUREMENT_ID is explicitly provided in the environment.
 * Zero external requests or cookies are loaded when unconfigured.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __safGa4Initialized?: boolean;
  }
}

const MEASUREMENT_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID ?? '').trim();

export function isGa4Configured(): boolean {
  return /^G-[A-Z0-9]+$/i.test(MEASUREMENT_ID);
}

export function initGa4(): void {
  if (typeof window === 'undefined' || !isGa4Configured() || window.__safGa4Initialized) {
    return;
  }
  window.__safGa4Initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(pathname: string, title?: string): void {
  if (typeof window === 'undefined' || !isGa4Configured()) return;
  initGa4();
  window.gtag?.('event', 'page_view', {
    page_path: pathname,
    page_location: `${window.location.origin}${pathname}`,
    page_title: title ?? document.title,
  });
}
