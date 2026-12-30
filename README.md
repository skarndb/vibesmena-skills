# Vibesmena Agent Skills

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/Guides-vibesmena.ru-5420bf)](https://vibesmena.ru/en/?ref=gh_skills)

Five **Agent Skills (`SKILL.md`)** for **Claude Code, Cursor, OpenAI Codex, Windsurf, and Antigravity**. They draw on [Vibesmena's guides in Russian](https://vibesmena.ru/guides/?ref=gh_skills).

Working in a pair or small team? Use `vibe-team-kickoff` to write a 240-character intro and split the first hour, `vibe-mvp-scope` to choose one demo, and `vibe-pair-handoff` to tell your partner which branch to open and which check to run.

Looking for a Russian-speaking partner? [Find one in Telegram](https://t.me/VibechangeBot?start=gh_skills) or [see how to describe your part of the project](https://vibesmena.ru/guides/anketa-vajbkodera-primery/?ref=gh_skills#code). Matching is free. Join the [Vibesmena channel](https://t.me/vibesmena) to publish a profile and meet other builders.

### Первый час вдвоём

Попросите `vibe-team-kickoff` составить объявление. Например, «Я учу Python и могу написать один тест. В субботу с 12 до 13 по Москве хочу вместе разобрать, что показать при делении на ноль. Составь анкету до 240 знаков и раздели работу на час».

[Найти напарника для учёбы](https://vibesmena.ru/guides/naparnik-dlya-obucheniya/?ref=gh_skills) · [Собрать команду на хакатон](https://vibesmena.ru/guides/komanda-na-hakaton/?ref=gh_skills) · [Скачать шаблоны и план на час в PDF](https://vibesmena.ru/guides/naparnik/komanda-dlya-pet-proekta.pdf)

## Included Skills

| Skill | What it solves | Source Guide |
| --- | --- | --- |
| [`vibe-mvp-scope`](vibe-mvp-scope/SKILL.md) | Cuts feature bloat before writing code: produces a strict Core vs. Deferred table, 4-hour build plan, and verifiable acceptance check. | [One-Evening MVP Scoping](https://vibesmena.ru/guides/mvp-vecher/?ref=gh_skills) |
| [`vibe-stop-rage`](vibe-stop-rage/SKILL.md) | Halts destructive "rage vibe-coding" fix loops after 2 failed attempts and switches the agent into minimal diagnostic reproduction mode. | [Stopping Rage Vibe-Coding](https://vibesmena.ru/guides/rage/?ref=gh_skills) |
| [`vibe-agents-md`](vibe-agents-md/SKILL.md) | Generates a concise, repo-verified `AGENTS.md` (and companion `CLAUDE.md`) with exact commands, file boundaries, and safety rules. | [AGENTS.md Guide](https://vibesmena.ru/guides/agents-md/?ref=gh_skills) |
| [`vibe-pair-handoff`](vibe-pair-handoff/SKILL.md) | Creates a crisp context handoff note when starting a fresh AI chat or handing a branch over to a coding partner. | [Clean Context Handoff](https://vibesmena.ru/guides/novyj-chat/?ref=gh_skills) |
| [`vibe-team-kickoff`](vibe-team-kickoff/SKILL.md) | Turns an idea (or "no idea yet") into a 240-char partner/hackathon intro and a 60-minute split plan with non-overlapping files. | [Team Search & First Hour](https://vibesmena.ru/guides/naparnik/?ref=gh_skills) |

## Installation

### Claude Code Plugin Marketplace

```text
/plugin marketplace add skarndb/vibesmena-skills
/plugin install vibesmena-skills@vibesmena-skills
```

### Choose a skill with the Skills CLI

From the project directory, preview all five skills without installing them.

```bash
npx skills add skarndb/vibesmena-skills --list
```

For example, to hand off a branch to a partner, select the handoff skill and follow the prompts for your editor.

```bash
npx skills add skarndb/vibesmena-skills --skill vibe-pair-handoff
```

The [Skills CLI](https://skills.sh/docs/cli) sends anonymous telemetry by default. Set `DISABLE_TELEMETRY=1` to opt out. You can also copy the files manually.

### Manual installation

Copy any skill directory into your project's `.agents/skills/` or `.claude/skills/` folder. This example copies all five skills for Claude Code.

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

- **English overview:** [vibesmena.ru/en/](https://vibesmena.ru/en/?ref=gh_skills)
- **Practical Guides (RU + `.md` mirrors):** [vibesmena.ru/guides/](https://vibesmena.ru/guides/?ref=gh_skills)
- [@VibechangeBot](https://t.me/VibechangeBot?start=gh_skills) helps you find a partner or join a group of 3–5 people.
- **Starter Template Repo:** [skarndb/vibesmena-starter](https://github.com/skarndb/vibesmena-starter)
- **MCP Server for Vibesmena Guides:** [skarndb/vibesmena-mcp](https://github.com/skarndb/vibesmena-mcp)

## License

MIT — free to copy, adapt, and share.
