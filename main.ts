// One Line, One Laugh — the self-checkout standoff.
// Writes one funny line (<=200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The self-checkout flagged my own bag as an 'unexpected item.' I removed it. It flagged it again. I apologised to the scale. It said, 'Please wait for assistance.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
