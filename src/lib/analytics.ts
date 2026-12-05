export const GA_MEASUREMENT_ID = 'G-49ET3L5KB5';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConsentState = 'granted' | 'denied';

const CONSENT_STORAGE_KEY = 'ddfr-cookie-consent';

export interface CookieConsent {
  analytics: ConsentState;
  decidedAt: string;
}

export function loadConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsent;
    if (parsed.analytics !== 'granted' && parsed.analytics !== 'denied') return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveConsent(analytics: ConsentState) {
  try {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ analytics, decidedAt: new Date().toISOString() })
    );
  } catch {
    // localStorage indisponible : le choix sera redemandé à chaque visite
  }
}

// Applique le Consent Mode à gtag (chargé dans index.html avec consentement refusé par défaut)
export function applyConsent(analytics: ConsentState) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    ad_storage_read: 'denied',
    analytics_storage: analytics,
    functionality_storage: 'granted',
    personalization_storage: 'denied',
    security_storage: 'granted',
  });
  saveConsent(analytics);
}

export function acceptAnalyticsCookies() {
  applyConsent('granted');
}

export function refuseAnalyticsCookies() {
  applyConsent('denied');
}

// Vue de page SPA — respecte automatiquement le Consent Mode
export function trackPageView(pagePath: string, pageTitle: string) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.origin + pagePath,
  });
}
