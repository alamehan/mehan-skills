import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';
import {
  extractFenceSafeHeadings,
  listCanonicalSkillSlugs,
  loadSkillsVaultFromDisk,
  parseSkillFrontmatter,
} from '../../vite-skills-plugin.ts';
import {
  CURATED_SKILL_META,
  resolveSkillShowcase,
  type BiText,
} from '../../src/data/skillShowcaseMeta.ts';

const repoRoot = path.resolve(import.meta.dirname, '../..');

describe('Mehan Skills Vault — 1:1 Skill Bijection, Fence-Safe Parser & Public Hygiene Lock', () => {
  const vault = loadSkillsVaultFromDisk(repoRoot);
  const skillsDir = path.join(repoRoot, 'skills');

  it('enforces AGENTS.md Rule 1: every skills/<slug>/ directory contains exclusively SKILL.md with valid multiline-safe frontmatter', () => {
    expect(vault.totalSkills).toBeGreaterThanOrEqual(3);

    for (const skill of vault.skills) {
      const folderEntries = fs.readdirSync(path.join(skillsDir, skill.slug));
      expect(folderEntries, `Extra files inside skills/${skill.slug}/ violate Rule 1`).toEqual([
        'SKILL.md',
      ]);

      expect(skill.name).toBe(skill.slug);
      expect(skill.description.length).toBeGreaterThan(40);
      expect(skill.description).not.toBe('>-');
      expect(skill.description).not.toMatch(/^[>|][-+]?$/);
      expect(skill.lineCount).toBeGreaterThan(40);
      expect(skill.headings.length).toBeGreaterThanOrEqual(3);

      // Ensure fenced code-block lines never leak into headings
      for (const h of skill.headings) {
        expect(h.text).not.toMatch(/Windows PowerShell|macOS \/ Linux/i);
      }

      // Ensure Studio showcase resolver has a MANDATORY curated bilingual (EN !== ID) entry for every tracked skill
      const curated = CURATED_SKILL_META[skill.slug];
      expect(
        curated,
        `Missing mandatory curated bilingual showcase entry CURATED_SKILL_META["${skill.slug}"] in src/data/skillShowcaseMeta.ts`,
      ).toBeDefined();

      const meta = resolveSkillShowcase(skill);
      expect(meta.slug).toBe(skill.slug);
      expect(meta.pillars.length).toBeGreaterThanOrEqual(3);
      expect(meta.scenarios.length).toBeGreaterThanOrEqual(1);

      const assertDistinctBiText = (bi: BiText, label: string, allowSameCommand = false) => {
        expect(bi.en.trim().length, `${skill.slug} ${label}.en is empty`).toBeGreaterThan(0);
        expect(bi.id.trim().length, `${skill.slug} ${label}.id is empty`).toBeGreaterThan(0);
        if (!allowSameCommand) {
          expect(
            bi.id.trim().toLowerCase(),
            `${skill.slug} ${label} has untranslated EN === ID copy: "${bi.en}"`,
          ).not.toBe(bi.en.trim().toLowerCase());
        }
        expect(
          bi.id.trim(),
          `${skill.slug} ${label}.id fell back to raw English frontmatter description`,
        ).not.toBe(skill.description.trim());
        expect(
          bi.id.trim(),
          `${skill.slug} ${label}.id fell back to raw English H1 title`,
        ).not.toBe(skill.title.trim());
      };

      assertDistinctBiText(meta.category, 'category');
      assertDistinctBiText(meta.shortTitle, 'shortTitle');
      assertDistinctBiText(meta.summary, 'summary');
      assertDistinctBiText(meta.whenToUse, 'whenToUse');
      assertDistinctBiText(meta.pillarsTitle, 'pillarsTitle');

      meta.pillars.forEach((p, idx) => {
        assertDistinctBiText(p.title, `pillars[${idx}].title`);
        assertDistinctBiText(p.desc, `pillars[${idx}].desc`);
      });

      expect(
        meta.outlineId.length,
        `${skill.slug} outlineId length (${meta.outlineId.length}) must match H2/H3 headings count (${skill.headings.length})`,
      ).toBe(skill.headings.length);
      meta.outlineId.forEach((idHeading, hIdx) => {
        const enHeading = skill.headings[hIdx]!.text.trim();
        expect(idHeading.trim().length, `${skill.slug} outlineId[${hIdx}] is empty`).toBeGreaterThan(0);
        expect(
          idHeading.trim().toLowerCase(),
          `${skill.slug} outlineId[${hIdx}] is untranslated ("${enHeading}")`,
        ).not.toBe(enHeading.toLowerCase());
      });

      meta.scenarios.forEach((sc, sIdx) => {
        assertDistinctBiText(sc.tabLabel, `scenarios[${sIdx}].tabLabel`);
        assertDistinctBiText(sc.beforeTurns, `scenarios[${sIdx}].beforeTurns`, sc.beforeTurns.en.startsWith('playbook '));
        assertDistinctBiText(sc.afterTurns, `scenarios[${sIdx}].afterTurns`, sc.afterTurns.en.startsWith('playbook '));
        sc.before.forEach((m, mIdx) => {
          assertDistinctBiText(m.role, `scenarios[${sIdx}].before[${mIdx}].role`);
          assertDistinctBiText(m.text, `scenarios[${sIdx}].before[${mIdx}].text`);
        });
        sc.after.forEach((m, mIdx) => {
          assertDistinctBiText(m.role, `scenarios[${sIdx}].after[${mIdx}].role`, m.role.en === skill.slug);
          assertDistinctBiText(
            m.text,
            `scenarios[${sIdx}].after[${mIdx}].text`,
            /^playbook\s+\d+$/.test(m.text.en.trim()),
          );
          (m.badges ?? []).forEach((b, bIdx) => {
            assertDistinctBiText(
              b,
              `scenarios[${sIdx}].after[${mIdx}].badges[${bIdx}]`,
              b.en === '1 Skill = 1 SKILL.md',
            );
          });
        });
      });
    }
  });

  it('handles YAML folded/literal block scalars and nested 3+/4+ backtick fences accurately', () => {
    const sample = [
      '---',
      'name: sample-skill',
      'description: >-',
      '  Multi-line folded summary',
      '  across two indented lines.',
      '---',
      '# Sample Skill Title',
      '## 1. Real Section',
      '````markdown',
      '### Fake Heading Inside 4-Backtick Block',
      '```bash',
      '# Fake Shell Comment',
      '```',
      '````',
      '### 1.1 Real Subsection',
    ].join('\n');

    const fm = parseSkillFrontmatter(sample, 'fallback');
    expect(fm.name).toBe('sample-skill');
    expect(fm.description).toBe('Multi-line folded summary across two indented lines.');

    const headings = extractFenceSafeHeadings(fm.body);
    expect(headings.map(h => h.text)).toEqual([
      'Sample Skill Title',
      '1. Real Section',
      '1.1 Real Subsection',
    ]);
  });

  it('maintains bidirectional 1:1 bilingual catalog parity across skills/*, README.md, and README.id.md with zero broken relative links', () => {
    const readmeEn = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8');
    const readmeId = fs.readFileSync(path.join(repoRoot, 'README.id.md'), 'utf8');
    const diskSlugs = vault.skills.map(s => s.slug).sort();

    for (const skill of vault.skills) {
      const relLink = `./skills/${skill.slug}/SKILL.md`;
      expect(readmeEn, `README.md missing link to ${relLink}`).toContain(relLink);
      expect(readmeId, `README.id.md missing link to ${relLink}`).toContain(relLink);
    }

    const extractCatalogSlugs = (md: string): string[] => {
      const stripped = md.replace(/`{3,}[\s\S]*?`{3,}/g, '');
      const found = new Set<string>();
      for (const m of stripped.matchAll(/\.\/skills\/([a-z0-9-]+)\/SKILL\.md/g)) {
        found.add(m[1]);
      }
      return [...found].sort();
    };

    expect(extractCatalogSlugs(readmeEn)).toEqual(diskSlugs);
    expect(extractCatalogSlugs(readmeId)).toEqual(diskSlugs);

    const mdFiles = [
      'AGENTS.md',
      'CLAUDE.md',
      'README.md',
      'README.id.md',
      'THIRD_PARTY_NOTICES.md',
      ...vault.skills.map(s => `skills/${s.slug}/SKILL.md`),
    ];

    for (const rel of mdFiles) {
      const full = path.join(repoRoot, rel);
      expect(fs.existsSync(full), `Expected documentation file ${rel}`).toBe(true);
      const raw = fs.readFileSync(full, 'utf8');
      const stripped = raw.replace(/`{3,}[\s\S]*?`{3,}/g, '').replace(/`[^`]*`/g, '');
      for (const m of stripped.matchAll(/\[[^\]]+\]\((\.[^)#]+)(?:#[^)]+)?\)/g)) {
        const target = path.resolve(path.dirname(full), m[1]);
        expect(fs.existsSync(target), `Broken relative link "${m[1]}" in ${rel}`).toBe(true);
      }
    }
  });

  it('enforces zero local drive paths (backslash or forward-slash), private repo identifiers, secrets, or SVG <filter> tags across source and built artifacts', () => {
    const leakRe =
      /(?<![A-Za-z0-9:/])[A-Za-z]:\\|(?<![A-Za-z0-9:/])[A-Za-z]:\/(?:Users|home|Projects|Windows|Program|dev|work|repos|workspace|mehan|portfolio)|\/Users\/[A-Za-z0-9_-]{3,}|\/home\/(?!runner\b)[A-Za-z0-9_-]{3,}|portfolio-v5|owner-vault|raihan-master-cv|cv-evolution|session-logs|Elabram|\bD-\d{2}\b|sk-ant-|sk-proj-|AIzaSy|ghp_|github_pat_/i;

    const skipDirs = new Set([
      '.git',
      'node_modules',
      'dist-single',
      '.vite',
      'coverage',
      'test-results',
      'playwright-report',
    ]);
    const trackedSkillSlugs = new Set(listCanonicalSkillSlugs(repoRoot));
    const untrackedSkillSlugs = fs
      .readdirSync(skillsDir, {withFileTypes: true})
      .filter(d => d.isDirectory() && !d.name.startsWith('.') && !trackedSkillSlugs.has(d.name))
      .map(d => d.name);

    const textExts = new Set(['.md', '.ts', '.tsx', '.mjs', '.js', '.json', '.yml', '.yaml', '.css', '.svg', '.html']);

    function walk(dir: string): string[] {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
        if (skipDirs.has(entry.name)) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (
            path.resolve(dir) === path.resolve(skillsDir) &&
            !trackedSkillSlugs.has(entry.name)
          ) {
            continue;
          }
          out.push(...walk(full));
        } else if (
          textExts.has(path.extname(entry.name)) &&
          entry.name !== 'pnpm-lock.yaml'
        ) {
          out.push(full);
        }
      }
      return out;
    }

    const filesToScan = walk(repoRoot);
    const skillsHtmlPath = path.join(repoRoot, 'SKILLS.html');
    expect(fs.existsSync(skillsHtmlPath)).toBe(true);
    expect(fs.existsSync(path.join(repoRoot, 'assets', 'og-cover.png'))).toBe(true);

    const skillsHtmlRaw = fs.readFileSync(skillsHtmlPath, 'utf8');
    for (const skill of vault.skills) {
      const meta = resolveSkillShowcase(skill);
      expect(skillsHtmlRaw, `SKILLS.html is stale and missing "${skill.slug}"`).toContain(skill.slug);
      expect(
        skillsHtmlRaw,
        `SKILLS.html is stale and missing Indonesian shortTitle for "${skill.slug}"`,
      ).toContain(meta.shortTitle.id);
    }
    for (const untracked of untrackedSkillSlugs) {
      expect(
        skillsHtmlRaw.includes(`"${untracked}"`) || skillsHtmlRaw.includes(`skills/${untracked}`),
        `Untracked local skill "${untracked}" leaked into SKILLS.html`,
      ).toBe(false);
    }

    const distDir = path.join(repoRoot, 'dist');
    if (fs.existsSync(distDir)) {
      expect(fs.existsSync(path.join(distDir, 'index.html'))).toBe(true);
      expect(fs.existsSync(path.join(distDir, '.nojekyll'))).toBe(true);
      expect(fs.existsSync(path.join(distDir, 'assets', 'og-cover.png'))).toBe(true);
      for (const skill of vault.skills) {
        expect(
          fs.existsSync(path.join(distDir, 'skills', skill.slug, 'SKILL.md')),
          `dist/skills/${skill.slug}/SKILL.md missing — run pnpm build`,
        ).toBe(true);
      }
      for (const untracked of untrackedSkillSlugs) {
        expect(
          fs.existsSync(path.join(distDir, 'skills', untracked)),
          `Untracked local skill "${untracked}" leaked into dist/skills/`,
        ).toBe(false);
      }
    }

    for (const full of filesToScan) {
      const rel = path.relative(repoRoot, full).replace(/\\/g, '/');
      if (rel === 'tests/unit/skills-and-hygiene.test.ts') continue;
      const content = fs.readFileSync(full, 'utf8');
      const leakMatch = leakRe.exec(content);
      expect(
        leakMatch,
        `Public hygiene violation (${leakMatch?.[0]}) detected in ${rel}`,
      ).toBeNull();

      if (rel.endsWith('.svg')) {
        expect(content, `Forbidden SVG <filter> in ${rel}`).not.toMatch(
          /<filter\b|<feGaussianBlur\b|<feDropShadow\b/i,
        );
      }
    }
  });
});
