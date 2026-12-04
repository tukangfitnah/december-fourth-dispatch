// december-fourth-dispatch — make.fun news-image-20261204.
// "The World in One Day", Friday 4 December 2026.
//
// The poster lives in poster.html; it was rendered once, at build time,
// into entry.png (1024x1024, hand-drawn broadsheet, inline SVG icons).
// This entrypoint does no drawing and needs no network: it copies that
// finished PNG into the grader's output directory and validates it first,
// so a corrupt or oversized file can never reach the judge, and both
// grader runs receive byte-identical output.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB, the competition cap
const MAX_EDGE = 1024; // neither side may exceed 1024 px

const here = dirname(fileURLToPath(import.meta.url));
const sourcePng = resolve(here, "entry.png");

function fail(message: string): never {
  throw new Error(`refusing to ship entry.png: ${message}`);
}

// Reads the bundled PNG and returns [width, height] after checking the
// file is a complete, well-formed PNG inside the competition limits:
// correct 8-byte magic, an IHDR chunk in the right place, sides within
// 1024x1024, total size within 1 MiB, and the 12-byte IEND trailer that
// proves the file was not truncated.
function inspectPng(path: string): [number, number] {
  if (!existsSync(path)) fail(`missing file at ${path}`);
  const size = statSync(path).size;
  if (size > MAX_BYTES) fail(`is ${size} bytes, over the 1 MiB cap`);
  const data = readFileSync(path);
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (data.length < 45 || !magic.every((b, i) => data[i] === b)) {
    fail("does not begin with the PNG magic bytes");
  }
  if (data.toString("ascii", 12, 16) !== "IHDR") {
    fail("has no IHDR chunk at offset 12");
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width > MAX_EDGE || height > MAX_EDGE) {
    fail(`is ${width}x${height}, over the 1024x1024 cap`);
  }
  const trailer = data.subarray(data.length - 12);
  const iendOk =
    trailer.readUInt32BE(0) === 0 &&
    trailer.toString("ascii", 4, 8) === "IEND" &&
    trailer.readUInt32BE(8) === 0xae426082;
  if (!iendOk) fail("is missing its IEND trailer, so it is truncated");
  return [width, height];
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const [w, h] = inspectPng(sourcePng);
const target = join(outputDir, "entry.png");
copyFileSync(sourcePng, target);
console.log(`entry.png validated: ${statSync(sourcePng).size} bytes, ${w}x${h}`);
console.log(`wrote ${target}`);
