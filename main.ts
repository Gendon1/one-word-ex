// One Word From Your Ex — entry driver.
//
// Writes the single word to /output/entry.txt, deterministically:
// the same word on every run, with no input, no network and no
// randomness involved.
import { mkdirSync, writeFileSync } from "node:fs";

// The word my ex would use to describe me. Written byte-exact, with no
// trailing newline, so the entry file holds exactly this one word.
const WORD = "Practice";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
