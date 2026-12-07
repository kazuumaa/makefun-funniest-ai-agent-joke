// One-Liner Open: The Funniest AI Agent Joke
// Writes a single original one-liner about AI agents to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "I asked my AI agent to tell me a joke, and it apologized three times, cited a paper that doesn't exist, then billed me for the confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation: the entry must be one line, 1-199 characters, non-blank.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${joke.length}`);
}
if (/\n|\r/.test(joke) || joke.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
if (joke.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`Wrote ${joke.length} characters to ${join(outDir, "entry.txt")}`);
