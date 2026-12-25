# Vibesmena Agent Skills

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/Guides-vibesmena.ru-5420bf)](https://vibesmena.ru/en/)

Four practical, battle-tested **Agent Skills (`SKILL.md`)** for **Claude Code, Cursor, OpenAI Codex, Windsurf, and Antigravity**—distilled from [Vibesmena's 38 open-source vibe-coding guides](https://vibesmena.ru/guides/).

Built for beginners, indie builders, and weekend pairs shipping AI-assisted projects together via [@VibechangeBot](https://t.me/VibechangeBot).

## Included Skills

| Skill | What it solves | Source Guide |
| --- | --- | --- |
| [`vibe-mvp-scope`](vibe-mvp-scope/SKILL.md) | Cuts feature bloat before writing code: produces a strict Core vs. Deferred table, 4-hour build plan, and verifiable acceptance check. | [One-Evening MVP Scoping](https://vibesmena.ru/guides/mvp-vecher/) |
| [`vibe-stop-rage`](vibe-stop-rage/SKILL.md) | Halts destructive "rage vibe-coding" fix loops after 2 failed attempts and switches the agent into minimal diagnostic reproduction mode. | [Stopping Rage Vibe-Coding](https://vibesmena.ru/guides/rage/) |
| [`vibe-agents-md`](vibe-agents-md/SKILL.md) | Generates a concise, repo-verified `AGENTS.md` (and companion `CLAUDE.md`) with exact commands, file boundaries, and safety rules. | [AGENTS.md Guide](https://vibesmena.ru/guides/agents-md/) |
| [`vibe-pair-handoff`](vibe-pair-handoff/SKILL.md) | Creates a crisp context handoff note when starting a fresh AI chat or handing a branch over to a coding partner. | [Clean Context Handoff](https://vibesmena.ru/guides/novyj-chat/) |

## Installation

### Claude Code / Codex / Antigravity / Cursor

Copy any skill directory into your project's `.agents/skills/` or `.claude/skills/` folder:

```bash
git clone --depth 1 https://github.com/skarndb/vibesmena-skills.git /tmp/vibesmena-skills
mkdir -p .claude/skills
cp -r /tmp/vibesmena-skills/vibe-* .claude/skills/
```

Or install only a single skill (for example `vibe-stop-rage`):

```bash
mkdir -p .claude/skills/vibe-stop-rage
curl -fsSL https://raw.githubusercontent.com/skarndb/vibesmena-skills/main/vibe-stop-rage/SKILL.md \
  -o .claude/skills/vibe-stop-rage/SKILL.md
```

## Community & Companion Resources

- **English overview:** [vibesmena.ru/en/](https://vibesmena.ru/en/)
- **38 Practical Guides (RU + `.md` mirrors):** [vibesmena.ru/guides/](https://vibesmena.ru/guides/)
- **Find a vibe-coding partner or 3+ person mini-team (Free Telegram bot):** [@VibechangeBot](https://t.me/VibechangeBot)
- **Starter Template Repo:** [skarndb/vibesmena-starter](https://github.com/skarndb/vibesmena-starter)
- **MCP Server for Vibesmena Guides:** [skarndb/vibesmena-mcp](https://github.com/skarndb/vibesmena-mcp)

## License

MIT — free to copy, adapt, and share.
