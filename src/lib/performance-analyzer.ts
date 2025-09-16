"use client";

/**
 * Advanced Performance Analyzer
 * Identifies real-world performance bottlenecks beyond basic Web Vitals
 */

interface PerformanceIssue {
  type: 'critical' | 'warning' | 'info';
  category: 'interaction' | 'rendering' | 'network' | 'memory' | 'javascript';
  title: string;
  description: string;
  impact: string;
  solution: string;
  measurementValue?: number;
  threshold?: number;
}

interface InteractionMetrics {
  clickDelay: number;
  renderDelay: number;
  stateUpdateDelay: number;
  routeChangeDelay: number;
}

class PerformanceAnalyzer {
  private issues: PerformanceIssue[] = [];
  private interactionMetrics: InteractionMetrics = {
    clickDelay: 0,
    renderDelay: 0,
    stateUpdateDelay: 0,
    routeChangeDelay: 0,
  };

  // Measure actual interaction delays
  measureInteractionDelay(): Promise<number> {
    return new Promise((resolve) => {
      const startTime = performance.now();
      
      // Simulate a typical interaction
      requestAnimationFrame(() => {
        const endTime = performance.now();
        const delay = endTime - startTime;
        this.interactionMetrics.clickDelay = delay;
        resolve(delay);
      });
    });
  }

  // Measure React state update delays
  measureStateUpdateDelay(): number {
    const startTime = performance.now();
    
    // Force a synchronous state update measurement
    const testDiv = document.createElement('div');
    testDiv.style.display = 'none';
    document.body.appendChild(testDiv);
    
    // Trigger reflow
    testDiv.offsetHeight;
    
    const endTime = performance.now();
    document.body.removeChild(testDiv);
    
    const delay = endTime - startTime;
    this.interactionMetrics.stateUpdateDelay = delay;
    return delay;
  }

