#!/usr/bin/env node

/**
 * Script để clear cache và restart development server
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function clearNextCache() {
  console.log('🧹 Clearing Next.js cache...');
  
  const nextDir = '.next';
  if (fs.existsSync(nextDir)) {
    try {
      // On Windows, use rmdir /s /q
      if (process.platform === 'win32') {
        execSync(`rmdir /s /q "${nextDir}"`, { stdio: 'inherit' });
      } else {
        execSync(`rm -rf "${nextDir}"`, { stdio: 'inherit' });
      }
      console.log('✅ Next.js cache cleared');
    } catch (error) {
      console.log('⚠️  Could not clear .next directory:', error.message);
    }
  } else {
    console.log('✅ No .next directory found');
  }
}

function clearNodeModulesCache() {
  console.log('🧹 Clearing node_modules cache...');
  
  try {
    execSync('npm cache clean --force', { stdio: 'inherit' });
    console.log('✅ npm cache cleared');
  } catch (error) {
    console.log('⚠️  Could not clear npm cache:', error.message);
  }
}

function validatePublicImages() {
  console.log('🔍 Validating public images...');
  
  const publicDir = 'public';
  if (!fs.existsSync(publicDir)) {
    console.log('❌ Public directory not found');
    return false;
  }
  
  const files = fs.readdirSync(publicDir);
  const imageFiles = files.filter(file => 
    file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.jpeg') || file.endsWith('.webp')
  );
  
  let hasEmptyFiles = false;
  
  imageFiles.forEach(file => {
    const fullPath = path.join(publicDir, file);
    const stats = fs.statSync(fullPath);
    if (stats.size === 0) {
      console.log(`🗑️  Removing empty file: ${file}`);
      fs.unlinkSync(fullPath);
      hasEmptyFiles = true;
    }
  });
  
  // Check if placeholder.svg exists
  const placeholderPath = path.join(publicDir, 'placeholder.svg');
  if (!fs.existsSync(placeholderPath)) {
    console.log('❌ placeholder.svg not found! Creating...');
    createPlaceholderSVG(placeholderPath);
  } else {
    console.log('✅ placeholder.svg exists');
  }
  
  return !hasEmptyFiles;
}

function createPlaceholderSVG(filePath) {
  const svgContent = `<svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="300" fill="#f3f4f6"/>
  <rect x="150" y="120" width="100" height="60" rx="8" fill="#d1d5db"/>
  <circle cx="170" cy="140" r="8" fill="#9ca3af"/>
  <rect x="185" y="135" width="50" height="4" fill="#9ca3af"/>
  <rect x="185" y="145" width="35" height="4" fill="#9ca3af"/>
  <text x="200" y="200" text-anchor="middle" fill="#6b7280" font-family="Arial, sans-serif" font-size="14">PC Component</text>
</svg>`;
  
  fs.writeFileSync(filePath, svgContent);
  console.log('✅ Created placeholder.svg');
}

function showBrowserInstructions() {
  console.log('\n🌐 BROWSER CACHE CLEARING INSTRUCTIONS:');
  console.log('='.repeat(50));
  console.log('1. Hard Refresh: Ctrl + Shift + R (Windows) / Cmd + Shift + R (Mac)');
  console.log('2. Open DevTools (F12) > Network tab > Check "Disable cache"');
  console.log('3. Or clear all browser data: Ctrl + Shift + Delete');
  console.log('4. For complete reset: DevTools > Application > Storage > Clear site data');
  console.log('\n💡 If you still see 404 errors, try:');
  console.log('- Test in incognito/private mode');
  console.log('- Try a different browser');
  console.log('- Check Network tab in DevTools for request origins');
}

function main() {
  console.log('🚀 CLEARING CACHE AND RESTARTING GEARSTACK DEV SERVER\n');
  console.log('='.repeat(60));
  
  // Step 1: Validate and clean public images
  console.log('📁 Step 1: Validating public directory...');
  const imagesValid = validatePublicImages();
  
  // Step 2: Clear Next.js cache
  console.log('\n🧹 Step 2: Clearing caches...');
  clearNextCache();
  clearNodeModulesCache();
  
  // Step 3: Show browser instructions
  showBrowserInstructions();
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ CACHE CLEARING COMPLETED!');
  console.log('\n🎯 Next steps:');
  console.log('1. Clear your browser cache (see instructions above)');
  console.log('2. Restart dev server: npm run dev');
  console.log('3. Open http://localhost:3001 (or 3000)');
  console.log('4. Check Network tab in DevTools - should be no 404s');
  
  if (imagesValid) {
    console.log('\n✨ All images are now properly configured!');
  } else {
    console.log('\n⚠️  Some image issues were fixed. Please restart dev server.');
  }
  
  console.log('\n📋 Troubleshooting:');
  console.log('- If 404s persist: Check CACHE_CLEAR_GUIDE.md');
  console.log('- For debugging: Run "node scripts/debug-image-requests.js"');
  console.log('- For validation: Run "node scripts/fix-images.js"');
}

main();
