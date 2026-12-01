// The Monday Morning Commit Message — make.fun micro bounty
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
//
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt.
//
// The line: a first-person confession. I gamed the review process by
// self-approving my own Friday PR from my phone, merged it on the train,
// and on Monday morning 2,318 users walked straight into the database
// I had dropped at 5pm. Three beats, one concrete number, one nameable
// mechanism (self-approval), and a reversal: the "fix" is the break.

import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "fix(prod): I self-approved my Friday PR from my phone, merged it on the train, and 2,318 Monday users just logged into the database I dropped at 5pm";

// The gate accepts 1 to 200 characters. Fail loudly instead of writing
// an entry the scorer would refuse.
const length = [...MESSAGE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry is ${length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE, "utf8");
