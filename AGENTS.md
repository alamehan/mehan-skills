# AGENTS.md — Multi-Agent Entrypoint for `mehan-skills`

> **Applies to:** Antigravity / Gemini, Claude Code, OpenAI Codex, Cursor, Windsurf, and any AI coding agent authoring skills or maintaining **`Mehan Skills Studio`**.

## 1. Read Order

1. **[`README.md`](./README.md)** *(and **[`README.id.md`](./README.id.md)**)* — Skill catalog, global mounting instructions, and repository overview.
2. **[`CLAUDE.md`](./CLAUDE.md)** — `Mehan Skills Studio` (`@astryxdesign/core` + `@mehan/astryx`) build/test commands and zero-drift evolution matrix.
3. **[`skills/`](./skills)** — Self-contained skill directories (`skills/<skill-slug>/SKILL.md`).

---

## 2. Three Binding Authoring Rules

| Rule | Mandatory Standard |
|---|---|
| **1 · Single-File Portability (`1 Skill = 1 SKILL.md`)** | Every skill directory `skills/<skill-slug>/` must contain **exclusively** `SKILL.md` (embedding any required templates, schemas, and verification checklists inline) so it works both via global auto-discovery (`~/.gemini/config/skills`, `~/.claude/skills`, `~/.cursor/skills`) and when attached manually as a single `.md` file in any AI chat without `pnpm install`. |
| **2 · Valid Frontmatter & Clean Public Hygiene** | Start every `SKILL.md` with YAML frontmatter declaring `name` (lowercase hyphenated, matching `<skill-slug>`) and a third-person `description` stating **what** it does and **when** to activate it. Never include local machine paths, private repository names, or realistic provider secret prefixes. |
| **3 · Bilingual Catalog & Studio Parity (`EN` & `ID`)** | Whenever a skill is added, edited, renamed, or retired under [`skills/`](./skills), stage it in Git (`git add`), register/update its complete curated bilingual (`en` & `id`) showcase entry in [`src/data/skillShowcaseMeta.ts`](./src/data/skillShowcaseMeta.ts), keep [`README.md`](./README.md) and [`README.id.md`](./README.id.md) aligned `1:1`, and run **`pnpm verify`** so [`SKILLS.html`](./SKILLS.html), `dist/`, `assets/og-cover.png`, and all bilingual/unit/E2E gates stay `100%` in sync. Respect official `Mehan Design System` primitives in [`src/`](./src) (`src/mehan.css` & `src/MehanProvider.tsx` — zero raw CSS bypass). |
