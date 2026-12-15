// Quick Fix, Three Days Later — make.fun entry program.
// Zero dependencies, no network. Writes the one status line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Quick-fix update: I promised to fix address autocomplete before lunch. Three days and a full rewrite later, every order now goes to the customer's childhood home — three grandmas have signed for gaming PCs and won't give them back. Five-star delivery!";

// Gate self-check: single line, 1-280 code points, not only whitespace.
// Hardened in round 2: also reject control characters and leading/trailing
// whitespace, so a stray space can never silently eat the character budget
// or make the judged line differ from the line reviewed here.
function validate(text: string): string[] {
  const problems: string[] = [];
  const count: number = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > 280) problems.push(`length ${count} outside 1-280`);
  if (/[\r\n]/.test(text)) problems.push("contains a line break (must be one line)");
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\u0000-\u001F\u007F]/.test(text)) problems.push("contains control characters");
  return problems;
}

// Optional argv[2] overrides the candidate text, for negative self-checks only;
// the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");
console.log(`wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`);
