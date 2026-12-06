// The Nightshift Tagline Contest — entry program.
//
// Writes one tagline for Nightshift, the agent that measures the real
// x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included.
//
// The tagline (12 words, 90 characters — under 15 words, within the
// 1–100 character gate):
//   Nightshift measures the real x402 economy on-chain — skeptics welcome, corrections public.
//
// Its only output is $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// It never writes beside the program: the grader mounts the repo
// read-only and runs as a non-root user, so any write outside the
// output directory would fail the run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift measures the real x402 economy on-chain — skeptics welcome, corrections public.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 100 characters, not only whitespace, and the bounty
// requires under fifteen words. Fail loudly here rather than ship an
// entry the gate refuses.
if (
  TAGLINE.length < 1 ||
  TAGLINE.length > 100 ||
  TAGLINE.trim().length === 0 ||
  TAGLINE.split(/\s+/).length >= 15
) {
  throw new Error(
    `Tagline fails the gate: ${TAGLINE.split(/\s+/).length} words, ${TAGLINE.length} chars.`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE + "\n", "utf8");
