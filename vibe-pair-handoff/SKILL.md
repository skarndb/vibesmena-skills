---
name: vibe-pair-handoff
description: Produces a compact, verifiable context handoff note when starting a fresh AI chat or transferring a branch to a coding partner. Captures verified decisions, rejected attempts, modified files, test status, and the single next step. Use whenever a chat grows noisy or a pair-coding shift ends.
---

# Pair & Fresh-Chat Context Handoff

Transfer working state without carrying dead-end chat noise or forcing a teammate to guess how to run the branch. Based on [Vibesmena's Fresh-Chat Handoff Guide](https://vibesmena.ru/guides/novyj-chat/?ref=gh_skill_handoff) and [Prototype Handoff Guide](https://vibesmena.ru/guides/peredacha-prototipa/?ref=gh_skill_handoff).

## Workflow

1. **Inspect actual repository state** (`git branch`, `git status --short`, `git diff --stat`, latest test result). Never claim a check passed unless it was actually run.
2. **Strip secrets and noise:** Never paste API keys, `.env` values, or long raw logs.
3. **Generate a strict 6-block handoff note** (max ~25 lines so it fits cleanly at the top of a new chat or PR comment):
   - **Goal & Branch:** Current branch + exact goal in one sentence.
   - **Verified Working:** What is already implemented and confirmed working (with exact command run).
   - **Rejected Attempts:** Approaches already tried that failed (so the next chat or partner does not repeat them).
   - **Touched Files & Boundaries:** Exact files modified + files off-limits.
   - **Single Next Step:** One concrete, testable task to do next.
   - **Rollback Point:** Last known good commit SHA or safe revert command.

## Output Template

```markdown
## Handoff Note
- **Branch / Base commit:** `<branch>` (`<short-sha>`)
- **Goal:** ...
- **Verified working:** ... (checked via `<command>`)
- **Do NOT retry (already failed):**
  - ...
- **Changed files:** `path/a`, `path/b`
- **Single next step:** ...
- **Acceptance check for next step:** ...
```

## Reference
Source guides: https://vibesmena.ru/guides/novyj-chat/?ref=gh_skill_handoff · https://vibesmena.ru/guides/peredacha-prototipa/?ref=gh_skill_handoff · Find a coding partner: https://t.me/VibechangeBot?start=gh_skill_handoff
