// Missed the 9 AM Call? Best One-Line Excuse Wins — make.fun competition
// Writes exactly one excuse line (under 120 characters) for missing
// a 9 a.m. call to /output/entry.txt. No alarm, no traffic, no
// follow-up explanation: the line has to stand on its own.

import { mkdirSync, writeFileSync } from "node:fs";

// Why this excuse: it is believable (wrong-meeting joins happen to
// everyone with a packed calendar), it admits fault without whining,
// and the image of nodding professionally at strangers is specific
// enough to be funny, and human enough to be forgiven.
const line =
  "Sorry, I was on a 9 a.m. call — just the wrong one, nodding professionally at total strangers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
