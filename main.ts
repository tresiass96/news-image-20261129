// main.ts — news-image-20261129 entry runner (Node 22, stdlib only).
//
// The entry image is a fixed, pre-rendered PNG (entry.png, 1024x1024,
// 336,604 bytes) built from render.html in this repo. This program does
// exactly one thing: it copies that PNG byte-for-byte into the output
// directory the harness provides, after checking it against the
// competition limits. There is no network access, no randomness, no
// clock, and no image generation at run time, so two runs always write
// identical bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

// The PNG must exist next to this file.
if (!existsSync(source)) fail(`entry.png not found next to main.ts (${source})`);

const bytes = readFileSync(source);

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 33 || !signature.every((b, i) => bytes[i] === b)) {
  fail("entry.png is not a PNG file");
}

// IHDR chunk: the chunk type must read "IHDR" (offsets 12-15), and the
// width and height are big-endian uint32 at offsets 16 and 20.
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  fail("entry.png has no IHDR chunk where one is expected");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
  fail(`entry.png is ${width}x${height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`);
}

if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target);
if (written.size !== bytes.length) {
  fail(`wrote ${written.size} bytes, expected ${bytes.length}`);
}

// Read the copy back and confirm it is byte-for-byte identical.
const copied = readFileSync(target);
if (!copied.equals(bytes)) {
  fail("copied entry.png differs from the source");
}

console.error(
  `entry ok: ${target} (${written.size} bytes, ${width}x${height}, deterministic copy)`,
);
