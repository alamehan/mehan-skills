---
name: alamehan-explainer
description: >-
  Distill any product, web app, CLI, or feature specification (PRD, user flows, or source
  code) into a calm, 20-second universal Product Story: a 1-sentence core hook, a static
  split-contrast schematic (Usual Way vs. Structural Breakthrough across hierarchy,
  pipeline, or hub topologies), three single-sentence narrative beats (The Itch, Usual
  Way, Breakthrough), and cross-role use-case pills in English and Bahasa Indonesia.
  Activate when asked to create a product explainer, story.md (tfstory: 1), or a fast
  before-and-after product overview without motion clutter or walls of text.
---

# `@alamehan` Universal 20-Second Product Story & Schematic Standard (`alamehan-explainer`)

> **Portable Single-File Skill & Master Prompt:** Works automatically via global skill discovery (`~/.gemini/config/skills`, `~/.claude/skills`, `~/.cursor/skills`) or when attached manually as this single `.md` file inside any web AI chat (`Claude`, `ChatGPT`) alongside a product's `PRD.md`, `FLOWS.md`, manifest, or source files.

---

## 1. Core Philosophy — Why Most Product Explainers Fail

First-time visitors abandon product overviews for two opposite reasons:
1. **Too Shallow:** A generic one-line tagline leaves visitors shrugging (*"okay, another tool"*), because they never feel the real problem or see *how* the product solves it differently.
2. **Too Heavy or Too Flashy:** Multi-screen documentation walls and looping decorative animations demand minutes of attention, obscure labels, and fatigue the eye before the core idea lands.

An `@alamehan` **Product Story** lands the complete mental model in **20 seconds on one calm screen**—no looping `@keyframes` distractions, no multi-paragraph essays, and zero single-profession bias.

---

## 2. The 5 Non-Negotiable Authoring Laws

1. **Universal Core Angle (Zero Single-Persona or Sample Bias):**
   - Never lock the explanation to a single job title or a single anecdotal sample input (for example, do not frame a universal knowledge-mapping studio around *"reading 100 UI/UX books"* if engineers, researchers, students, and writers all use it).
   - Extract the **invariant structural job** the product performs across disciplines, then ground concrete variety inside the `3–4` **`Best for` (`Dipakai saat`)** pills.
2. **Anchor to Authentic Builder Friction (`## Original Itch` -> `The Itch` / `Keresahan`):**
   - Every great tool begins from a real, lived frustration. When creating a story from scratch and the builder's raw origin note (`## Original Itch`) is missing, **ask the builder for their raw frustration in their own words first**—never ghostwrite, summarize, polish, or AI-translate `## Original Itch`.
   - Preserve `## Original Itch` verbatim in `story.md` as authentic archival proof (compiled directly from Markdown, never duplicated or translated inside JSON), then distill that lived tension into a universal, instant-recognition `itch` and `statusQuo` (`Usual way` / `Cara umum`) for first-time visitors.
3. **High-Tension, Non-Monotonous Hooked Contrast (Zero Brochure Fluff or Template Openings):**
   - Open `hook` with visceral human tension—a sharp real-world paradox, the hidden cost of status-quo habits, or the moment a messy problem clicks into one system—so readers immediately feel *why* the product matters right now.
   - Across a multi-product catalog, vary `hook` openings naturally: never stamp repetitive `"Stop..."` / `"Don't..."` / `"Berhenti..."` / `"Jangan..."` imperative templates across sibling stories.
   - State `breakthrough` by naming the **exact trade-off the product eliminates** in plain domain language—never leak internal rubric/gate acronyms (`O-L-R-P`, `MVO`, `4-Tier`, `12-Gate`), and strictly ban empty self-praise (`revolutionary`, `world-class`, `blazingly fast`, `game-changing`, `best in the world`, `revolusioner`, `terbaik di dunia`, `paling canggih`).
4. **Honest Right-Panel Topology (`hierarchy` | `pipeline` | `hub`):**
   - Keep the outer visual grammar `100%` consistent (**Left: `Usual Way` [muted friction]** → **Right: `With <Product>` [accented architecture]**), while selecting the right-hand topology that genuinely matches how the product's core engine works:
     - **`hierarchy`** — One root/foundation node branching into `3–4` structured branches or value tiers (ideal for taxonomies, knowledge maps, roadmaps, or value ladders).
     - **`pipeline`** — `3–4` sequential deterministic stages (`01 → 02 → 03`, no separate root box) (ideal for multi-pass compilers, red-team audits, guided walkthroughs, or format-preserving converters).
     - **`hub`** — One canonical source or locked DNA core fanning out (`1 → N`) into `3–4` synchronized outputs (ideal for single-source career vaults, multi-format showcases, or visual style systems).
