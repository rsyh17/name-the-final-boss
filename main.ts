import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final boss name: one to three words and nothing else, byte-identical
// on every run. Revised pass: the first draft ("Queen of Retries") was witty
// but leaned on a familiar "Queen of X" template and sounded more like a
// joke than a threat. This one carries real weight when spoken aloud — a
// maw that devours tomorrow itself: no future gets past this fight, which
// is exactly how a last encounter should feel. Epic, fresh, and it never
// explains itself.
const NAME = "Maw of Tomorrow";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
