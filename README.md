<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme-header-light.svg" />
    <img alt="Mehan Skills — @alamehan 2.5D kinetic banner" src="./assets/readme-header-light.svg" width="100%" />
  </picture>

  <p>
    <strong>English</strong> · <a href="./README.id.md">Bahasa Indonesia →</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="https://alamehan.github.io/mehan-skills/"><strong>✨ Open Live Studio</strong></a> ·
    <a href="./SKILLS.html">Offline SKILLS.html</a> ·
    <a href="./skills">Browse Skills</a> ·
    <a href="https://alamehan.github.io">Portfolio</a> ·
    <a href="./LICENSE">MIT License</a>
  </p>
</div>

> ⚡ Single-file playbooks that guide AI agents to challenge ideas, ship clean craft, untangle repos & distill clear product stories and docs — crafted by @alamehan
>
> `ai-agents` `agent-skills` `prompt-engineering` `claude-code` `cursor` `antigravity` `developer-tools` `software-quality`

---

## Why Mehan Skills Exists

Every time you start a new project or open a fresh AI chat session, repeating the same standards — how an idea should be challenged without bias, how interfaces and code should follow your official design system end to end, how a messy repository should be untangled safely, or how product stories and documentation should speak clearly to both everyday readers and engineers — takes time and easily drifts when those instructions only live inside old conversations.

