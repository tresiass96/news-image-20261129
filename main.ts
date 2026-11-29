// main.ts — news-image-20261129 v2 entry runner (Node 22, stdlib only).
//
// v2, "edisi hasil": the entry image is a fixed, pre-rendered PNG
// (entry.png, 1024x1024) produced from render.html in this repository.
// It sums up Sunday 29 November 2026 with the results that landed
// overnight: Spain's election outcome, the OPEC+ decision and the
// Qatar Grand Prix.
//
// What this program does at run time: it reads entry.png from beside
// itself, checks it against the competition's limits (PNG, 1024x1024,
// at most 1 MiB), and copies it byte-for-byte to the output directory
// the harness provides. It never touches the network, never reads the
// clock, and never generates anything random, so two runs always write
// identical bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1_048_576; // 1 MiB
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// PNG files start with these eight bytes.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function die(reason: string): never {
  console.error(`entry check failed: ${reason}`);
  process.exit(1);
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const imagePath = join(repoDir, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

if (!existsSync(imagePath)) {
  die(`entry.png is missing next to main.ts (${imagePath})`);
}

const image = readFileSync(imagePath);

if (image.length < 33 || !PNG_MAGIC.every((byte, i) => image[i] === byte)) {
  die("entry.png does not start with the PNG signature");
}

// The first chunk must be IHDR; its width and height are big-endian
// uint32 values at byte offsets 16 and 20.
if (image.toString("ascii", 12, 16) !== "IHDR") {
  die("entry.png has no IHDR chunk where one is expected");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  die(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

if (image.length > LIMIT_BYTES) {
  die(`entry.png is ${image.length} bytes, over the ${LIMIT_BYTES} byte limit`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(imagePath, outputPath);

// Confirm the copy landed whole and identical.
const written = statSync(outputPath);
if (written.size !== image.length) {
  die(`wrote ${written.size} bytes, expected ${image.length}`);
}
if (!readFileSync(outputPath).equals(image)) {
  die("the copied entry.png differs from the source");
}

console.error(
  `entry ok: ${outputPath} (${written.size} bytes, ${width}x${height}, deterministic copy)`,
);
