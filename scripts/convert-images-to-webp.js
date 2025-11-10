import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const QUALITY = 85;
const DIRECTORIES = [
  join(__dirname, '../attached_assets'),
  join(__dirname, '../attached_assets/stock_images'),
  join(__dirname, '../attached_assets/generated_images')
];

async function convertImage(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .webp({ quality: QUALITY })
      .toFile(outputPath);
    
    const inputStats = await stat(inputPath);
    const outputStats = await stat(outputPath);
    const savings = ((1 - outputStats.size / inputStats.size) * 100).toFixed(1);
    
    console.log(`✓ ${basename(inputPath)} → ${basename(outputPath)} (${savings}% smaller)`);
    return { success: true, savings };
  } catch (error) {
    console.error(`✗ Failed to convert ${basename(inputPath)}:`, error.message);
    return { success: false, error: error.message };
  }
}

async function processDirectory(dir) {
  try {
    const files = await readdir(dir);
    const conversions = [];
    
    for (const file of files) {
      const filePath = join(dir, file);
      const ext = extname(file).toLowerCase();
      
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        const outputPath = filePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        conversions.push(convertImage(filePath, outputPath));
      }
    }
    
    return await Promise.all(conversions);
  } catch (error) {
    console.error(`Error processing directory ${dir}:`, error.message);
    return [];
  }
}

async function main() {
  console.log('🖼️  Starting image conversion to WebP...\n');
  
  let totalConverted = 0;
  let totalFailed = 0;
  
  for (const dir of DIRECTORIES) {
    console.log(`\nProcessing: ${dir}`);
    const results = await processDirectory(dir);
    
    const succeeded = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;
    
    totalConverted += succeeded;
    totalFailed += failed;
  }
  
  console.log(`\n✨ Conversion complete!`);
  console.log(`   Converted: ${totalConverted} images`);
  console.log(`   Failed: ${totalFailed} images`);
}

main();
