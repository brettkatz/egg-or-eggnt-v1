/**
 * generateImageData.mjs
 *
 * This script scans the /public/eggs and /public/eggnts directories
 * and generates src/imageData.ts with all image files found.
 *
 * Usage: npm run generate:imageData
 *
 * Run this script every time you add or remove images from:
 *   - /public/eggs/
 *   - /public/eggnts/
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Supported image extensions
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

/**
 * Reads a directory and returns sorted image filenames
 */
function getImageFiles(dirPath) {
  if (!fs.existsSync(dirPath)) {
    console.warn(`Warning: Directory does not exist: ${dirPath}`);
    return [];
  }

  const files = fs.readdirSync(dirPath);

  return files
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return IMAGE_EXTENSIONS.includes(ext);
    })
    .sort((a, b) => a.localeCompare(b));
}

/**
 * Generates the TypeScript file content
 */
function generateTypeScriptContent(eggs, eggnts) {
  const eggsArray = eggs.map((f) => `  "/eggs/${f}"`).join(",\n");
  const eggntsArray = eggnts.map((f) => `  "/eggnts/${f}"`).join(",\n");

  return `// AUTO-GENERATED FILE. Do not edit by hand.
// Run \`npm run generate:imageData\` after adding/removing images.

export type ImageItem = {
  src: string;
  isEgg: boolean;
};

export const EGGS: string[] = [
${eggsArray}
];

export const EGGNTS: string[] = [
${eggntsArray}
];

export const ALL_IMAGES: ImageItem[] = [
  ...EGGS.map((src) => ({ src, isEgg: true })),
  ...EGGNTS.map((src) => ({ src, isEgg: false })),
];
`;
}

// Main execution
const eggsDir = path.join(projectRoot, "public", "eggs");
const eggntsDir = path.join(projectRoot, "public", "eggnts");
const outputPath = path.join(projectRoot, "src", "imageData.ts");

console.log("Scanning image directories...");
console.log(`  Eggs folder: ${eggsDir}`);
console.log(`  Eggnts folder: ${eggntsDir}`);

const eggFiles = getImageFiles(eggsDir);
const eggntFiles = getImageFiles(eggntsDir);

console.log(`\nFound ${eggFiles.length} egg images:`);
eggFiles.forEach((f) => console.log(`  - ${f}`));

console.log(`\nFound ${eggntFiles.length} eggnt images:`);
eggntFiles.forEach((f) => console.log(`  - ${f}`));

const content = generateTypeScriptContent(eggFiles, eggntFiles);
fs.writeFileSync(outputPath, content, "utf-8");

console.log(`\n✅ Generated ${outputPath}`);
console.log(`   Total images: ${eggFiles.length + eggntFiles.length}`);

