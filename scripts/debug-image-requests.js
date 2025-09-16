#!/usr/bin/env node

/**
 * Script để debug image requests và tìm nguồn gốc của các 404 errors
 */

const fs = require('fs');
const path = require('path');

// Các image paths có thể gây vấn đề
const suspiciousImages = [
  'cpu-benchmark.jpg',
  'nvidia-rtx-4070',
  'intel-cpu-processor.jpg',
  'nvidia-graphics-card.jpg',
  'localhost:3000',
  'http://localhost:3000'
];

function searchInFile(filePath, searchTerms) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const findings = [];
    
    searchTerms.forEach(term => {
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        if (line.toLowerCase().includes(term.toLowerCase())) {
          findings.push({
            term,
            line: index + 1,
            content: line.trim()
          });
        }
      });
    });
    
    return findings;
  } catch (error) {
    return [];
  }
}

function searchDirectory(dir, searchTerms) {
  const results = [];
  
  if (!fs.existsSync(dir)) {
    return results;
  }
  
  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      results.push(...searchDirectory(fullPath, searchTerms));
    } else if (item.endsWith('.tsx') || item.endsWith('.ts') || item.endsWith('.jsx') || item.endsWith('.js') || item.endsWith('.json') || item.endsWith('.md')) {
      const findings = searchInFile(fullPath, searchTerms);
      if (findings.length > 0) {
        results.push({
          file: fullPath,
          findings
        });
      }
    }
  });
  
  return results;
}

function checkPublicDirectory() {
  console.log('📁 Checking public directory for suspicious files...');
  
  const publicDir = 'public';
  if (!fs.existsSync(publicDir)) {
    console.log('❌ Public directory not found');
    return;
  }
  
  const files = fs.readdirSync(publicDir);
  const imageFiles = files.filter(file => 
    file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.jpeg') || file.endsWith('.webp')
  );
  
  console.log(`📊 Found ${imageFiles.length} image files in public:`);
  imageFiles.forEach(file => {
    const fullPath = path.join(publicDir, file);
    const stats = fs.statSync(fullPath);
    console.log(`  - ${file}: ${stats.size} bytes`);
  });
}

function checkNextConfig() {
  console.log('\n🔧 Checking Next.js configuration...');
  
  const configFiles = ['next.config.js', 'next.config.ts', 'next.config.mjs'];
  
  configFiles.forEach(configFile => {
    if (fs.existsSync(configFile)) {
      console.log(`📄 Found ${configFile}`);
      const findings = searchInFile(configFile, suspiciousImages);
      if (findings.length > 0) {
        console.log('⚠️  Suspicious content in config:');
        findings.forEach(finding => {
          console.log(`  Line ${finding.line}: ${finding.content}`);
        });
      }
    }
  });
}

function main() {
  console.log('🔍 DEBUGGING IMAGE REQUESTS IN GEARSTACK PROJECT\n');
  console.log('='.repeat(60));
  
  // Check public directory
  checkPublicDirectory();
  
  // Check Next.js config
  checkNextConfig();
  
  console.log('\n📝 Searching for suspicious image references...');
  
  const dirsToSearch = [
    'src',
    'public',
    'scripts',
    '.'
  ];
  
  let totalFindings = 0;
  
  dirsToSearch.forEach(dir => {
    console.log(`\n📂 Searching in ${dir}...`);
    const results = searchDirectory(dir, suspiciousImages);
    
    if (results.length > 0) {
      results.forEach(result => {
        console.log(`\n🔍 ${result.file}:`);
        result.findings.forEach(finding => {
          console.log(`  Line ${finding.line}: ${finding.content}`);
          totalFindings++;
        });
      });
    } else {
      console.log('  ✅ No suspicious references found');
    }
  });
  
  console.log('\n' + '='.repeat(60));
  console.log(`🎯 SUMMARY: Found ${totalFindings} suspicious references`);
  
  if (totalFindings === 0) {
    console.log('\n✅ No suspicious image references found in source code!');
    console.log('\n🔍 The 404 errors might be caused by:');
    console.log('1. Browser cache - Try hard refresh (Ctrl+Shift+R)');
    console.log('2. Service Worker cache - Check DevTools > Application > Storage');
    console.log('3. Prefetch/Preload requests - Check Network tab in DevTools');
    console.log('4. Third-party libraries or components');
    console.log('\n💡 Recommended actions:');
    console.log('1. Clear browser cache completely');
    console.log('2. Check DevTools Network tab for request origins');
    console.log('3. Disable cache in DevTools and reload');
    console.log('4. Check for any service workers or PWA configurations');
  } else {
    console.log('\n🔧 Found suspicious references that need fixing!');
  }
}

main();
