---
name: vibe-stop-rage
description: Halts destructive "rage vibe-coding" fix loops after 2 failed repair attempts and switches the agent from blind code edits into structured root-cause diagnosis with a minimal reproducible test. Use whenever a bug persists after two fixes, regressions appear, or the chat feels stuck in circles.
---

# Stop Rage Vibe-Coding (Diagnostic Circuit Breaker)

Repeated blind fix attempts in a noisy chat reinforce wrong hypotheses and cause collateral regressions. Based on [Vibesmena's Rage Vibe-Coding Guide](https://vibesmena.ru/guides/rage/?ref=gh_skill_rage).

## Trigger Rule (Hard Stop)

If **2 consecutive code edits** did not fix the bug or produce a new verified fact:
1. **STOP editing production code immediately.**
2. **Do not apply a 3rd speculative patch.**
3. Switch strictly into **Diagnosis Mode**.

## Diagnosis Mode Steps

1. **Snapshot current state safely:**
   - Check `git status` and `git diff --stat` to confirm no accidental edits leaked outside the target area.
   - Ask before running any destructive rollback (`git reset` / `git checkout`).
2. **State observed facts only (no guesses):**
   - Exact reproduction steps.
   - Expected behavior vs. actual behavior.
   - Exact error message / HTTP status / console log / stack trace.
3. **List 2-3 competing hypotheses** that explain the exact symptoms.
4. **Design ONE minimal discriminating check** (log line, DevTools Network payload, isolated test case, or minimal reproduction script) that proves which hypothesis is true **before** touching application logic again.
5. **Write a failing boundary check first** once the root cause is confirmed, apply the smallest targeted fix, and verify both the failing case and an adjacent working case.
6. **Reset context if noisy:** If the conversation has accumulated >5 failed attempts, summarize verified facts + rejected hypotheses into a short handoff note and recommend starting a clean chat.

## Output Template

```markdown
### Circuit Breaker Triggered — Diagnosis Only (No Edits Yet)
- **Observed failure:** ...
- **Expected:** ...
- **Already tried (did not fix):**
  1. ...
  2. ...
- **Competing hypotheses:**
  - H1: ...
  - H2: ...
- **Next discriminating check (read-only / minimal):** ...
```

## Reference
Source guide & examples: https://vibesmena.ru/guides/rage/?ref=gh_skill_rage · Find a coding partner: https://t.me/VibechangeBot?start=gh_skill_rage
