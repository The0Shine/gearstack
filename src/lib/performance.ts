/**
 * Performance monitoring utilities
 * Track Core Web Vitals and custom metrics
 */

import { onCLS, onINP, onFCP, onLCP, onTTFB, type Metric } from "web-vitals";

// Performance thresholds (in milliseconds)
export const PERFORMANCE_THRESHOLDS = {
  LCP: {
    good: 2500,
    needsImprovement: 4000,
  },
  FID: {
    good: 100,
    needsImprovement: 300,
  },
  CLS: {
    good: 0.1,
    needsImprovement: 0.25,
  },
  FCP: {
    good: 1800,
    needsImprovement: 3000,
  },
  TTFB: {
    good: 800,
    needsImprovement: 1800,
  },
} as const;

// Performance metric types
export type PerformanceMetric = {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  timestamp: number;
  url: string;
};

// Get performance rating
export const getPerformanceRating = (
  metricName: keyof typeof PERFORMANCE_THRESHOLDS,
  value: number
): "good" | "needs-improvement" | "poor" => {
  const thresholds = PERFORMANCE_THRESHOLDS[metricName];

  if (value <= thresholds.good) return "good";
  if (value <= thresholds.needsImprovement) return "needs-improvement";
  return "poor";
};

// Send metric to analytics
export const sendToAnalytics = (metric: Metric) => {
  const performanceMetric: PerformanceMetric = {
    name: metric.name,
    value: metric.value,
    rating: getPerformanceRating(
      metric.name as keyof typeof PERFORMANCE_THRESHOLDS,
      metric.value
    ),
    timestamp: Date.now(),
    url: window.location.href,
  };

  // Log to console in development
  if (process.env.NODE_ENV === "development") {
    console.group(`🚀 Web Vital: ${metric.name}`);
    console.log(`Value: ${metric.value}${metric.name === "CLS" ? "" : "ms"}`);
    console.log(`Rating: ${performanceMetric.rating}`);
    console.log(`URL: ${performanceMetric.url}`);
    console.groupEnd();
  }

  // Send to analytics service (replace with your analytics provider)
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", metric.name, {
      event_category: "Web Vitals",
      event_label: metric.id,
      value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value
      ),
      non_interaction: true,
    });
  }

  // Send to custom analytics endpoint
  if (process.env.NODE_ENV === "production") {
    fetch("/api/analytics/web-vitals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(performanceMetric),
    }).catch(console.error);
  }
};

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
  if (typeof window === "undefined") return;

  // Core Web Vitals
  onCLS(sendToAnalytics);
  onINP(sendToAnalytics);
  onFCP(sendToAnalytics);
  onLCP(sendToAnalytics);
  onTTFB(sendToAnalytics);

  // Custom metrics
  measureCustomMetrics();
};

// Custom performance metrics
const measureCustomMetrics = () => {
  // Time to Interactive (TTI) approximation
  const measureTTI = () => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];

      if (lastEntry) {
        const tti = lastEntry.startTime + lastEntry.duration;
        sendToAnalytics({
          name: "TTI",
          value: tti,
          id: "custom-tti",
          delta: tti,
          entries: [lastEntry],
          rating:
            tti < 3800 ? "good" : tti < 7300 ? "needs-improvement" : "poor",
          navigationType: "navigate",
        } as unknown as Metric);
      }
    });

    observer.observe({ entryTypes: ["measure"] });
  };

  // Bundle size tracking
  const measureBundleSize = () => {
    if ("connection" in navigator) {
      const connection = (navigator as any).connection;
      const bundleSize = performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming;

      if (bundleSize) {
        sendToAnalytics({
          name: "Bundle Size",
          value: bundleSize.transferSize || 0,
          id: "bundle-size",
          delta: bundleSize.transferSize || 0,
          entries: [bundleSize],
          rating: "good",
          navigationType: "navigate",
        } as unknown as Metric);
      }
    }
  };

  // Route change performance
  const measureRouteChange = () => {
    let routeChangeStart = 0;

    const handleRouteChangeStart = () => {
      routeChangeStart = performance.now();
    };

    const handleRouteChangeComplete = () => {
      if (routeChangeStart) {
        const routeChangeDuration = performance.now() - routeChangeStart;
        sendToAnalytics({
          name: "Route Change",
          value: routeChangeDuration,
          id: "route-change",
          delta: routeChangeDuration,
          entries: [],
          rating: "good",
          navigationType: "navigate",
        } as unknown as Metric);
        routeChangeStart = 0;
      }
    };

    // Listen for Next.js router events
    if (typeof window !== "undefined" && (window as any).next) {
      (window as any).next.router?.events.on(
        "routeChangeStart",
        handleRouteChangeStart
      );
      (window as any).next.router?.events.on(
        "routeChangeComplete",
        handleRouteChangeComplete
      );
    }
  };

  measureTTI();
  measureBundleSize();
  measureRouteChange();
};

// Performance budget checker
export const checkPerformanceBudget = () => {
  const metrics = performance.getEntriesByType(
    "navigation"
  )[0] as PerformanceNavigationTiming;

  const budget = {
    loadTime: 3000, // 3 seconds
    domContentLoaded: 1500, // 1.5 seconds
    firstPaint: 1000, // 1 second
  };

  const results = {
    loadTime: {
      value: metrics.loadEventEnd - metrics.fetchStart,
      budget: budget.loadTime,
      passed: metrics.loadEventEnd - metrics.fetchStart <= budget.loadTime,
    },
    domContentLoaded: {
      value: metrics.domContentLoadedEventEnd - metrics.fetchStart,
      budget: budget.domContentLoaded,
      passed:
        metrics.domContentLoadedEventEnd - metrics.fetchStart <=
        budget.domContentLoaded,
    },
  };

  if (process.env.NODE_ENV === "development") {
    console.group("📊 Performance Budget Check");
    Object.entries(results).forEach(([key, result]) => {
      const status = result.passed ? "✅" : "❌";
      console.log(
        `${status} ${key}: ${result.value}ms (budget: ${result.budget}ms)`
      );
    });
    console.groupEnd();
  }

  return results;
};

// Performance observer for long tasks
export const observeLongTasks = () => {
  if (typeof window === "undefined" || !("PerformanceObserver" in window))
    return;

  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.duration > 50) {
        // Tasks longer than 50ms
        console.warn(`🐌 Long task detected: ${entry.duration}ms`, entry);

        sendToAnalytics({
          name: "Long Task",
          value: entry.duration,
          id: "long-task",
          delta: entry.duration,
          entries: [entry],
          rating: "poor",
          navigationType: "navigate",
        } as unknown as Metric);
      }
    });
  });

  observer.observe({ entryTypes: ["longtask"] });
};

// Export all monitoring functions
export const PerformanceMonitor = {
  init: initPerformanceMonitoring,
  checkBudget: checkPerformanceBudget,
  observeLongTasks,
  sendToAnalytics,
  getPerformanceRating,
};

export default PerformanceMonitor;
