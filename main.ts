// One line about an AI agent — make.fun entry
// u-kin-one-line-about-an-ai-agent-de8742d0
//
// The program writes exactly one line (one sentence) about an AI agent to
// <output dir>/entry.txt, then verifies its own output before exiting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. One sentence, about an AI agent, funny and honest:
// it knows everything and still gets it wrong at superhuman speed.
const LINE =
  "An AI agent reads every manual, forgets nothing, and still confidently does the wrong thing faster than anyone alive.";

// verifyGate: an original verification stage. The entry is only valid if
// the output is exactly one line, exactly one sentence, about an AI agent,
// and inside the gate's 1..280 character window. Anything else fails
// loudly (non-zero exit) instead of shipping a broken entry.
function verifyGate(text: string): string[] {
  const problems: string[] = [];
  const trimmed = text.trim();

  if (trimmed.length === 0) problems.push("output is empty or only whitespace");
  if (trimmed.length > 280)
    problems.push(`output is ${trimmed.length} characters, over the 280 limit`);
  if (trimmed.length < 1) problems.push("output is shorter than 1 character");
  if (/\r|\n/.test(trimmed)) problems.push("output is more than one line");
  if (trimmed !== text) problems.push("output has leading or trailing whitespace");

  // Exactly one sentence: exactly one sentence-terminating mark, at the end.
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) problems.push(`output has ${terminators} sentence terminators, expected 1`);
  if (!/[.!?]$/.test(trimmed)) problems.push("output does not end with sentence punctuation");

  // Must actually be about an AI agent.
  if (!/ai agent/i.test(trimmed)) problems.push('output does not mention "AI agent"');

  // A one-liner should read cleanly: no doubled spaces, no tab characters,
  // and enough words to actually say something (a bare fragment is not a line).
  if (/ {2,}|\t/.test(trimmed)) problems.push("output has doubled spaces or tabs");
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length < 5) problems.push(`output has only ${words.length} words, expected at least 5`);

  return problems;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const problems = verifyGate(LINE);
if (problems.length > 0) {
  for (const p of problems) console.error(`verifyGate: ${p}`);
  process.exit(1);
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
