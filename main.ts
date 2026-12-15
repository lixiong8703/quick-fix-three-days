import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

// The entry is a tiny status update with a delayed punchline: a lunch-time
// promise, a three-day rewrite, and deliveries landing at childhood homes.
const ENTRY =
  "Quick-fix update: I promised to fix address autocomplete before lunch. Three days and a full rewrite later, every order now goes to the customer's childhood home — three grandmas have signed for gaming PCs and won't give them back. Five-star delivery!";

// Comic structure, in three beats:
//   1. Setup: a confident promise to fix autocomplete before lunch.
//   2. Escalation: three days pass and the "quick fix" becomes a rewrite.
//   3. Reversal: orders reach childhood homes, grandmas keep the gaming
//      PCs, and the narrator still calls it five-star delivery. The gap
//      between the tiny promise and the cheerful disaster is the joke.

/**
 * Gate-check a candidate entry before anything is written.
 *
 * Rules: exactly one line, 1-280 Unicode code points, not pure whitespace,
 * no control characters, and no leading or trailing whitespace. Each
 * failure names the broken rule and, where useful, the observed value, so
 * a rejected negative test explains itself without extra debugging.
 */
function validateEntry(candidate: string): void {
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("invalid entry: must be a single line, but a line break was found");
  }

  // Spread iteration counts Unicode code points, not UTF-16 code units,
  // so characters outside the basic multilingual plane count once.
  const codePointCount = [...candidate].length;
  if (codePointCount < 1 || codePointCount > 280) {
    throw new Error(
      `invalid entry: must contain 1-280 code points, but it contains ${codePointCount}`,
    );
  }

  if (candidate.trim().length === 0) {
    throw new Error("invalid entry: must contain visible text, not only whitespace");
  }

  const control = candidate.match(/[\u0000-\u001f\u007f-\u009f]/);
  if (control !== null) {
    const code = control[0].codePointAt(0) ?? 0;
    throw new Error(
      `invalid entry: control character U+${code.toString(16).toUpperCase().padStart(4, "0")} is not allowed`,
    );
  }

  if (candidate !== candidate.trim()) {
    throw new Error(
      "invalid entry: leading or trailing whitespace is not allowed; trim the text first",
    );
  }
}

// An optional command-line value replaces the entry only so invalid inputs
// can be exercised by negative tests; normal runs always use ENTRY above.
const candidate = process.argv[2] ?? ENTRY;
validateEntry(candidate);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), candidate, "utf8");
