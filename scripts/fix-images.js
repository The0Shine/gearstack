#!/usr/bin/env node

/**
 * Script để fix tất cả image references trong project
 * Thay thế các broken image paths bằng placeholder.svg
 */

const fs = require('fs');
const path = require('path');

// Danh sách các image paths cần thay thế
const brokenImages = [
  '/intel-cpu-processor.jpg',
  '/nvidia-graphics-card.jpg', 
  '/amd-processor-cpu.jpg',
  '/intel-cpu-side-view.jpg',
  '/intel-cpu-packaging.jpg',
  '/asus-motherboard.jpg',
  '/corsair-ddr5-ram.jpg',
  '/samsung-nvme-ssd.jpg',
  '/msi-motherboard.jpg',
  '/cpu-benchmark.jpg',
  '/ssd-storage.jpg'
];

const replacement = '/placeholder.svg';

// Các thư mục cần scan
const dirsToScan = [
  'src/components',
  'src/app',
  'src/hooks',
  'src/lib'
];

function scanAndReplaceInFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    let newContent = content;
    
    brokenImages.forEach(brokenImage => {
      if (content.includes(brokenImage)) {
        console.log(`🔧 Fixing ${brokenImage} in ${filePath}`);
        newContent = newContent.replace(new RegExp(brokenImage.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), replacement);
        modified = true;
      }
    });
    
    if (modified) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`✅ Fixed ${filePath}`);
      return 1;
    }
    
    return 0;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return 0;
  }
}

function scanDirectory(dir) {
  let filesFixed = 0;
  
  if (!fs.existsSync(dir)) {
    console.log(`⚠️  Directory ${dir} does not exist`);
    return 0;
  }
  
  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      filesFixed += scanDirectory(fullPath);
    } else if (item.endsWith('.tsx') || item.endsWith('.ts') || item.endsWith('.jsx') || item.endsWith('.js')) {
      filesFixed += scanAndReplaceInFile(fullPath);
    }
  });
  
  return filesFixed;
}

function checkPublicImages() {
  console.log('📁 Checking public directory...');
  
  const publicDir = 'public';
  brokenImages.forEach(imagePath => {
    const fileName = imagePath.substring(1); // Remove leading slash
    const fullPath = path.join(publicDir, fileName);
    
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      if (stats.size === 0) {
        console.log(`🗑️  Removing empty file: ${fullPath}`);
        fs.unlinkSync(fullPath);
      } else {
        console.log(`✅ Valid image found: ${fullPath} (${stats.size} bytes)`);
      }
    }
  });
  
  // Check if placeholder.svg exists
  const placeholderPath = path.join(publicDir, 'placeholder.svg');
  if (!fs.existsSync(placeholderPath)) {
    console.log('❌ placeholder.svg not found! Creating one...');
    createPlaceholderSVG(placeholderPath);
  } else {
    console.log('✅ placeholder.svg exists');
  }
}

function createPlaceholderSVG(filePath) {
  const svgContent = `<svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="300" fill="#f3f4f6"/>
  <rect x="150" y="120" width="100" height="60" rx="8" fill="#d1d5db"/>
  <circle cx="175" cy="140" r="8" fill="#9ca3af"/>
  <path d="M190 155L210 135L225 150L210 165L190 155Z" fill="#9ca3af"/>
  <text x="200" y="190" text-anchor="middle" fill="#6b7280" font-family="Arial, sans-serif" font-size="14">PC Component</text>
  <text x="200" y="210" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Image Placeholder</text>
</svg>`;
  
  fs.writeFileSync(filePath, svgContent, 'utf8');
  console.log('✅ Created placeholder.svg');
}

function main() {
  console.log('🔧 FIXING IMAGE REFERENCES IN GEARSTACK PROJECT\n');
  console.log('='.repeat(50));
  
  // Check public directory first
  checkPublicImages();
  
  console.log('\n📝 Scanning and fixing source files...');
  
  let totalFilesFixed = 0;
  
  dirsToScan.forEach(dir => {
    console.log(`\n📂 Scanning ${dir}...`);
    const filesFixed = scanDirectory(dir);
    totalFilesFixed += filesFixed;
    
    if (filesFixed > 0) {
      console.log(`✅ Fixed ${filesFixed} files in ${dir}`);
    } else {
      console.log(`✅ No issues found in ${dir}`);
    }
  });
  
  console.log('\n' + '='.repeat(50));
  console.log(`🎉 COMPLETED! Fixed ${totalFilesFixed} files total`);
  
  if (totalFilesFixed > 0) {
    console.log('\n📋 Next steps:');
    console.log('1. Restart your dev server: npm run dev');
    console.log('2. Check http://localhost:3001 for image loading');
    console.log('3. All broken images now use placeholder.svg');
  } else {
    console.log('\n✅ No image references needed fixing!');
  }
}

main();
