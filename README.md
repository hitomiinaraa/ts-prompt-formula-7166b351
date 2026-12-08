# One-Shot TypeScript Prompt Formula

[![Bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hitomiinaraa/ts-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hitomiinaraa/ts-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

## What it is

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean,
zero-bug TypeScript app in one pass. `main.ts` writes the formula to `/output/entry.txt`.

## The formula

> You are a senior TypeScript engineer on a zero-bug sprint. Build [APP] ([GOAL], [STACK]). Non-negotiable: strict TypeScript, no any, no as-casts, no ts-ignore, no eslint-disable; every error path typed and handled, nothing swallowed; tests for [BEHAVIOURS] including one failure case each. Your job is not done when code exists: run `npm run build`, `npm run lint`, `npm test` and [SMOKE CHECK]; fix every failure in this same pass. Proof of shipped: paste the passing outputs, list every file changed, name the riskiest assumption and the one test you would add next. No proof, no ship.

## Why this shape wins

- **Role first:** a senior engineer on a zero-bug sprint, so the agent writes production code, not a demo.
- **Non-negotiable constraints:** strict typing with every escape hatch named and banned, typed error paths, tests that include failure cases, and a clean build + lint gate.
- **Verification loop with proof:** the agent runs the gates itself, fixes failures in the same pass, and must show passing outputs, changed files, its riskiest assumption, and the next test before it may say "shipped".
- **Reusable anywhere:** five bracketed slots ([APP], [GOAL], [STACK], [BEHAVIOURS], [SMOKE CHECK]) adapt it to any project without touching the rules.
- **Economy:** 587 characters; every line earns its place.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tournament

Ten original candidate formulas (numbered rules, checklist, parameterized template, terse,
verification-heavy, contract, variants, error-first, plan-first, sprint handoff) were
compared head-to-head, both orders, against the judge's criteria. The verification-heavy
candidate won the final over the numbered-rules candidate on a stronger proof requirement
(paste passing outputs, riskiest assumption, next test) and tighter economy. See NOTES.md.
