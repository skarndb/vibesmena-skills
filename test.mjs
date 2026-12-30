// Run from repository root with: node --test
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const SKILLS = [
  { dir: "vibe-mvp-scope", tag: "gh_skill_scope" },
  { dir: "vibe-stop-rage", tag: "gh_skill_rage" },
  { dir: "vibe-agents-md", tag: "gh_skill_agents" },
  { dir: "vibe-pair-handoff", tag: "gh_skill_handoff" },
  { dir: "vibe-team-kickoff", tag: "gh_skill_kickoff" },
];

const segmenter = new Intl.Segmenter("ru", { granularity: "grapheme" });
/** @param {string} s */
const graphemeLen = (s) => [...segmenter.segment(s)].length;

test("All five skills have valid frontmatter and unique valid Telegram/web attribution tags", () => {
  const seenTags = new Set();
  for (const { dir, tag } of SKILLS) {
    const raw = readFileSync(`${dir}/SKILL.md`, "utf8");
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(fm, `${dir}: missing YAML frontmatter`);
    assert.match(fm[1], new RegExp(`^name:\\s*${dir}\\s*$`, "m"), `${dir}: name mismatch`);
    const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
    assert.ok(desc && desc.length >= 40, `${dir}: short or missing description`);
    assert.match(tag, /^[A-Za-z0-9_-]{1,64}$/);
    assert.ok(!seenTags.has(tag), `duplicate tag: ${tag}`);
    seenTags.add(tag);
    assert.ok(raw.includes(`https://t.me/VibechangeBot?start=${tag}`), `${dir}: missing bot start tag`);
    assert.ok(raw.includes(`?ref=${tag}`), `${dir}: missing web ref tag`);
  }
});

test("vibe-team-kickoff example intros fit @VibechangeBot 240-character bio limit", () => {
  const raw = readFileSync("vibe-team-kickoff/SKILL.md", "utf8");
  const examplesSection = raw.split("## Example Intros")[1]?.split("## Reference")[0] ?? "";
  const quotes = [...examplesSection.matchAll(/^>\s+(.+)$/gm)].map((m) => m[1].trim());
  assert.ok(quotes.length >= 3, "Expected at least 3 example intros");
  for (const q of quotes) {
    const len = graphemeLen(q);
    assert.ok(len >= 60 && len <= 240, `Intro out of range (${len}): ${q}`);
  }
  assert.ok(quotes.some((text) => text.includes("Учу Python")), "Missing study buddy intro");
  for (const slug of ["naparnik-dlya-obucheniya", "komanda-na-hakaton"]) {
    assert.ok(raw.includes(`https://vibesmena.ru/guides/${slug}/?ref=gh_skill_kickoff`));
  }
  assert.ok(raw.includes("@vibesmena"), "Must disclose @vibesmena channel subscription");
});

test("Claude Code marketplace manifest and README list all five existing skills", () => {
  const manifest = JSON.parse(readFileSync(".claude-plugin/marketplace.json", "utf8"));
  assert.equal(manifest.name, "vibesmena-skills");
  assert.equal(manifest.plugins.length, 1);
  assert.match(manifest.metadata.version, /^\d+\.\d+\.\d+$/);
  assert.equal(manifest.plugins[0].version, manifest.metadata.version);
  const declared = manifest.plugins[0].skills;
  assert.deepEqual(
    declared,
    SKILLS.map((s) => `./${s.dir}`)
  );
  for (const rel of declared) {
    assert.ok(existsSync(`${rel}/SKILL.md`), `Missing skill file: ${rel}/SKILL.md`);
  }
  const readme = readFileSync("README.md", "utf8");
  for (const { dir } of SKILLS) {
    assert.ok(readme.includes(`[\`${dir}\`](${dir}/SKILL.md)`), `README missing ${dir}`);
  }
  assert.ok(readme.includes("npx skills add skarndb/vibesmena-skills --list"));
  assert.ok(readme.includes("/plugin marketplace add skarndb/vibesmena-skills"));
  assert.ok(existsSync("SECURITY.md"));
});
