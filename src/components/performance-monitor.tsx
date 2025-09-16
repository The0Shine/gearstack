"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, Zap, Clock, AlertTriangle } from "lucide-react";

interface WebVital {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  timestamp: number;
}

export function PerformanceMonitorComponent() {
  const [vitals, setVitals] = useState<WebVital[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);

  useEffect(() => {
    if (
      process.env.NODE_ENV !== "development" ||
      typeof window === "undefined"
    ) {
      return;
    }

    setIsMonitoring(true);

    // Simple performance monitoring
    const initWebVitals = async () => {
      try {
        const { onCLS, onINP, onFCP, onLCP, onTTFB } = await import(
          "web-vitals"
        );

        const handleMetric = (metric: any) => {
          const vital: WebVital = {
            name: metric.name,
            value: metric.value,
            rating: getMetricRating(metric.name, metric.value),
            timestamp: Date.now(),
          };

          setVitals((prev) => [...prev.slice(-4), vital]);
          console.log(
            `🚀 ${metric.name}:`,
            `${metric.value}${metric.name === "CLS" ? "" : "ms"}`,
            vital.rating
          );
        };

        onCLS(handleMetric);
        onINP(handleMetric);
        onFCP(handleMetric);
        onLCP(handleMetric);
        onTTFB(handleMetric);
      } catch (error) {
        console.warn("Web Vitals not available:", error);
      }
    };

    initWebVitals();
  }, []);

  const getMetricRating = (
    name: string,
    value: number
  ): "good" | "needs-improvement" | "poor" => {
    switch (name) {
      case "LCP":
        return value <= 2500
          ? "good"
          : value <= 4000
          ? "needs-improvement"
          : "poor";
      case "FID":
        return value <= 100
          ? "good"
          : value <= 300
          ? "needs-improvement"
          : "poor";
      case "CLS":
        return value <= 0.1
          ? "good"
          : value <= 0.25
          ? "needs-improvement"
          : "poor";
      case "FCP":
        return value <= 1800
          ? "good"
          : value <= 3000
          ? "needs-improvement"
          : "poor";
      case "TTFB":
        return value <= 800
          ? "good"
          : value <= 1800
          ? "needs-improvement"
          : "poor";
      default:
        return "good";
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "good":
        return "bg-green-500";
      case "needs-improvement":
        return "bg-yellow-500";
      case "poor":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getRatingText = (rating: string) => {
    switch (rating) {
      case "good":
        return "Good";
      case "needs-improvement":
        return "Needs Improvement";
      case "poor":
        return "Poor";
      default:
        return "Unknown";
    }
  };

  const formatValue = (name: string, value: number) => {
    if (name === "CLS") {
      return value.toFixed(3);
    }
    return `${Math.round(value)}ms`;
  };

  const clearMetrics = () => {
    setVitals([]);
  };

  const checkBudget = () => {
    if (typeof window !== "undefined") {
      const navigation = performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming;
      if (navigation) {
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        const domContentLoaded =
          navigation.domContentLoadedEventEnd - navigation.fetchStart;

        console.group("📊 Performance Budget Check");
        console.log(
          `Load Time: ${loadTime}ms (budget: 3000ms) ${
            loadTime <= 3000 ? "✅" : "❌"
          }`
        );
        console.log(
          `DOM Content Loaded: ${domContentLoaded}ms (budget: 1500ms) ${
            domContentLoaded <= 1500 ? "✅" : "❌"
          }`
        );
        console.groupEnd();
      }
    }
  };

  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 z-50 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Activity className="h-4 w-4" />
          Performance Monitor
          {isMonitoring && (
            <Badge variant="outline" className="text-xs">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
              Live
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {vitals.length === 0 ? (
          <div className="text-center py-4 text-sm text-muted-foreground">
            <Zap className="h-8 w-8 mx-auto mb-2 opacity-50" />
            Monitoring performance...
            <br />
            <span className="text-xs">Navigate pages to see metrics</span>
          </div>
        ) : (
          <div className="space-y-2">
            {vitals.slice(-5).map((vital, index) => (
              <div
                key={`${vital.name}-${vital.timestamp}`}
                className="flex items-center justify-between p-2 bg-muted/50 rounded"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${getRatingColor(
                      vital.rating
                    )}`}
                  />
                  <span className="text-sm font-medium">{vital.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono">
                    {formatValue(vital.name, vital.value)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getRatingText(vital.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearMetrics}
            className="flex-1 text-xs"
          >
            Clear
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={checkBudget}
            className="flex-1 text-xs"
          >
            Check Budget
          </Button>
        </div>

        {/* Performance Tips */}
        <div className="pt-2 border-t">
          <div className="text-xs text-muted-foreground space-y-1">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>LCP: &lt;2.5s (good), &lt;4s (ok)</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3" />
              <span>FID: &lt;100ms (good), &lt;300ms (ok)</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              <span>CLS: &lt;0.1 (good), &lt;0.25 (ok)</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PerformanceMonitorComponent;
