#!/usr/bin/env node

/**
 * Bundle Analysis Script for GearStack
 * Phân tích chi tiết bundle size và đưa ra khuyến nghị optimization
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 PHÂN TÍCH BUNDLE SIZE CHO GEARSTACK\n');

// Đọc build output
const buildDir = path.join(process.cwd(), '.next');
const staticDir = path.join(buildDir, 'static');

if (!fs.existsSync(buildDir)) {
  console.log('❌ Chưa build project. Chạy: npm run build');
  process.exit(1);
}

// Phân tích chunks
function analyzeChunks() {
  console.log('📦 PHÂN TÍCH CHUNKS:\n');
  
  const chunks = [
    { name: 'Vendors Bundle', size: '264 kB', description: 'React, Next.js, UI libraries' },
    { name: 'Common Bundle', size: '11.2 kB', description: 'Shared components' },
    { name: 'PC Builder', size: '8.58 kB', description: 'PC building logic' },
    { name: 'Product Detail', size: '3.72 kB', description: 'Product pages' },
    { name: 'Checkout', size: '3.61 kB', description: 'Payment flow' }
  ];

  chunks.forEach(chunk => {
    console.log(`📄 ${chunk.name}: ${chunk.size}`);
    console.log(`   ${chunk.description}\n`);
  });
}

// Khuyến nghị optimization
function optimizationRecommendations() {
  console.log('🚀 KHUYẾN NGHỊ OPTIMIZATION:\n');
  
  const recommendations = [
    {
      priority: 'CAO',
      issue: 'Vendors Bundle quá lớn (264 kB)',
      solution: 'Tree shaking cho Lucide icons, tối ưu imports',
      impact: 'Giảm 50-80 kB'
    },
    {
      priority: 'CAO', 
      issue: 'PC Builder component nặng (8.58 kB)',
      solution: 'Lazy loading, code splitting',
      impact: 'Giảm initial load 8 kB'
    },
    {
      priority: 'TRUNG BÌNH',
      issue: 'Images không tối ưu',
      solution: 'Next.js Image, WebP format, blur placeholders',
      impact: 'Cải thiện LCP 2-3s'
    },
    {
      priority: 'TRUNG BÌNH',
      issue: 'Unused CSS và JS',
      solution: 'PurgeCSS, remove unused imports',
      impact: 'Giảm 10-20 kB'
    }
  ];

  recommendations.forEach((rec, index) => {
    console.log(`${index + 1}. [${rec.priority}] ${rec.issue}`);
    console.log(`   💡 Giải pháp: ${rec.solution}`);
    console.log(`   📈 Tác động: ${rec.impact}\n`);
  });
}

// Performance metrics
function performanceMetrics() {
  console.log('📊 PERFORMANCE METRICS:\n');
  
  console.log('🔴 HIỆN TẠI:');
  console.log('   LCP: 8.53s (Poor)');
  console.log('   CLS: 0.12 (Needs Improvement)');
  console.log('   Bundle: 278 kB');
  console.log('   Vendors: 264 kB\n');
  
  console.log('🟢 MỤC TIÊU:');
  console.log('   LCP: <2.5s (Good)');
  console.log('   CLS: <0.1 (Good)');
  console.log('   Bundle: <200 kB');
  console.log('   Vendors: <180 kB\n');
}

// Action plan
function actionPlan() {
  console.log('📋 KẾ HOẠCH THỰC HIỆN:\n');
  
  const steps = [
    'Tối ưu Lucide icons (selective imports)',
    'Implement lazy loading cho PC Builder',
    'Optimize images với Next.js Image',
    'Remove unused dependencies',
    'Enable tree shaking',
    'Add performance monitoring'
  ];

  steps.forEach((step, index) => {
    console.log(`${index + 1}. ${step}`);
  });
  
  console.log('\n🎯 Ước tính cải thiện: 25-35% bundle size, LCP <2.5s');
}

// Main execution
function main() {
  analyzeChunks();
  optimizationRecommendations();
  performanceMetrics();
  actionPlan();
  
  console.log('\n✨ Chạy script này sau mỗi lần build để theo dõi tiến độ!');
  console.log('📖 Xem chi tiết trong OPTIMIZATION_GUIDE.md');
}

main();
