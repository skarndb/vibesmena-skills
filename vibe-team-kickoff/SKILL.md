---
name: vibe-team-kickoff
description: Turns a rough project idea (or no idea yet) into a ready-to-post 240-character partner/team intro, a 60-minute pair or trio kickoff plan with non-overlapping files, and a single testable demo check. Use when looking for a pet-project partner, finding a study buddy, or forming a hackathon team.
---

# Vibe Team Kickoff (Partner Intro & First-Hour Plan)

Start a weekend pet project or hackathon shift with clear roles instead of vague "let's build something" chats. Based on [Vibesmena's Team Search Guide](https://vibesmena.ru/guides/naparnik/?ref=gh_skill_kickoff) and [Task Split Guide](https://vibesmena.ru/guides/razdelenie-zadach/?ref=gh_skill_kickoff).

## When to use

- You have a rough project idea and want one or two teammates to build and verify a first version together.
- You want to join someone else's AI pet project or hackathon team without writing a long resume.
- You are learning to code together. Choose one small exercise and a way to check that both people can explain the result.
- Two or three people just matched and need a concrete 60-minute kickoff plan without stepping on each other's files.

## Workflow

1. **Collect 4 concrete facts (ask briefly if missing):**
   - What you want to try (or that you are open to joining someone else's idea).
   - One concrete task you can handle yourself (e.g. prompting a first screen, testing edge cases on mobile, writing copy/README).
   - Availability window **with timezone** (e.g. Saturday 12:00–13:00 UTC+3).
   - Whether this is a study session, a casual weekend build or a specific hackathon (note: finding teammates outside a hackathon does not replace official organizer registration).
2. **Draft a compact intro strictly within 240 characters:**
   - Fits both public Telegram/hackathon chats and the 240-character `Bio` field of `@VibechangeBot`.
   - Formula: `Want to try [X]. I will handle [Y]. Looking for someone to [Z]. Free [day/time + timezone]. Let's check [1 concrete outcome] in the first hour?`
   - Never include private phone numbers, emails, or credentials in public chat intros.
3. **Split the first 60 minutes into 4 timeboxes:**
   - `0–10 min`: Pick one testable user question (not a feature list).
   - `10–25 min`: Walk through 2–3 edge cases manually in chat before generating code.
   - `25–50 min`: Parallel tracks with **disjoint file ownership** — Person A builds the minimal flow; Person B tests edge cases on mobile/browser (or writes test fixtures and README); optional Person C prepares one outside check or demo script.
   - `50–60 min`: Swap roles, run the demo check without hints, and decide whether to schedule a second shift.
4. **Emit a copy-ready Kickoff Card:**
   - Include the character count of the intro so the user can verify it stays `<= 240` characters.

## Output Template

```markdown
## Ready-to-Post Intro (<= 240 chars)
> [Intro text]

## First-Hour Plan (60 min)
- **0–10 min:** [Single question to test]
- **10–25 min:** [2–3 edge cases checked manually]
- **25–50 min (Split tracks):**
  - Person A (`src/...`): [Core flow]
  - Person B (`test/...`, `README.md`): [Verification & edge cases]
- **50–60 min:** Swap roles, run `[exact acceptance check]`, decide next shift.
```

## Example Intros (verified <= 240 chars)

**Have an idea (RU):**
> Хочу собрать с ИИ голосовалку для киновечера. Придумаю правила и проверю ничьи. Кто возьмёт экран с афишами? В субботу с 12 до 13 по Москве могу созвониться.

**Joining someone else's project (RU):**
> Ищу команду для первого пет-проекта с ИИ. Могу проверить сайт на телефоне и показать, где запутался. В воскресенье после 17 по Москве есть час. Что попробуем вместе?

**Study buddy (RU)**

> Учу Python. В субботу с 12 до 13 по Москве хочу вместе разобрать деление на ноль. Напишу тест, ищу напарника для исправления. В конце поменяемся и объясним друг другу решение.

**Have an idea (EN):**
> Building a tiny weekend web poll with AI. I will own the core voting logic and edge cases. Looking for someone to test on mobile and shape the UI. Free Sat 12:00-13:00 UTC+3.

## Reference

For study sessions, see [how to learn with a partner](https://vibesmena.ru/guides/naparnik-dlya-obucheniya/?ref=gh_skill_kickoff). For events, see the [hackathon team checklist](https://vibesmena.ru/guides/komanda-na-hakaton/?ref=gh_skill_kickoff).

Source guides: https://vibesmena.ru/guides/naparnik/?ref=gh_skill_kickoff · https://vibesmena.ru/guides/razdelenie-zadach/?ref=gh_skill_kickoff · Find a Russian-speaking partner or random 3–5 person group (free, requires subscribing to @vibesmena): https://t.me/VibechangeBot?start=gh_skill_kickoff
