import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Today's News in One Image: sum up Sunday 6 December 2026 in a single page.
const folder = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(folder, "entry.png");
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.png");

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceFile, targetFile);
console.log("wrote entry.png");
