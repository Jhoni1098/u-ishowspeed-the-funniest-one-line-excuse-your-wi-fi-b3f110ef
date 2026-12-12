// The router finally gets to tell its side of the story.
// Drafts considered:
//  1. "I didn't drop you; your microwave started screaming on my channel,
//      47 devices asked for 4K, and my blinking light filed for divorce."
//  2. "I wasn't buffering, I was hiding: the microwave was yelling, your
//      fridge joined the network, and my blinking light needed a break."
//  3. "My light wasn't blinking, it was winking for help: 52 devices, one
//      microwave, and you still asked why the Zoom call froze."
// The winner keeps the concrete culprits (microwave on the shared band,
// a queue of devices demanding 4K) and saves the blinking-light twist
// for the last three words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Tightened on revision: "wasn't blinking" lands the SOS twist faster
// than spelling out "not really blinking at all" before it.
const line: string =
  "Sorry, the microwave mugged me on 2.4GHz, 41 devices demanded 4K, and my blinking light wasn't blinking — it was tapping SOS.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(line);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");

// Read back and verify exactly what the gate will see.
const written = readFileSync(OUTPUT_PATH, "utf8").replace(/\n$/, "");
validate(written);
if (written !== line) {
  throw new Error("readback does not match the intended line");
}
console.log(`${written} (${[...written].length} chars)`);
