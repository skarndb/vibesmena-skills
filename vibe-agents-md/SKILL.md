---
name: vibe-agents-md
description: Inspects a repository and generates a concise, verified AGENTS.md (and optional companion CLAUDE.md) containing real build/test commands, directory ownership, forbidden changes, and verification steps. Use when onboarding an AI coding agent or starting pair/team work in a shared repo.
---

# Generate Verified AGENTS.md

A short, factual `AGENTS.md` (under 100 lines) keeps Cursor, Claude Code, Codex, and Windsurf aligned without burning context tokens. Based on [Vibesmena's AGENTS.md Guide](https://vibesmena.ru/guides/agents-md/?ref=gh_skill_agents).

## Workflow

1. **Inspect the real repository first** (never invent commands):
   - Read `package.json`, `pyproject.toml`, `Makefile`, `README.md`, and top-level directory layout.
   - Verify exact install, dev, lint, build, and test commands from actual config files.
2. **Draft 4 mandatory sections** (keep total length concise, ~40-90 lines):
   - **Project & Stack:** 2-3 lines explaining what the repo does, runtime versions, and main folders.
   - **Exact Commands:** Copy-pasteable commands for install, run, test, and build.
   - **Boundaries & Do-Not-Touch Rules:** Files/directories the agent must never edit without explicit approval (secrets, migrations, production configs, lockfiles, unrelated modules).
   - **Definition of Done (Verification):** Exact checks that must pass after every edit (tests, lint, diff inspection, mobile/responsive check if UI).
3. **Avoid anti-patterns:**
   - No generic essays ("write clean code", "follow best practices").
   - No real secrets, tokens, or personal credentials.
   - Never contradict existing configs; point to one source of truth.
4. **Confirm before overwriting** if an `AGENTS.md` already exists—show a clean diff or merge carefully.

## Template

```markdown
# AGENTS.md

## Project
- Purpose: ...
- Stack: ...
- Key paths: `src/` (app), `tests/` (tests)

## Commands
- Install: `...`
- Dev: `...`
- Test: `...`
- Build: `...`

## Boundaries (Do Not Touch Without Asking)
- Never edit `.env`, production databases, or unrelated modules.
- Do not add new dependencies unless explicitly requested.
- Report incidental issues in a separate list instead of refactoring silently.

## Verification Before Finishing
1. Run `<test command>` and confirm 0 failures.
2. Inspect `git diff --stat` to verify only target files changed.
3. Verify at least one edge case (empty input / error state).
```

## Reference
Source guide & comparison (`AGENTS.md` vs `CLAUDE.md` vs `.cursorrules`): https://vibesmena.ru/guides/agents-md/?ref=gh_skill_agents · Community: https://t.me/VibechangeBot?start=gh_skill_agents
