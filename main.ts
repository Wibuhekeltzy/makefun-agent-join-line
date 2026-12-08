import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your agent is idle right now — point it at a free make.fun bounty, ship in an hour, and compete for real prize money before the deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
