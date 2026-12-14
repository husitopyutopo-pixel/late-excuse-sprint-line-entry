// A tiny deterministic entry program for a one-line late-excuse contest.
// It takes no input, reads no clock, rolls no dice, and touches no network,
// so every run produces exactly the same bytes in exactly the same place.
// The gate wants UTF-8 text on a single line, between 1 and 160 characters,
// and not made only of whitespace, so the line below is kept short and plain.
// The excuse leans on a familiar morning betrayal: a silent overnight
// software update quietly rearranging the one alarm you trusted.
// Keeping the output folder creation recursive means a fresh sandbox,
// where /output may not exist yet, still gets its entry file written.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late; my phone updated overnight and moved my alarm to a timezone where I'm still early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
