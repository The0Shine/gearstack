#!/usr/bin/env node

/**
 * Performance Monitoring Script
 * Theo dõi và báo cáo performance metrics
 */

const fs = require('fs');
const path = require('path');

// Performance thresholds
const THRESHOLDS = {
  LCP: 2500, // ms
  FID: 100,  // ms
  CLS: 0.1,  // score
  BUNDLE_SIZE: 200000, // bytes (200KB)
  VENDORS_SIZE: 180000 // bytes (180KB)
};

// Mock performance data (trong thực tế sẽ lấy từ Web Vitals)
const currentMetrics = {
  LCP: 8530, // 8.53s
  FID: 150,  // 150ms
  CLS: 0.12, // 0.12
  BUNDLE_SIZE: 278000, // 278KB
  VENDORS_SIZE: 264000 // 264KB
};

function analyzePerformance() {
  console.log('📊 PERFORMANCE ANALYSIS REPORT\n');
  console.log('='.repeat(50));
  
  // Web Vitals Analysis
  console.log('\n🎯 WEB VITALS:');
  
  const metrics = [
    {
      name: 'Largest Contentful Paint (LCP)',
      current: currentMetrics.LCP,
      threshold: THRESHOLDS.LCP,
      unit: 'ms',
      description: 'Thời gian load nội dung chính'
    },
    {
      name: 'First Input Delay (FID)',
      current: currentMetrics.FID,
      threshold: THRESHOLDS.FID,
      unit: 'ms',
      description: 'Độ trễ tương tác đầu tiên'
    },
    {
      name: 'Cumulative Layout Shift (CLS)',
      current: currentMetrics.CLS,
      threshold: THRESHOLDS.CLS,
      unit: '',
      description: 'Độ dịch chuyển layout'
    }
  ];
  
  metrics.forEach(metric => {
    const status = metric.current <= metric.threshold ? '🟢 GOOD' : '🔴 POOR';
    const improvement = metric.current > metric.threshold 
      ? `(Cần cải thiện: ${((metric.current - metric.threshold) / metric.threshold * 100).toFixed(1)}%)`
      : '';
    
    console.log(`\n${metric.name}: ${metric.current}${metric.unit} ${status} ${improvement}`);
    console.log(`   Mục tiêu: ≤${metric.threshold}${metric.unit}`);
    console.log(`   ${metric.description}`);
  });
  
  // Bundle Size Analysis
  console.log('\n📦 BUNDLE SIZE:');
  
  const bundleMetrics = [
    {
      name: 'Total Bundle Size',
      current: currentMetrics.BUNDLE_SIZE,
      threshold: THRESHOLDS.BUNDLE_SIZE,
      unit: 'KB'
    },
    {
      name: 'Vendors Bundle',
      current: currentMetrics.VENDORS_SIZE,
      threshold: THRESHOLDS.VENDORS_SIZE,
      unit: 'KB'
    }
  ];
  
  bundleMetrics.forEach(metric => {
    const currentKB = Math.round(metric.current / 1000);
    const thresholdKB = Math.round(metric.threshold / 1000);
    const status = metric.current <= metric.threshold ? '🟢 GOOD' : '🔴 TOO LARGE';
    const excess = metric.current > metric.threshold 
      ? `(Thừa: ${Math.round((metric.current - metric.threshold) / 1000)}KB)`
      : '';
    
    console.log(`\n${metric.name}: ${currentKB}KB ${status} ${excess}`);
    console.log(`   Mục tiêu: ≤${thresholdKB}KB`);
  });
}

function generateRecommendations() {
  console.log('\n\n🚀 KHUYẾN NGHỊ OPTIMIZATION:');
  console.log('='.repeat(50));
  
  const recommendations = [];
  
  // LCP recommendations
  if (currentMetrics.LCP > THRESHOLDS.LCP) {
    recommendations.push({
      priority: 'HIGH',
      metric: 'LCP',
      issue: `LCP quá chậm (${currentMetrics.LCP}ms vs ${THRESHOLDS.LCP}ms)`,
      solutions: [
        'Optimize images với Next.js Image component',
        'Preload critical resources',
        'Reduce server response time',
        'Remove render-blocking resources'
      ]
    });
  }
  
  // Bundle size recommendations
  if (currentMetrics.BUNDLE_SIZE > THRESHOLDS.BUNDLE_SIZE) {
    recommendations.push({
      priority: 'HIGH',
      metric: 'Bundle Size',
      issue: `Bundle quá lớn (${Math.round(currentMetrics.BUNDLE_SIZE/1000)}KB vs ${Math.round(THRESHOLDS.BUNDLE_SIZE/1000)}KB)`,
      solutions: [
        'Tree shaking cho Lucide icons',
        'Lazy loading cho heavy components',
        'Remove unused dependencies',
        'Code splitting'
      ]
    });
  }
  
  // CLS recommendations
  if (currentMetrics.CLS > THRESHOLDS.CLS) {
    recommendations.push({
      priority: 'MEDIUM',
      metric: 'CLS',
      issue: `Layout shifts quá nhiều (${currentMetrics.CLS} vs ${THRESHOLDS.CLS})`,
      solutions: [
        'Set explicit dimensions cho images',
        'Reserve space cho dynamic content',
        'Avoid inserting content above existing content'
      ]
    });
  }
  
  recommendations.forEach((rec, index) => {
    console.log(`\n${index + 1}. [${rec.priority}] ${rec.metric}`);
    console.log(`   ❌ Vấn đề: ${rec.issue}`);
    console.log(`   💡 Giải pháp:`);
    rec.solutions.forEach(solution => {
      console.log(`      • ${solution}`);
    });
  });
}

function generateActionPlan() {
  console.log('\n\n📋 ACTION PLAN:');
  console.log('='.repeat(50));
  
  const actions = [
    {
      phase: 'Phase 1 - Quick Wins (1-2 days)',
      tasks: [
        'Implement selective icon imports',
        'Add Next.js Image components',
        'Enable gzip compression',
        'Add loading skeletons'
      ]
    },
    {
      phase: 'Phase 2 - Code Splitting (2-3 days)',
      tasks: [
        'Lazy load PC Builder component',
        'Dynamic imports cho heavy features',
        'Route-based code splitting',
        'Preload critical routes'
      ]
    },
    {
      phase: 'Phase 3 - Advanced Optimization (3-5 days)',
      tasks: [
        'Bundle analysis và tree shaking',
        'Service Worker caching',
        'Critical CSS inlining',
        'Performance monitoring setup'
      ]
    }
  ];
  
  actions.forEach(phase => {
    console.log(`\n🎯 ${phase.phase}:`);
    phase.tasks.forEach(task => {
      console.log(`   ✓ ${task}`);
    });
  });
  
  console.log('\n📈 Expected Results:');
  console.log('   • LCP: 8.53s → <2.5s (70% improvement)');
  console.log('   • Bundle: 278KB → <200KB (28% reduction)');
  console.log('   • CLS: 0.12 → <0.1 (17% improvement)');
}

// Main execution
function main() {
  analyzePerformance();
  generateRecommendations();
  generateActionPlan();
  
  console.log('\n✨ Chạy lại script này sau khi implement các optimizations!');
  console.log('📊 Monitor real-time metrics tại: /performance-dashboard');
}

main();
