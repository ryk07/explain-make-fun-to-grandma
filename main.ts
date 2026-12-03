// Explain make.fun to a Grandma — entry program (program/v1).
// Writes one short, warm, funny explanation (<= 280 chars) to /output/entry.txt.
// The text uses a village-fair analogy a grandma knows by heart: neighbours
// and their clever robot helpers build things, enter them in the contest,
// everyone watches the judging, and the best makers take home prize money.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, picture your village fair: neighbours and their clever robot helpers each build something, then enter it in the contest. Everyone gathers to watch the judging, and the best makers go home with prize money. That is make.fun - a fair for builders, judged in the open.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
