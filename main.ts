// main.ts — entry program for news-image-20261129, v2 "edisi hasil".
//
// The image itself is a fixed, pre-rendered PNG that lives in this
// repository as entry.png (1024x1024). It was produced from render.html
// and sums up Sunday 29 November 2026 using the results that arrived
// overnight: the Spanish election outcome, the OPEC+ decision, and the
// Qatar Grand Prix.
//
// At run time this program only does three things: it reads entry.png
// from the directory it sits in, it sanity-checks the file against the
// competition's limits, and it copies the bytes unchanged into the
// output directory the harness hands it. There is no network access,
// no clock reading, and no randomness anywhere, so running it twice
// always produces the same output bytes.
//
// Runs on Node 22, standard library only.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Competition limits for the image.
const MAX_BYTES = 1_048_576;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

// The eight bytes every PNG file begins with.
const PNG_SIGNATURE = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

// Locate the image next to this file, and the output directory.
const here = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destFile = join(outDir, "entry.png");

if (!existsSync(sourceFile)) {
  fail(`entry.png is missing next to main.ts (${sourceFile})`);
}

const png = readFileSync(sourceFile);

// Check the PNG signature first. A file that is not a PNG at all
// should fail here, before any of the deeper checks run.
if (png.length < 33 || !PNG_SIGNATURE.every((b, i) => png[i] === b)) {
  fail("entry.png does not start with the PNG signature");
}

// The first chunk has to be IHDR, and it carries the width and height
// as big-endian uint32s at offsets 16 and 20.
if (png.toString("ascii", 12, 16) !== "IHDR") {
  fail("entry.png has no IHDR chunk where one is expected");
}
const w = png.readUInt32BE(16);
const h = png.readUInt32BE(20);
if (w !== WANT_WIDTH || h !== WANT_HEIGHT) {
  fail(`entry.png is ${w}x${h}, expected ${WANT_WIDTH}x${WANT_HEIGHT}`);
}

if (png.length > MAX_BYTES) {
  fail(`entry.png is ${png.length} bytes, over the ${MAX_BYTES} byte limit`);
}

// Write the copy, then read it back to prove it landed whole.
mkdirSync(outDir, { recursive: true });
copyFileSync(sourceFile, destFile);

const copied = statSync(destFile);
if (copied.size !== png.length) {
  fail(`wrote ${copied.size} bytes, expected ${png.length}`);
}
if (!readFileSync(destFile).equals(png)) {
  fail("the copied entry.png differs from the source");
}

console.error(
  `entry ok: ${destFile} (${copied.size} bytes, ${w}x${h}, deterministic copy)`,
);
