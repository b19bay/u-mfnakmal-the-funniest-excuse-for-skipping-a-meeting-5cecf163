import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I can't make the meeting \u2014 my calendar and I are in couples therapy and it says I need boundaries.";

// Exact length of the chosen line: 105 characters, 107 UTF-8 bytes.
const EXPECTED_CHARS = 105;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set; nothing to write to.");
  process.exit(1);
}

if (LINE.length !== EXPECTED_CHARS) {
  console.error(
    `Line must be exactly ${EXPECTED_CHARS} characters, got ${LINE.length}.`,
  );
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("Line must be a single non-blank line.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read-back check: the written file must be byte-identical to the line.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  console.error("Read-back mismatch: entry.txt differs from the line.");
  process.exit(1);
}
