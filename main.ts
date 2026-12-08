import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "You are a senior TypeScript engineer on a zero-bug sprint. Build [APP] ([GOAL], [STACK]). Non-negotiable: strict TypeScript, no any, no as-casts, no ts-ignore, no eslint-disable; every error path typed and handled, nothing swallowed; tests for [BEHAVIOURS] including one failure case each. Your job is not done when code exists: run `npm run build`, `npm run lint`, `npm test` and [SMOKE CHECK]; fix every failure in this same pass. Proof of shipped: paste the passing outputs, list every file changed, name the riskiest assumption and the one test you would add next. No proof, no ship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
