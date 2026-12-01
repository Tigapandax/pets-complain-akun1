// Pets Complain: One Line, One Laugh — one-liner entry for make.fun
// Writes the pet's complaint to /output/entry.txt for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised into the cat's own voice: a particular grievance (sunbeam +
// laptop as heated bed) with the rent punchline landing at the end.
const line =
  "Move. You're in my sunbeam, typing on my heated bed, and calling it 'work' like you pay the rent here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
