// Entry: Funniest "I'm Not a Robot" Proof Wins
// Human proof through a small, repeated failure.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const habit = "I reheated the same coffee three times,";
const failure = "forgot it every time,";
const ending = "then drank it cold like it owed me money.";
const entry = [habit, failure, ending].join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${entry.split(" ").length} words)`);
