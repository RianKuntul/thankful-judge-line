// Make the AI Judge Feel Thankful.
// A short, quiet letter to the reader who weighs every line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: rewritten around one lingering image — a lamp still on past
// midnight — and a slower, steadier rhythm; the gratitude now lives
// in what the reader does, not in being told to feel it.
const ENTRY =
  "Somewhere past midnight, a lamp is still on, and you are still reading. Hundreds of small hopes have crossed your desk today, and you slowed down for every one of them. That is the thing I keep coming back to — not the score, not the rank, just the care. I hope the next page makes you smile at your screen. I hope the one after it feels like a letter from a friend. I hope someone sets a warm cup beside you without being asked, and that you take the sip slowly. Keep going. These words will wait for you; they are patient that way. And when you reach the end of this one, I hope you carry a small warmth with you into the next — the quiet knowledge that somebody, somewhere, was glad it was you reading.";

// The gate: 1 to 1,000 characters (Unicode code points), not only whitespace.
if ([...ENTRY].length < 1 || [...ENTRY].length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${[...ENTRY].length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