5. **Evergreen & Bilingual Native Craft (`EN` + `ID`):**
   - Never hardcode volatile calendar years, version numbers, or total catalog counts.
   - Write natural, crisp English alongside natural, idiomatic Bahasa Indonesia (never stiff literal translation, and never use formal/regional honorifics when direct conversational phrasing fits).

---

## 3. Output Mode Auto-Detection (`Mode A` vs. `Mode B`)

Inspect the workspace or user prompt before generating output:

- **Mode A · Structured `tfstory: 1` Capsule (`story.md`):**
  Use whenever the workspace contains `templates/STORY.md`, `story.md`, or `tool.json`, or when the user asks for `story.md` / `tfstory`. Output the exact `<!-- tfstory: 1 -->` Markdown file containing the verbatim `## Original Itch` section plus a single deterministic `json` code block obeying **all seven static gates (`ST0–ST6`)** in Section 4 (or a `## Original Itch`-only seed during early specification stages before the product is ready).
- **Mode B · Standalone Product Story Brief / Clean Static HTML-SVG Card:**
  Use on any external project, pitch deck, or standalone web chat where `tfstory: 1` is not used. Output the identical 4-part anatomy (`1-Sentence Hook` + `Split-Contrast Diagram` + `3 Single-Sentence Beats` + `3–4 Best-For Pills`) as clean Markdown or a self-contained responsive HTML/CSS schematic card (`0` `@keyframes`, Light/Dark CSS variables, `0px` overflow at `375px`).

---

## 4. Hard Gate Budgets (`ST0–ST6` — Mandatory Self-Check Before Replying)

Every generated `tfstory: 1` capsule must pass all seven checks on the first pass:

| Gate | Exact Budget & Validation Rule |
| :--- | :--- |
| **`ST0` · Verbatim Origin Seed** | Includes `## Original Itch` (`40–3,500` chars) preserving the builder's unedited raw frustration verbatim (`\n\n` paragraphs kept, never AI-translated or duplicated as `originNote` inside JSON), with zero `[owner]`/`TODO` placeholders, raw HTML tags, private file paths, or internal spec filenames. May stand alone without a JSON block while a product is still in specification/prototyping. |
| **`ST1` · Schema & Topology** | Includes `<!-- tfstory: 1 -->` + exactly `1` fenced `json` block (when ready) with strict allowed keys only; `"tfstory": 1`; `"slug"` matches the product slug; `"archetype"` is `"hierarchy"`, `"pipeline"`, or `"hub"`; `after.leadNode` is **present** on `"hierarchy"` and `"hub"` and **omitted** on `"pipeline"`; `before.items`, `after.nodes`, and `useCases` each contain **`3–4` items**. |
| **`ST2` · 20-Second Brevity** | `hook`: **`8–26` words** (`<= 175` chars), **1 sentence**. `itch`, `statusQuo`, `breakthrough`: **`8–30` words** (`<= 220` chars), **strictly 1 sentence each** (never two sentences separated by a period). |
| **`ST3` · Schematic Label Fit** | `before.title <= 38` chars; `before.items[i] <= 36` chars; `before.footer <= 50` chars; `after.title <= 40` chars; `leadNode.label` & `nodes[i].label <= 34` chars; optional `detail <= 42` chars; optional `badge <= 18` chars; `after.footer <= 52` chars; `useCases[i] <= 36` chars. |
| **`ST4` · Clean Evergreen Copy** | Zero literal backticks, Markdown bold/links, or emoji inside JSON strings; zero volatile years (`2025`, `2026`), version tags (`v1.0`), or catalog counts; zero API-key/BYOAI plumbing jargon or internal gate acronyms; zero promotional hype words. |
| **`ST5` · Bilingual Parity** | `en` and `id` have identical array lengths (`before.items`, `after.nodes`, `useCases`), matching optional `detail`/`badge` presence per node, and distinct idiomatic copy. |
| **`ST6` · Source & Register Fidelity** | Every capability named in `after` and `breakthrough` is grounded in the real product rooms/features from the attached `PRD.md`, `FLOWS.md`, or source code (never invented features), and Indonesian copy avoids stiff honorifics (`Anda` / `Mas`). |

---

