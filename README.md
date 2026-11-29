<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme-header-light.svg" />
    <img alt="Mehan Skills — @alamehan 2.5D kinetic banner" src="./assets/readme-header-light.svg" width="100%" />
  </picture>

  <p>
    <strong>English</strong> · <a href="./README.id.md">Bahasa Indonesia →</a>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="https://alamehan.github.io/mehan-skills/"><strong>🌐 Open Live Studio</strong></a> ·
    <a href="./SKILLS.html">Offline SKILLS.html</a> ·
    <a href="./skills">Browse Skills</a> ·
    <a href="https://alamehan.github.io">Portfolio</a> ·
    <a href="./LICENSE">MIT License</a>
  </p>
</div>

> ⚡ Single-file playbooks that guide AI agents to challenge ideas, ship clean craft, untangle repos & write clear docs — crafted by @alamehan
>
> `ai-agents` `agent-skills` `prompt-engineering` `claude-code` `cursor` `antigravity` `developer-tools` `software-quality`

---

## Why Mehan Skills Exists

Every time you start a new project or open a fresh AI chat session, repeating the same standards — how an idea should be challenged without bias, how interfaces and code should follow your official Design System end-to-end, how a messy repository should be untangled safely, or how documentation should speak clearly to both everyday readers and engineers — takes time and easily drifts when those instructions only live inside old conversations.

**Mehan Skills** turns repeatable Product Design and Product Engineering workflows by **[M. Raihan Rafiiful Allaam (`@alamehan`)](https://alamehan.github.io)** into **self-contained, single-file playbooks** (`1 Skill = 1 SKILL.md`), accompanied by an interactive **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)** (also available `100%` offline via **[`SKILLS.html`](./SKILLS.html)**) built atop **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)**.

---

## Try or Explore Right Now

| What you want to do | Where to go |
|---|---|
| **Explore all skills interactively, run the Before vs. After simulator & copy 1-click setup prompts** | Open **[Mehan Skills Studio (`alamehan.github.io/mehan-skills`)](https://alamehan.github.io/mehan-skills/)** *(or double-click **[`SKILLS.html`](./SKILLS.html)** offline)* |
| **Challenge ideas without bias, build & debug via official pipelines, keep repos evergreen, sync docs & run a `0%`-memory release audit (`playbook`)** | Open **[`alamehan-playbook`](./skills/alamehan-playbook/SKILL.md)** |
| **Clean up a messy project folder safely without breaking anything** | Open **[`alamehan-repo-tidy`](./skills/alamehan-repo-tidy/SKILL.md)** |
| **Create a welcoming, bilingual GitHub README with a 2.5D animated header** | Open **[`alamehan-readme`](./skills/alamehan-readme/SKILL.md)** |
| **Explore the sibling UI & OKLCH token engine powering this Studio** | Visit **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)** · **[Portfolio](https://alamehan.github.io)** |

---

## Highlights

- **One File, Complete Clarity (`Zero Dependencies` for Skills):** Every skill lives completely inside one `SKILL.md` file with all rules, visual templates, and quality gates included — cloning `./skills` requires zero `npm install`.
- **Interactive Multi-Skill Studio (`Live Web` + Offline `SKILLS.html`):** Built officially on `@astryxdesign/core` + `@mehan/astryx` (`Porcelain SaaS` Light/Dark, `ID`/`EN`, WCAG 2.2 AA), featuring a 2.5D Vault Distillation overview, multi-skill `Before vs. After` simulator with `Focus Stage` recording mode, auto-parsed section outlines, and hash deep-linking (`#skills/<slug>`, `#simulator/<slug>`).
- **End-to-End Engineering, UX & Release Playbooks (`alamehan-playbook`):** Type `playbook` to access 8 non-negotiable laws and 12+0 workflows covering first-principles ideation, value-vs-bloat convergence, canonical-path implementation, root-cause debugging, real-browser checks, evergreen architecture, `git diff` doc sync, and `0%`-memory release audits.
- **Safe Repository Tidying (`alamehan-repo-tidy`) & Bilingual Documentation (`alamehan-readme`):** Untangle messy repositories with `100%` build/test parity and craft welcoming English + Indonesian front doors with embedded designer typography.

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
| [`SKILLS.html`](./SKILLS.html) | Self-contained `100%` offline single-file interactive `Mehan Skills Studio` (twin to `STUDIO.html` in `mehan-design-system`). |
| [`src/`](./src) & [`vite-skills-plugin.ts`](./vite-skills-plugin.ts) | Official `@astryxdesign/core` + `@mehan/astryx` Studio source & dynamic `skills/*/SKILL.md` virtual module loader. |
| [`tests/`](./tests) | Vitest `1:1` skill bijection & hygiene locks + Playwright (`chromium` & `webkit`) + `axe-core` WCAG 2.2 AA E2E suite. |
| [`CLAUDE.md`](./CLAUDE.md) & [`AGENTS.md`](./AGENTS.md) | Verification pipeline (`pnpm verify`) and 3 binding authoring rules. |

</details>

<details>
<summary><strong>🧭 Studio Development &amp; Authoring Rules</strong></summary>

- **Zero-Drift Skill Addition:** Add `skills/<new-slug>/SKILL.md`, list it in `README.md` & `README.id.md`, and run `pnpm verify` — `virtual:mehan-skills` auto-discovers it across all Studio views and tests.
- **Portable Paths & Clean Hygiene:** Snippets use `$PWD` and `$HOME` rather than machine-specific drive paths. See [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) for full details.

</details>

---

Designed and built with care by **[M. Raihan Rafiiful Allaam (`@alamehan`)](https://alamehan.github.io)** — *Product Designer & Product Engineer*. Released under the [MIT License](./LICENSE) (see [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).
