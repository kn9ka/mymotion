import { useEffect } from 'react';

const ANALYTICS_MEASUREMENT_ID = 'G-NTC960VCPK';
const ANALYTICS_SCRIPT_ID = 'google-analytics-script';

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

export const AnalyticsProvider = () => {
  useEffect(() => {
    if (!import.meta.env.PROD) {
      return;
    }

    const controller = new AbortController();
    let timeoutId: number | undefined;

    const loadAnalytics = () => {
      controller.abort();
      window.clearTimeout(timeoutId);

      if (document.getElementById(ANALYTICS_SCRIPT_ID) != null) {
        return;
      }

      const script = document.createElement('script');
      script.async = true;
      script.id = ANALYTICS_SCRIPT_ID;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_MEASUREMENT_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer ?? [];
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', ANALYTICS_MEASUREMENT_ID);
    };

    const scheduleAnalyticsLoad = () => {
      timeoutId = window.setTimeout(loadAnalytics, 1500);
    };

    for (const event of ['pointerdown', 'keydown', 'touchstart']) {
      window.addEventListener(event, loadAnalytics, {
        passive: true,
        signal: controller.signal,
      });
    }

    if (document.readyState === 'complete') {
      scheduleAnalyticsLoad();
    } else {
      window.addEventListener('load', scheduleAnalyticsLoad, {
        once: true,
        signal: controller.signal,
      });
    }

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, []);

  return null;
};
