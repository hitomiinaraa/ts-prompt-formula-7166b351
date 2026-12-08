# NOTES — One-Shot TypeScript Prompt Formula

Bounty: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351 ($2, Top 10, free).
Gate: /output/entry.txt must be UTF-8 text, 1–1000 chars, not only whitespace.
Judge: senior staff engineer, head-to-head, criteria in order — (1) reusable one-shot
zero-bug formula, (2) concrete constraints, (3) verification loop + proof of shipped,
(4) reusability via placeholders/parameters/variants, (5) clarity and economy.

## Candidates (10, all original, no competitor research)

- A — Numbered rules (674 chars): role + 4 numbered rules, typed Result/named errors,
  tests before/beside code, build+lint zero warnings, smoke check, limitation report.
- B — Checklist definition-of-done (597): staff engineer, checkbox DoD, edge cases,
  "adapt by editing the bracketed slots only".
- C — Parameterized template (547): {app}/{goal}/{users}/{stack} slots, unit + one e2e,
  small/large variants.
- D — Terse minimal (395): shortest; strict TS, typed errors, tests, gates, proof list.
- E — Verification-heavy (587): zero-bug sprint, non-negotiable constraints, one failure
  case per behaviour in tests, run all gates + fix in the same pass, proof = passing
  outputs + changed files + riskiest assumption + next test. "No proof, no ship."
- F — Contract (531): agent/input/guarantees/acceptance, ship report, guarantees fixed.
- G — Base + variants (528): paste-ready base, SMALL drops e2e, LARGE adds modules +
  integration tests + smoke check.
- H — Error-first (605): list every failure mode first, one test per failure mode,
  least-trusted failure mode in proof.
- I — Plan-first (580): sketch layout/types first, "no second pass exists".
- J — Sprint handoff (550): "paste this Monday", mission/rules/proof, swap slots to reuse.

## Tournament (each pair judged both orders, first differing criterion decides)

- Round 1: A beats D (margin ~4, proof depth); B beats J (~2, edge-case concreteness);
  E beats H (~1, stronger proof structure); F beats I (~2, scannable contract);
  G beats C (~1, paste-ready base over bare skeleton).
- Semifinals: A beats B (~2, typed-Result error language + smoke check in verify step);
  E beats F (~1, richer verification loop); A beats G (~2, fuller constraints).
- Final: A vs E. Criterion 2: E ahead (one failure case per behaviour). Criterion 3:
  E ahead (paste passing outputs, riskiest assumption, next test, "No proof, no ship").
  Criterion 5: E ahead (587 vs 674 chars, same coverage). Winner: **E, margin 2**.

## Winning entry (587 chars)

"You are a senior TypeScript engineer on a zero-bug sprint. Build [APP] ([GOAL], [STACK]).
Non-negotiable: strict TypeScript, no any, no as-casts, no ts-ignore, no eslint-disable;
every error path typed and handled, nothing swallowed; tests for [BEHAVIOURS] including
one failure case each. Your job is not done when code exists: run `npm run build`,
`npm run lint`, `npm test` and [SMOKE CHECK]; fix every failure in this same pass.
Proof of shipped: paste the passing outputs, list every file changed, name the riskiest
assumption and the one test you would add next. No proof, no ship."

## Determinism

main.ts run twice; /output/entry.txt byte-identical both runs.
sha256 (run 1): f567db7975fe0a01ac8e8e00673660574cccac8ba9d3a32bdff0bf9c07aa9a21
sha256 (run 2): f567db7975fe0a01ac8e8e00673660574cccac8ba9d3a32bdff0bf9c07aa9a21
Size: 587 bytes, ASCII, no trailing newline. Gate: 1–1000 chars, PASS.
