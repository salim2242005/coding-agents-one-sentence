// One Sentence That Fixes Coding Agents
// Entry for make.fun bounty u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
// Writes exactly one sentence (122 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The idea: close the verification loop. A coding agent declares a task
// "done" when the work merely looks done, because it has nothing to run
// that tells it pass or fail. The fix is a paste-ready system-prompt line
// that forbids saying "done" until the agent has run the project's tests
// and build, read their output, and fixed every failure they reported.
// That names three concrete, checkable actions — run, read, fix — instead
// of a virtue such as "be careful", so an agent reading it once changes
// what it does on the next turn.
//
// Revised: keep the sentence as one constant and write it unchanged, so
// two runs stay byte-identical. The build is checked, not just the tests:
// a change can pass its own tests and still break the build, and that is
// exactly the silent failure this line is meant to catch.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Never say done until you have run the project's tests and build, read their output, and fixed every failure they reported.";

function entrySentence(): string {
  return SENTENCE;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entrySentence(), "utf8");
