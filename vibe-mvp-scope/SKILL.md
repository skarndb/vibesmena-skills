---
name: vibe-mvp-scope
description: Cuts scope before writing code so a solo builder or pair can ship a working v1 in one evening (3-5 hours). Produces a Core vs. Deferred table, single main user flow, technical risk check, and explicit stop criteria. Use before starting any new pet project, prototype, or hackathon build.
---

# Vibe MVP Scope (One-Evening Scoping Protocol)

Prevent scope creep before the first line of code is generated. Based on [Vibesmena's MVP Scoping Guide](https://vibesmena.ru/guides/mvp-vecher/?ref=gh_skill_scope).

## When to use

- The user has an idea for a web app, Telegram bot, mini-game, or utility and wants to ship a working link in 1 evening or weekend.
- An existing feature prompt tries to combine authentication, payments, admin dashboards, and core value in a single pass.

## Workflow

1. **Extract the single core flow (1 sentence):**
   - Ask or identify: *"What is the ONE action a user completes in 60 seconds that proves the idea works?"*
2. **Build the Core vs. Deferred table:**
   - **Must-Have (Core v1):** Only screens, storage, and logic required for that single flow plus basic error/empty states.
   - **Explicitly Deferred (v2+):** Auth/accounts (unless core), settings panels, dark mode, animations, analytics dashboards, multi-language support, refactoring.
3. **Identify the #1 technical risk first:**
   - Put the hardest integration (external API, database persistence, deployment path) in **Step 1**, before UI polish.
4. **Produce a 4-hour build plan (4 checkpoints):**
   - Hour 1: Minimal runnable skeleton + #1 risk verified.
   - Hour 2: Core user flow end-to-end with test data.
   - Hour 3: Edge cases (empty state, invalid input, double-submit, mobile 320-390px check).
   - Hour 4: Deploy to a live URL + short 5-section README.
5. **Confirm before editing code:**
   - Wait for the user to approve the Core vs. Deferred table before scaffolding files.

## Output Template

```markdown
## Core Flow (60-second demo)
...

## Scope Cut: Core v1 vs. Deferred v2
| Area | Core v1 (ship tonight) | Deferred v2 (do not build yet) |
| --- | --- | --- |
| ... | ... | ... |

## #1 Technical Risk (verify first)
...

## 4-Step Execution Plan
1. ... (Verification: ...)
2. ... (Verification: ...)
3. ... (Verification: ...)
4. ... (Verification: ...)
```

## Reference
Source guide & examples: https://vibesmena.ru/guides/mvp-vecher/?ref=gh_skill_scope · Find a coding partner: https://t.me/VibechangeBot?start=gh_skill_scope
