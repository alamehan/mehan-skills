# CLAUDE.md — Engineering Handbook & Verification Pipeline (`mehan-skills`)

> Read alongside **[`AGENTS.md`](./AGENTS.md)**, **[`README.md`](./README.md)**, and **[`README.id.md`](./README.id.md)**.

## 1. Repository Architecture & Responsibilities

1. **[`skills/`](./skills) (`100%` Zero-Dependency Skill Vault):** Pure single-file AI agent playbooks (`skills/<skill-slug>/SKILL.md`). Users who only want to consume skills via global auto-discovery (`~/.gemini/config/skills`, `~/.claude/skills`, `~/.cursor/skills`) or web chat attachment never need to run `pnpm install`.
2. **[`src/`](./src) (`Mehan Skills Studio`):** Official `Mehan Design System` interactive web & offline Studio scaffolded via `bin/mehan.mjs init --atmosphere porcelain --accent blueberry --github` (`@astryxdesign/core` + `@mehan/astryx`), organized into `Overview`, `Skills`, `Simulator`, and `Setup` tabs with `ID`/`EN`, Light/Dark, and hash deep-linking (`#overview`, `#skills/<slug>`, `#simulator/<slug>`, `#setup`).
3. **[`vite-skills-plugin.ts`](./vite-skills-plugin.ts) (`virtual:mehan-skills` + `porcelainFontsOnlyPlugin`):** Build-time auto-discovery loader scanning canonical Git-tracked `skills/*/SKILL.md` files (`git ls-files -z --cached`, keeping untracked local/personal junction skills strictly isolated from builds), parsing multiline YAML block scalars (`description: >-`), extracting fence-safe `H1`/`H2`/`H3` section outlines, computing live vault counts, and scoping bundled `@font-face` WOFF2 assets in memory to the active `Porcelain SaaS` font families (`Bricolage Grotesque`, `Figtree`, `Geist Mono`) while keeping `src/mehan.css` `100%` unmodified on disk.
4. **[`SKILLS.html`](./SKILLS.html) & `dist/`:** `pnpm build` compiles both the GitHub Pages web bundle (`dist/`, staged with `.nojekyll`, `assets/og-cover.png`, and `skills/*/SKILL.md`) and the root `100%` offline single-file launcher [`SKILLS.html`](./SKILLS.html) (twin to `STUDIO.html` in `mehan-design-system`).
5. **[`tests/`](./tests):** [`tests/unit/skills-and-hygiene.test.ts`](./tests/unit/skills-and-hygiene.test.ts) enforces `1:1` skill bijection, folder purity (`['SKILL.md']`), link resolution, and zero local path/secret leaks; [`tests/e2e/studio-visual-and-a11y.spec.ts`](./tests/e2e/studio-visual-and-a11y.spec.ts) runs Playwright (`chromium` + `webkit`) + `axe-core` WCAG 2.2 AA verification against [`SKILLS.html`](./SKILLS.html).

---

## 2. Commands & Verification Pipeline

> **First-Time Browser Setup (Local E2E):** Ensure Playwright `chromium` and `webkit` browsers are installed (`pnpm exec playwright install chromium webkit`).

| Command | Purpose |
|---|---|
| `pnpm dev` | Starts local Vite dev server with live HMR watching `skills/*/SKILL.md`. |
| `pnpm build` | Renders `assets/og-cover.png` (`build:og`), builds GitHub Pages `dist/` (`build:web`), and emits root offline [`SKILLS.html`](./SKILLS.html) (`build:singlefile`). |
| `pnpm typecheck` | Runs strict `tsc --noEmit` across Studio source, Vite configs, and [`tests/tsconfig.json`](./tests/tsconfig.json). |
| `pnpm doctor` | Runs `astryx doctor` (`@astryxdesign/cli`) to verify unmodified `src/mehan.css` cascade, peer alignment, and valid `@astryxdesign/core` component props (`0` failures). |
| `pnpm test:unit` | Runs Vitest bidirectional `1:1` catalog bijection, YAML/fence parser, link, and public hygiene locks across source, [`SKILLS.html`](./SKILLS.html), and `dist/`. |
| `pnpm test:e2e` | Runs Playwright (`chromium` & `webkit`) + `axe-core` WCAG 2.2 AA across all tabs/dialogs/states, `1366×900` & `375×812` `0px` overflow, hash deep-linking, and offline Copy/Download checks against [`SKILLS.html`](./SKILLS.html). |
| `pnpm verify` | Executes **all gates sequentially** (`build` -> `typecheck` -> `doctor` -> `test:unit` -> `test:e2e`) — mandatory before every commit or release. |

---

## 3. Release & GitHub Pages Deployment (`.github/workflows/deploy-studio.yml`)

- **Committed Offline Artifacts vs. CI-Built Web Bundle:** Root [`SKILLS.html`](./SKILLS.html) and [`assets/og-cover.png`](./assets/og-cover.png) are committed to Git so anyone cloning the repository gets the `100%` offline Studio immediately; `dist/` is gitignored locally.
- **Automated Deployment on Push to `main`:** Pushing to `main` triggers [`.github/workflows/deploy-studio.yml`](./.github/workflows/deploy-studio.yml) on `ubuntu-latest` (`pnpm@11.12.0` + Node 22), which runs `pnpm build && pnpm typecheck && pnpm doctor && pnpm test:unit && pnpm test:e2e --project=chromium` and deploys `dist/` (including `.nojekyll`, `assets/og-cover.png` with embedded `Porcelain SaaS` WOFF2 fonts, and `skills/*/SKILL.md`) to **`https://alamehan.github.io/mehan-skills/`** *(requires GitHub Repository `Settings -> Pages -> Source: GitHub Actions`)*.

---

## 4. Zero-Drift Evolution Matrix (Adding a New Skill `1..N`)

| Change Scenario | Where You Edit | What Auto-Syncs on `pnpm verify` |
|---|---|---|
| **Add a new skill (`skills/<new-slug>/SKILL.md`)** | 1. Create & stage `skills/<new-slug>/SKILL.md` (`git add` so `git ls-files` registers it, with `name: <new-slug>` & `description` frontmatter).<br/>2. Add its complete curated bilingual (`en` & `id`) showcase & simulator entry in [`src/data/skillShowcaseMeta.ts`](./src/data/skillShowcaseMeta.ts) *(mandatory — enforced by `pnpm test:unit` & `pnpm test:e2e`)*.<br/>3. Add `./skills/<new-slug>/SKILL.md` row to [`README.md`](./README.md) & [`README.id.md`](./README.id.md), then run **`pnpm verify`**. | **100% Automatic & Gate-Locked:** `virtual:mehan-skills` updates Studio skill counts, `Overview` cards, `Skills` outline explorer, `#skills/<new-slug>` & `#simulator/<new-slug>` deep-links, `assets/og-cover.png`, `dist/skills/<new-slug>/SKILL.md`, and [`SKILLS.html`](./SKILLS.html), while unit/E2E gates verify `EN !== ID` translation parity and zero untracked skill leaks. |
| **Edit an existing `SKILL.md`** | Edit `skills/<slug>/SKILL.md` and run `pnpm verify`. | **100% Automatic:** SHA-256 digest, line count, section outline, Copy/Download payload, `dist/`, and [`SKILLS.html`](./SKILLS.html) update automatically. |