**Mehan Skills** turns repeatable Product Design and Product Engineering workflows by **[M. Raihan Rafiiful Allaam (@alamehan)](https://alamehan.github.io)** into **self-contained, single-file playbooks**, accompanied by an interactive **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)** (also available 100% offline as **[SKILLS.html](./SKILLS.html)**) built atop **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)**.

---

## Try It Right Now

| What you want to do | Where to go |
|---|---|
| **Explore every skill, compare Before vs. After responses & copy 1-click setup prompts** | Visit **[alamehan.github.io/mehan-skills](https://alamehan.github.io/mehan-skills/)** |
| **Open the full interactive Studio offline without internet** | Download and double-click **[SKILLS.html](./SKILLS.html)** |
| **Read or attach any standalone single-file playbook directly in AI chats** | Browse the **[skills folder](./skills)** |
| **Explore the sibling UI & color system powering this Studio** | Visit **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)** ([GitHub](https://github.com/alamehan/mehan-design-system)) · **[Portfolio](https://alamehan.github.io)** |

---

## Highlights

- **One Portable File Per Skill:** Every playbook lives completely inside a single Markdown file with all rules, visual templates, and quality checks included — zero installation or external dependencies required to use the skills.
- **Interactive Multi-Skill Studio (Web & Offline):** Browse every skill in English or Indonesian, switch between crisp Light and Dark modes, inspect section outlines, and test real Before vs. After scenarios with a clean presentation stage.
- **End-to-End Product & Engineering Rigor:** Guides AI assistants to challenge ideas honestly, separate real user value from feature bloat, build through official design-system pipelines, trace root-cause bugs, and verify releases with fresh eyes.
- **Safe Repo Tidying, 20-Second Product Stories & Welcoming Docs:** Untangles messy project folders without breaking builds or tests, distills complex specs into calm 20-second split-contrast product stories, and crafts warm bilingual project front doors with authentic designer typography.

---

## For Developers & Technical Details

<details>
<summary><strong>🛠️ Quick Setup — Global Auto-Discovery &amp; Direct File Use</strong></summary>

### Option 1 · Automatic Global Discovery (Antigravity, Claude Code, Cursor)
Copy the 1-click AI setup prompt from **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/#setup)**, or clone this repository once and link `./skills` to your AI assistant's global skills folder (`~/.gemini/config/skills` for Antigravity, `~/.claude/skills` for Claude Code, or `~/.cursor/skills` for Cursor):

```powershell
# Windows PowerShell (no Administrator rights needed)
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — or swap path to ~/.claude/skills / ~/.cursor/skills
New-Item -ItemType Directory -Force -Path "$HOME\.gemini\config" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.gemini\config\skills" -Target "$PWD\skills"
```

```bash
# macOS / Linux
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — or swap path to ~/.claude/skills / ~/.cursor/skills
mkdir -p "$HOME/.gemini/config"
ln -sfn "$PWD/skills" "$HOME/.gemini/config/skills"
```

### Option 2 · Direct Attachment (Claude Web, ChatGPT, Cursor, Codex)
Attach any single `SKILL.md` file from [`skills/`](./skills) (or copy it in 1 click from [Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)) alongside your target repository.

</details>

<details>
<summary><strong>🏗️ Skill Catalog, Studio Architecture &amp; Repository Map</strong></summary>

```mermaid
flowchart LR
  skills["skills/*/SKILL.md<br/>Pure Single-File Vault"] --> global["~/.gemini/config/skills<br/>(Global Auto-Discovery)"]
  skills --> loader["vite-skills-plugin.ts<br/>(virtual:mehan-skills)"]
  ds["@astryxdesign/core + @mehan/astryx<br/>(Mehan Design System)"] --> studio["src/<br/>Mehan Skills Studio"]
  loader --> studio
  studio --> web["dist/<br/>GitHub Pages"]
  studio --> single["SKILLS.html<br/>100% Offline Single-File"]
```

| Path | Role |
|---|---|
| [`skills/alamehan-playbook/SKILL.md`](./skills/alamehan-playbook/SKILL.md) | Universal 8-law, 12+0 workflow engineering, UX, canonical-path, visual/responsive, synthesis, evergreen, `git diff` doc-sync, and `0%`-memory release sign-off suite (`playbook`). |
| [`skills/alamehan-repo-tidy/SKILL.md`](./skills/alamehan-repo-tidy/SKILL.md) | Non-destructive repository untangling, symmetric folder grouping, blast-radius reference tracing, and build/test parity verification. |
| [`skills/alamehan-readme/SKILL.md`](./skills/alamehan-readme/SKILL.md) | Adaptive `Porcelain SaaS` 2.5D kinetic `@alamehan` SVG templates (with embedded designer fonts), GitHub About hook, and progressive `EN`/`ID` README rules. |
| [`skills/alamehan-explainer/SKILL.md`](./skills/alamehan-explainer/SKILL.md) | Universal 20-second bilingual Product Story, verbatim `## Original Itch` archival, & static split-contrast schematic standard (`hierarchy`, `pipeline`, `hub`) with `ST0–ST6` brevity and evergreen gates. |
| [`SKILLS.html`](./SKILLS.html) | Self-contained `100%` offline single-file interactive `Mehan Skills Studio` (twin to `STUDIO.html` in `mehan-design-system`). |
| [`src/`](./src) & [`vite-skills-plugin.ts`](./vite-skills-plugin.ts) | Official `@astryxdesign/core` + `@mehan/astryx` Studio source & dynamic `skills/*/SKILL.md` virtual module loader. |
| [`tests/`](./tests) | Vitest `1:1` skill bijection & hygiene locks + Playwright (`chromium` & `webkit`) + `axe-core` WCAG 2.2 AA E2E suite. |
| [`CLAUDE.md`](./CLAUDE.md) & [`AGENTS.md`](./AGENTS.md) | Verification pipeline (`pnpm verify`) and 3 binding authoring rules. |

</details>

<details>
<summary><strong>🧭 Studio Development &amp; Authoring Rules</strong></summary>

- **Zero-Drift Skill Addition:** Add `skills/<new-slug>/SKILL.md`, register its bilingual (`EN` & `ID`) showcase entry in `src/data/skillShowcaseMeta.ts`, list it in `README.md` & `README.id.md`, and run `pnpm verify` — `virtual:mehan-skills` auto-discovers Git-tracked skills across all Studio views and enforces full bilingual & hygiene gates.
- **Portable Paths & Clean Hygiene:** Snippets use `$PWD` and `$HOME` rather than machine-specific drive paths. See [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) for full details.

</details>

---

Designed and built with care by **[M. Raihan Rafiiful Allaam (@alamehan)](https://alamehan.github.io)** — *Product Designer & Product Engineer*. Released under the [MIT License](./LICENSE) (see [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).
