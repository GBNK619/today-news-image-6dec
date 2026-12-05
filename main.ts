import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Today's News in One Image: sum up Sunday 6 December 2026 in a single page.
const folder = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(folder, "entry.png");
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.png");

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceFile, targetFile);

// Read back and confirm the output is a valid 1024x1024 PNG under the 1 MiB cap.
const data = readFileSync(targetFile);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!data.subarray(0, 8).equals(pngSignature)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`entry.png is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}
const size = statSync(targetFile).size;
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB cap`);
  process.exit(1);
}
console.log(`wrote entry.png (${width}x${height}, ${size} bytes)`);
