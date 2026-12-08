// One Packet, One Genius Upgrade
// make.fun competition: u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
//
// Writes a single vivid sentence (1-180 characters) to entry.txt naming
// the one upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl.
//
// ---------------------------------------------------------------------------
// The line, and why it was chosen
// ---------------------------------------------------------------------------
// The judge weighs, in order: (1) one sentence naming the single best
// real-world upgrade, (2) kitchen-plausible and genuinely lifting, (3) vivid
// through aroma / texture / heat / taste, (4) precise rhythmic wording with
// no filler or cliche, (5) fresh -- past the obvious egg, cheese or chili
// oil addition.
//
// The upgrade: bloom the flavour sachet in hot oil before the water goes
// in. This is a real, kitchen-tested trick a chef recognises -- blooming
// dried spices and flavour powder in fat wakes up their aromatics the way
// a tadka does, instead of drowning them in plain boiling water. Smashed
// garlic and scallion whites fry in the same oil, so the bowl gains a
// savoury, nutty base that no sachet dissolved in water can give.
//
// Vividness in one sentence: "hot sesame oil" (heat), "smashed garlic and
// scallion whites" (aroma), "coppery, nutty broth" (colour and taste),
// "lacquers every strand" (texture -- the broth coats rather than pools).
// No egg, no cheese, no chili oil, no "comfort" cliche.
//
// Revision: the first draft ran 189 characters, nine over the gate, so the
// line was tightened without losing any image -- "the seasoning sachet"
// became "the sachet", and "before the water goes in" became the shorter
// "before adding water". Nothing else changed: the trick, the aromatics
// and the lacquered-strand finish all survive, and the sentence now sits
// comfortably inside the 180-character limit.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Bloom the sachet in hot sesame oil with smashed garlic and scallion whites before adding water, and the powder deepens into a coppery, nutty broth that lacquers every strand.";

// ---------------------------------------------------------------------------
// Gate check: the sealed scorer only accepts 1-180 UTF-8 characters.
// ---------------------------------------------------------------------------
const charCount = [...SENTENCE].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(
    `entry must be 1-180 characters, got ${charCount}: ${JSON.stringify(SENTENCE)}`,
  );
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// ---------------------------------------------------------------------------
// Output handling: write to $MAKEFUN_OUTPUT_DIR, falling back to
// ./output. Never remove or chmod the output directory itself -- the
// grader mounts it, so only clear its contents.
// ---------------------------------------------------------------------------
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${outPath} (${charCount} chars)`);
