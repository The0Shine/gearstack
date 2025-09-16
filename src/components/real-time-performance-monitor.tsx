"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PerformanceMetrics {
  interactionDelay: number;
  renderTime: number;
  memoryUsage: number;
  longTasks: number;
  score: number;
}

export function RealTimePerformanceMonitor() {
  const [mounted, setMounted] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    interactionDelay: 0,
    renderTime: 0,
    memoryUsage: 0,
    longTasks: 0,
    score: 100,
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Ensure component only renders on client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Measure real interaction delay
  const measureInteractionDelay = useCallback(() => {
    if (typeof performance === "undefined") return Promise.resolve(0);

    const startTime = performance.now();
    return new Promise<number>((resolve) => {
      try {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const endTime = performance.now();
            const delay = endTime - startTime;
            resolve(delay);
          });
        });
      } catch (error) {
        resolve(0);
      }
    });
  }, []);

  // Measure render time
  const measureRenderTime = useCallback(() => {
    if (typeof performance === "undefined" || typeof document === "undefined")
      return 0;

    try {
      const startTime = performance.now();
      const testDiv = document.createElement("div");
      testDiv.style.cssText =
        "position:absolute;top:-9999px;width:100px;height:100px;";
      document.body.appendChild(testDiv);

      // Trigger reflow
      testDiv.offsetHeight;
      document.body.removeChild(testDiv);

      const endTime = performance.now();
      return endTime - startTime;
    } catch (error) {
      return 0;
    }
  }, []);

  // Get memory usage
  const getMemoryUsage = useCallback(() => {
    try {
      if (typeof performance !== "undefined" && "memory" in performance) {
        const memory = (performance as any).memory;
        return memory.usedJSHeapSize / 1024 / 1024;
      }
    } catch (error) {
      // Ignore errors
    }
    return 0;
  }, []);

  // Count long tasks
  const countLongTasks = useCallback(() => {
    try {
      if (typeof performance !== "undefined") {
        const longTaskEntries = performance.getEntriesByType("longtask");
        return longTaskEntries.length;
      }
    } catch (error) {
      // Ignore errors
    }
    return 0;
  }, []);

  // Run comprehensive analysis
  const runAnalysis = useCallback(async () => {
    setIsAnalyzing(true);

    try {
      const [interactionDelay, renderTime] = await Promise.all([
        measureInteractionDelay(),
        Promise.resolve(measureRenderTime()),
      ]);

      const memoryUsage = getMemoryUsage();
      const longTasks = countLongTasks();

      // Calculate performance score
      let score = 100;
      if (interactionDelay > 16) score -= 20; // 60fps threshold
      if (renderTime > 5) score -= 15;
      if (memoryUsage > 50) score -= 10;
      if (longTasks > 0) score -= longTasks * 5;

      setMetrics({
        interactionDelay,
        renderTime,
        memoryUsage,
        longTasks,
        score: Math.max(0, score),
      });

      setLastUpdate(new Date());
    } catch (error) {
      console.warn("Performance analysis failed:", error);
      // Set default metrics on error
      setMetrics({
        interactionDelay: 0,
        renderTime: 0,
        memoryUsage: 0,
        longTasks: 0,
        score: 100,
      });
    } finally {
      setIsAnalyzing(false);
    }
  }, [
    measureInteractionDelay,
    measureRenderTime,
    getMemoryUsage,
    countLongTasks,
  ]);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(runAnalysis, 5000);
    runAnalysis(); // Initial run

    return () => clearInterval(interval);
  }, [mounted, runAnalysis]);

  // Get status color based on metric value
  const getStatusColor = (
    value: number,
    thresholds: { good: number; warning: number }
  ) => {
    if (value <= thresholds.good) return "bg-green-500";
    if (value <= thresholds.warning) return "bg-yellow-500";
    return "bg-red-500";
  };

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  if (!mounted || process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80">
      <Card className="bg-background/95 backdrop-blur border-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center justify-between">
            Real-Time Performance
            <Badge variant="outline" className={getScoreColor(metrics.score)}>
              Score: {metrics.score}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Interaction Delay */}
          <div className="flex items-center justify-between">
            <span className="text-xs">Interaction Delay:</span>
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${getStatusColor(
                  metrics.interactionDelay,
                  { good: 16, warning: 50 }
                )}`}
              />
              <span className="text-xs font-mono">
                {metrics.interactionDelay.toFixed(1)}ms
              </span>
            </div>
          </div>

          {/* Render Time */}
          <div className="flex items-center justify-between">
            <span className="text-xs">Render Time:</span>
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${getStatusColor(
                  metrics.renderTime,
                  { good: 5, warning: 16 }
                )}`}
              />
              <span className="text-xs font-mono">
                {metrics.renderTime.toFixed(1)}ms
              </span>
            </div>
          </div>

          {/* Memory Usage */}
          <div className="flex items-center justify-between">
            <span className="text-xs">Memory Usage:</span>
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${getStatusColor(
                  metrics.memoryUsage,
                  { good: 30, warning: 50 }
                )}`}
              />
              <span className="text-xs font-mono">
                {metrics.memoryUsage.toFixed(1)}MB
              </span>
            </div>
          </div>

          {/* Long Tasks */}
          <div className="flex items-center justify-between">
            <span className="text-xs">Long Tasks:</span>
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${getStatusColor(
                  metrics.longTasks,
                  { good: 0, warning: 2 }
                )}`}
              />
              <span className="text-xs font-mono">{metrics.longTasks}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-muted-foreground">
              Updated: {lastUpdate.toLocaleTimeString()}
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={runAnalysis}
              disabled={isAnalyzing}
              className="h-6 px-2 text-xs"
            >
              {isAnalyzing ? "Analyzing..." : "Refresh"}
            </Button>
          </div>

          {/* Performance Tips */}
          {metrics.score < 80 && (
            <div className="text-xs p-2 bg-yellow-50 dark:bg-yellow-950/20 rounded border">
              <strong>Performance Issues Detected:</strong>
              <ul className="mt-1 space-y-1">
                {metrics.interactionDelay > 16 && (
                  <li>
                    • Slow interactions ({metrics.interactionDelay.toFixed(1)}
                    ms)
                  </li>
                )}
                {metrics.renderTime > 5 && (
                  <li>• Slow rendering ({metrics.renderTime.toFixed(1)}ms)</li>
                )}
                {metrics.memoryUsage > 50 && (
                  <li>
                    • High memory usage ({metrics.memoryUsage.toFixed(1)}MB)
                  </li>
                )}
                {metrics.longTasks > 0 && (
                  <li>• {metrics.longTasks} long tasks detected</li>
                )}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
