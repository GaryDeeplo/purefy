import { readdir, stat } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIRECTORIES = [
  join(__dirname, '../attached_assets'),
  join(__dirname, '../attached_assets/stock_images'),
  join(__dirname, '../attached_assets/generated_images')
];

async function checkFileExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function verifyDirectory(dir) {
  const files = await readdir(dir);
  const results = [];
  
  for (const file of files) {
    const ext = extname(file).toLowerCase();
    
    if (['.jpg', '.jpeg', '.png'].includes(ext)) {
      const originalPath = join(dir, file);
      const webpPath = originalPath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
      
      const webpExists = await checkFileExists(webpPath);
      
      if (webpExists) {
        const originalStats = await stat(originalPath);
        const webpStats = await stat(webpPath);
        const savings = ((1 - webpStats.size / originalStats.size) * 100).toFixed(1);
        
        results.push({
          file,
          originalSize: originalStats.size,
          webpSize: webpStats.size,
          savings,
          webpExists: true
        });
      } else {
        results.push({
          file,
          webpExists: false
        });
      }
    }
  }
  
  return results;
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function main() {
  console.log('📊 WebP Conversion Verification Report\n');
  console.log('=' .repeat(80));
  
  let totalOriginal = 0;
  let totalWebP = 0;
  let convertedCount = 0;
  let missingCount = 0;
  
  const allResults = [];
  
  for (const dir of DIRECTORIES) {
    const dirName = dir.split('/').pop() || 'attached_assets';
    console.log(`\n📁 ${dirName}\n`);
    console.log('-'.repeat(80));
    
    const results = await verifyDirectory(dir);
    
    for (const result of results) {
      if (result.webpExists) {
        console.log(`✓ ${result.file}`);
        console.log(`  Original: ${formatBytes(result.originalSize)} → WebP: ${formatBytes(result.webpSize)} (${result.savings}% smaller)`);
        
        totalOriginal += result.originalSize;
        totalWebP += result.webpSize;
        convertedCount++;
        allResults.push(result);
      } else {
        console.log(`✗ ${result.file} - WebP version not found!`);
        missingCount++;
      }
    }
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('\n📈 Summary Statistics:\n');
  console.log(`Total images converted: ${convertedCount}`);
  console.log(`Missing WebP files: ${missingCount}`);
  console.log(`Total original size: ${formatBytes(totalOriginal)}`);
  console.log(`Total WebP size: ${formatBytes(totalWebP)}`);
  
  const overallSavings = ((1 - totalWebP / totalOriginal) * 100).toFixed(1);
  console.log(`Overall savings: ${overallSavings}%`);
  console.log(`Bandwidth saved: ${formatBytes(totalOriginal - totalWebP)}`);
  
  // File type breakdown
  const pngResults = allResults.filter(r => r.file.toLowerCase().endsWith('.png'));
  const jpgResults = allResults.filter(r => r.file.toLowerCase().match(/\.(jpg|jpeg)$/i));
  
  if (pngResults.length > 0) {
    const avgPngSavings = (pngResults.reduce((sum, r) => sum + parseFloat(r.savings), 0) / pngResults.length).toFixed(1);
    console.log(`\nPNG files (${pngResults.length}): Average ${avgPngSavings}% reduction`);
  }
  
  if (jpgResults.length > 0) {
    const avgJpgSavings = (jpgResults.reduce((sum, r) => sum + parseFloat(r.savings), 0) / jpgResults.length).toFixed(1);
    console.log(`JPG files (${jpgResults.length}): Average ${avgJpgSavings}% reduction`);
  }
  
  console.log('\n' + '='.repeat(80));
}

main();
