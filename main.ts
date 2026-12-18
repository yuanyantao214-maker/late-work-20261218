// One Line: The Funniest Excuse for Being Late to Work.
// Entry program: writes the excuse to entry.txt in the output
// directory and prints it, after checking it fits the brief
// (a single line, at most 160 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_NAME = "entry.txt";

// The excuse, assembled from its two beats so each half can be
// read on its own: the alarm clock reversing roles, and the
// morning leaving without its owner.
const SETUP = "My alarm clock hit snooze on me,";
const PUNCHLINE =
  "so I woke up as the backup plan for a morning that had already left without me.";

function buildExcuse(): string {
  return `${SETUP} ${PUNCHLINE}`;
}

function normaliseSpaces(text: string): string {
  return text.split(/\s+/).filter(Boolean).join(" ");
}

function checkExcuse(line: string): string {
  const cleaned = normaliseSpaces(line);
  if (!cleaned) throw new Error("no excuse was offered");
  if (cleaned.includes("\n")) throw new Error("one line only");
  if (cleaned.length > MAX_CHARS) {
    throw new Error(`excuse is ${cleaned.length} chars, limit ${MAX_CHARS}`);
  }
  if (!cleaned.endsWith(".")) throw new Error("excuse must end a sentence");
  return cleaned;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  return dir;
}

function saveExcuse(line: string): string {
  const path = join(outputDir(), OUTPUT_NAME);
  writeFileSync(path, line + "\n", "utf8");
  return path;
}

function wordCount(line: string): number {
  return normaliseSpaces(line).split(" ").length;
}

const excuse = checkExcuse(buildExcuse());
if (wordCount(excuse) < 8) throw new Error("excuse too thin to land");
saveExcuse(excuse);
console.log(excuse);
console.log(`(${excuse.length} characters, ${wordCount(excuse)} words)`);
