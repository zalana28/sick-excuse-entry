// One Line: The Funniest Excuse for Calling in Sick
// A single original excuse, written to /output/entry.txt for the judge.
//
// Idea: treat the immune system like a workforce that has organised
// itself, so calling in sick becomes a labour dispute. The demands
// list does the work — soup and naps are the sick day, and the final
// demand, no meetings, is the real reason nobody wants to go in.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Keep this to one line and at most 160 characters.
const line =
  "Sorry, I can't come in — my immune system unionized and went on strike; its demands are soup, naps, and absolutely no meetings.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
