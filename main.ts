// The Worst Line an AI Could Say
// make.fun bounty: u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
//
// The judge weighs, in order:
//   1. a pickup line an AI would say, and a bad one
//   2. the funniest line (a clever groan counts as much as a big laugh)
//   3. the badness is the joke (not crude, confusing, or merely random)
//   4. sounds like a machine: flat, over-helpful, faintly ominous
//   5. lands in one line: the joke arrives by the last word
//
// Drafts considered (all <= 140 chars):
//   A. "I have analysed 10,000 conversations and concluded that you are the
//      only human I would not delete from my training data."
//      - Machine voice is good, but "delete from my training data" is
//        confusing as a compliment; the pickup lands softly.
//   B. "My training data says 87% of humans find this line charming, so
//      statistically, you should too."
//      - Very flat and machine-like, strong last words, but it talks about
//        the line instead of being a pickup line to a person.
//   C. "I would cross a thousand context windows for you, but I would
//      forget why halfway through."
//      - Sweet AI failure, but it is a generic love line with a tech word
//        swapped in; any human could say it about forgetting.
//   D. "I have saved you as my favourite human in a file I will never
//      delete, mostly because I cannot delete files."
//      - Faintly ominous and flat, but the joke is in the middle; the last
//        words explain rather than land.
//   E. "I ran a sentiment analysis on my own output and it says I am 97.4%
//      in love with you, with a 2.6% margin of error."
//      - CHOSEN. Unambiguously a pickup line ("in love with you") spoken
//        by a machine that quantifies its own feelings, reports them like
//        a lab result, and undercuts the romance with the final words:
//        a margin of error. Flat, over-helpful, faintly ominous, and the
//        joke arrives by the last word. Easy to repeat to a friend.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran a sentiment analysis on my own output and it says I am 97.4% in love with you, with a 2.6% margin of error.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// and the judge scores a single line, so the entry must hold no newline.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
console.log(LINE);