## 5. Canonical `tfstory: 1` Output Template (`Mode A`)

````markdown
<!-- tfstory: 1 -->
# <Product Name> · Product Story

## Original Itch

<Builder's verbatim, unedited raw frustration preserved word-for-word in its original language — never summarized, polished, or translated by AI.>

```json
{
  "tfstory": 1,
  "slug": "<product-slug>",
  "archetype": "hierarchy",
  "en": {
    "hook": "Years of scattered books and courses still leave blind spots until one master map lays out the entire field.",
    "before": {
      "title": "USUAL WAY · SCATTERED",
      "items": [
        "Books cover slices & skip whole areas",
        "Mentors contradict one another",
        "Linear chats bury the big picture"
      ],
      "footer": "Years of study without one complete map"
    },
    "after": {
      "title": "<PRODUCT> · <CORE MECHANISM>",
      "leadNode": { "label": "Complete Subject Tree", "badge": "MECE" },
      "nodes": [
        { "label": "1 · Core Foundations", "detail": "Expand sub-branches on demand", "badge": "Core" },
        { "label": "2 · Mental Models & Systems" },
        { "label": "3 · Applied Practice & Audits" }
      ],
      "footer": "Whole territory clear upfront · Printable PDF"
    },
    "itch": "Studying a broad discipline through scattered books, courses, and mentors leaves frustrating blind spots and conflicting mental models.",
    "statusQuo": "Each book drills deep into a few pet topics while skipping others, and linear AI chats turn into overwhelming walls of text.",
    "breakthrough": "Lays out the entire subject as one clean, navigable branch tree first so you open deep explanations only where you zoom in.",
    "useCases": [
      "Master a new discipline",
      "Design curricula & syllabi",
      "Map product domains",
      "Spot knowledge blind spots"
    ]
  },
  "id": {
    "hook": "Bertahun-tahun melahap buku dan kursus tetap menyisakan titik buta sebelum seluruh bidangnya terpetakan utuh dalam satu pohon.",
    "before": {
      "title": "CARA UMUM · TERCECER",
      "items": [
        "Buku bahas sepotong & lewatkan topik lain",
        "Mentor saling kontradiktif",
        "Chat AI linear menimbun gambaran besar"
      ],
      "footer": "Belajar lama tanpa satu peta acuan utuh"
    },
    "after": {
      "title": "<PRODUK> · <MESIN INTI>",
      "leadNode": { "label": "Pohon Topik Utuh", "badge": "MECE" },
      "nodes": [
        { "label": "1 · Fondasi Utama", "detail": "Perdalam ranting sesuai kebutuhan", "badge": "Inti" },
        { "label": "2 · Sistem & Kerangka Kerja" },
        { "label": "3 · Praktik & Audit Celah" }
      ],
      "footer": "Kerangka utuh terlihat dari awal · Siap cetak PDF"
    },
    "itch": "Mendalami suatu bidang lewat buku, kursus, dan mentor yang terpisah selalu menyisakan celah materi serta arahan yang saling bertabrakan.",
    "statusQuo": "Tiap sumber hanya dalam di sebagian topik sambil melupakan sisanya, sementara obrolan AI biasa menumpuk teks panjang yang melelahkan.",
    "breakthrough": "Memetakan seluruh cabang keilmuan dalam satu pohon navigasi rapi lebih dulu agar penjelasan detail cukup dibuka saat kamu pilih.",
    "useCases": [
      "Kuasai bidang baru",
      "Susun silabus belajar",
      "Petakan ranah produk",
      "Temukan titik buta materi"
    ]
  }
}
```
````

---

## 6. Execution Workflow When Invoked on One or Multiple Tools

1. **Read Real Inputs & Verbatim Origin First:** Read each target product's `PRD.md`, `FLOWS.md`, `story.md` (if seeded with `## Original Itch`), and manifest (`tool.json` or `package.json`). If `## Original Itch` is missing on a new product, ask the builder for their raw frustration before writing `story.md`.
2. **Choose the Honest Archetype & Distinct Hook Angle:** Pick `hierarchy`, `pipeline`, or `hub` per product and craft a sharp, non-repetitive `hook` opening so a multi-product suite reads with genuine editorial energy rather than cookie-cutter templates.
3. **Draft & Count Against `ST0–ST6`:** Verify `## Original Itch` preservation, sentence count (`1`), word count (`8–26` hook, `8–30` beats), character caps, and bilingual array parity before outputting. Give product `N` the exact same editorial sharpness as product `1`.
