// Wi-Fi Password Punchline Sprint
// A make.fun entry: writes the entry line to /output/entry.txt (the gate reads it there).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The password is the punchline: spoken aloud it sounds like a
// refusal, typed in it connects — every guest gets the network and
// the lecture in the same breath.
const LINE = "I set my Wi-Fi password to 'NoInternetToday' — now every guest who asks for it gets the password and a life lesson in one sentence.";

// The gate accepts 1 to 140 characters; fail loudly here rather than
// writing an entry the checker would reject.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1..140 limit`);
}

// Write the single line to the output directory, and report its
// character count so a human running the program sees it is in bounds.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write('wrote entry.txt (' + [...LINE].length + ' chars)\n');
