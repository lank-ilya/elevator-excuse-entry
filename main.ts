// Between floors seven and eight, the lift finally speaks.
import { mkdirSync, writeFileSync } from "node:fs";

const confession = [
  "I stopped between 7 and 8 because the man who mashes 'close door'",
  "like it owes him money finally deserved a room with no buttons left to abuse.",
].join(" ");

if (confession.length > 160) throw new Error("over the 160 cap: " + confession.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n");
console.log(confession);
