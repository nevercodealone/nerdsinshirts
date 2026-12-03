#!/usr/bin/env node
// Convert a delivered header image to the 1200x630 Open Graph JPEG.
// Usage: node .opencode/skill/content-intake/scripts/header-image.mjs <input> <output>
import sharp from 'sharp';

const [input, output] = process.argv.slice(2);

if (!input || !output) {
  console.error('Usage: node header-image.mjs <input> <output>');
  process.exit(1);
}

const source = await sharp(input).metadata();
console.log(`Input:  ${source.format} ${source.width}x${source.height} (${input})`);

if (source.format !== 'jpeg' && source.format !== 'png' && source.format !== 'webp') {
  console.error(`Unsupported input format: ${source.format}`);
  process.exit(1);
}

// Cover with an east anchor: the crop comes from the left, so the signature
// at the bottom right of the artwork survives. At the exact 1200:630 ratio
// this is a plain resize.
await sharp(input)
  .resize(1200, 630, { fit: 'cover', position: 'east' })
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(output);

const result = await sharp(output).metadata();
console.log(`Output: ${result.format} ${result.width}x${result.height} (${output})`);