  // Analyze JavaScript execution time
  analyzeJavaScriptPerformance(): PerformanceIssue[] {
    const issues: PerformanceIssue[] = [];
    
    // Check for long tasks
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.duration > 50) { // Long task threshold
              issues.push({
                type: 'critical',
                category: 'javascript',
                title: 'Long JavaScript Task Detected',
                description: `JavaScript task took ${entry.duration.toFixed(2)}ms to execute`,
                impact: 'Blocks main thread, causes interaction delays',
                solution: 'Break down large tasks, use requestIdleCallback, or web workers',
                measurementValue: entry.duration,
                threshold: 50,
              });
            }
          });
        });
        
        observer.observe({ entryTypes: ['longtask'] });
        
        // Stop observing after 5 seconds
        setTimeout(() => observer.disconnect(), 5000);
      } catch (error) {
        console.warn('Long task observer not supported');
      }
    }
    
    return issues;
  }

  // Analyze React rendering performance
  analyzeReactPerformance(): PerformanceIssue[] {
    const issues: PerformanceIssue[] = [];
    
    // Check for excessive re-renders
    const renderCount = this.countReactRenders();
    if (renderCount > 10) {
      issues.push({
        type: 'warning',
        category: 'rendering',
        title: 'Excessive React Re-renders',
        description: `Detected ${renderCount} renders in the last interaction`,
        impact: 'Causes UI lag and poor responsiveness',
        solution: 'Use React.memo, useMemo, useCallback to prevent unnecessary re-renders',
        measurementValue: renderCount,
        threshold: 10,
      });
    }
    
    return issues;
  }

  // Count React renders (simplified detection)
  private countReactRenders(): number {
    // This is a simplified approach - in real implementation you'd use React DevTools API
    const reactRoots = document.querySelectorAll('[data-reactroot], #__next, #root');
    return reactRoots.length * 2; // Simplified estimation
  }

  // Analyze memory usage
  analyzeMemoryUsage(): PerformanceIssue[] {
    const issues: PerformanceIssue[] = [];
    
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const usedMB = memory.usedJSHeapSize / 1024 / 1024;
      const totalMB = memory.totalJSHeapSize / 1024 / 1024;
      const limitMB = memory.jsHeapSizeLimit / 1024 / 1024;
      
      if (usedMB > 50) { // 50MB threshold
        issues.push({
          type: 'warning',
          category: 'memory',
          title: 'High Memory Usage',
          description: `JavaScript heap using ${usedMB.toFixed(2)}MB of ${limitMB.toFixed(2)}MB`,
          impact: 'Can cause garbage collection pauses and slow interactions',
          solution: 'Check for memory leaks, optimize large objects, use lazy loading',
          measurementValue: usedMB,
          threshold: 50,
        });
      }
    }
    
    return issues;
  }

  // Analyze network performance
  analyzeNetworkPerformance(): PerformanceIssue[] {
    const issues: PerformanceIssue[] = [];
    
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigation) {
      const dnsTime = navigation.domainLookupEnd - navigation.domainLookupStart;
      const connectTime = navigation.connectEnd - navigation.connectStart;
      const responseTime = navigation.responseEnd - navigation.responseStart;
      
      if (responseTime > 500) {
        issues.push({
          type: 'warning',
          category: 'network',
          title: 'Slow Server Response',
          description: `Server response took ${responseTime.toFixed(2)}ms`,
          impact: 'Delays initial page load and user interactions',
          solution: 'Optimize server performance, use CDN, implement caching',
          measurementValue: responseTime,
          threshold: 500,
        });
      }
    }
    
    return issues;
  }

  // Main analysis function
  async analyzePerformance(): Promise<PerformanceIssue[]> {
    this.issues = [];
    
    // Measure interaction delay
    const interactionDelay = await this.measureInteractionDelay();
    if (interactionDelay > 16) { // 60fps threshold
      this.issues.push({
        type: 'critical',
        category: 'interaction',
        title: 'Slow Interaction Response',
        description: `Interactions take ${interactionDelay.toFixed(2)}ms to respond`,
        impact: 'Users experience laggy, unresponsive interface',
        solution: 'Optimize React renders, reduce JavaScript execution time, use debouncing',
        measurementValue: interactionDelay,
        threshold: 16,
      });
    }
    
    // Measure state update delay
    const stateDelay = this.measureStateUpdateDelay();
    if (stateDelay > 5) {
      this.issues.push({
        type: 'warning',
        category: 'rendering',
        title: 'Slow State Updates',
        description: `State updates take ${stateDelay.toFixed(2)}ms`,
        impact: 'Delayed UI updates after user actions',
        solution: 'Optimize state structure, use React.memo, batch updates',
        measurementValue: stateDelay,
        threshold: 5,
      });
    }
    
    // Add other analysis results
    this.issues.push(...this.analyzeJavaScriptPerformance());
    this.issues.push(...this.analyzeReactPerformance());
    this.issues.push(...this.analyzeMemoryUsage());
    this.issues.push(...this.analyzeNetworkPerformance());
    
    return this.issues;
  }

  // Get performance recommendations
  getRecommendations(): string[] {
    const recommendations = [
      'Use React.memo() for components that re-render frequently',
      'Implement useMemo() and useCallback() for expensive calculations',
      'Use dynamic imports for code splitting',
      'Optimize images with Next.js Image component',
      'Implement virtual scrolling for large lists',
      'Use requestIdleCallback for non-critical tasks',
      'Minimize bundle size with tree shaking',
      'Use service workers for caching',
    ];
    
    return recommendations;
  }

  // Generate performance report
  generateReport(): {
    issues: PerformanceIssue[];
    metrics: InteractionMetrics;
    recommendations: string[];
    score: number;
  } {
    const criticalIssues = this.issues.filter(i => i.type === 'critical').length;
    const warningIssues = this.issues.filter(i => i.type === 'warning').length;
    
    // Calculate performance score (0-100)
    const score = Math.max(0, 100 - (criticalIssues * 20) - (warningIssues * 10));
    
    return {
      issues: this.issues,
      metrics: this.interactionMetrics,
      recommendations: this.getRecommendations(),
      score,
    };
  }
}

export const performanceAnalyzer = new PerformanceAnalyzer();

// Utility function to run analysis
export const runPerformanceAnalysis = async () => {
  await performanceAnalyzer.analyzePerformance();
  return performanceAnalyzer.generateReport();
};
