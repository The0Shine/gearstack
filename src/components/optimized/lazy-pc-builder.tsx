/**
 * Lazy-loaded PC Builder Component
 * Giảm initial bundle size bằng cách lazy load component nặng
 */

"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Loader2 } from "@/lib/icons";
import React from "react";

// Skeleton loading component
const PCBuilderSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/3"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
      ))}
    </div>
    <div className="flex items-center justify-center py-8">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="ml-2 text-muted-foreground">Đang tải PC Builder...</span>
    </div>
  </div>
);

// Lazy load PC Builder với loading state
const PCBuilderComponent = dynamic(
  () =>
    import("@/components/pc-builder").then((mod) => ({
      default: mod.PCBuilder,
    })),
  {
    loading: () => <PCBuilderSkeleton />,
    ssr: false, // Không render server-side để giảm initial load
  }
);

// Lazy load Product Comparison

// Main lazy PC Builder wrapper
export const LazyPCBuilder = () => {
  return (
    <Suspense fallback={<PCBuilderSkeleton />}>
      <PCBuilderComponent />
    </Suspense>
  );
};

// Export other lazy components

// Performance monitoring wrapper
export const withPerformanceMonitoring = <P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) => {
  return function PerformanceMonitoredComponent(props: P) {
    // Monitor component render time
    const startTime = performance.now();

    React.useEffect(() => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;

      if (renderTime > 100) {
        console.warn(
          `🐌 Slow component render: ${componentName} took ${renderTime.toFixed(
            2
          )}ms`
        );
      }

      // Send to analytics if available
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "component_render_time", {
          component_name: componentName,
          render_time: renderTime,
          event_category: "Performance",
        });
      }
    }, []);

    return <Component {...props} />;
  };
};

// Usage examples:
// const MonitoredPCBuilder = withPerformanceMonitoring(LazyPCBuilder, 'PCBuilder');
// const MonitoredProductComparison = withPerformanceMonitoring(LazyProductComparison, 'ProductComparison');
