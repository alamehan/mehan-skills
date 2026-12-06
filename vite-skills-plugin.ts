import {execFileSync} from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {Plugin} from 'vite';

export interface SkillOutlineHeading {
  level: 1 | 2 | 3;
  text: string;
  id: string;
}

export interface ParsedSkillRecord {
  slug: string;
  name: string;
  description: string;
  title: string;
  sha256: string;
  lineCount: number;
  headings: SkillOutlineHeading[];
  h2Count: number;
  h3Count: number;
  markdown: string;
}

export interface SkillsVaultPayload {
  skills: ParsedSkillRecord[];
  totalSkills: number;
  totalLines: number;
  totalHeadings: number;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}<>]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parses YAML frontmatter supporting single-line values, quoted strings, and
 * multi-line indented YAML block scalars (`>-`, `>`, `|-`, `|`).
 */
export function parseSkillFrontmatter(raw: string, fallbackName: string): {
  name: string;
  description: string;
  body: string;
} {
  const normalized = raw.replace(/\r\n?/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) {
    return {name: fallbackName, description: '', body: normalized};
  }

  const yamlLines = match[1].split('\n');
  const body = match[2];
  let name = fallbackName;
  let description = '';

  for (let i = 0; i < yamlLines.length; i += 1) {
    const line = yamlLines[i];
    const keyMatch = /^([a-zA-Z0-9_-]+):\s*(.*)$/.exec(line);
    if (!keyMatch) continue;

    const key = keyMatch[1];
    const rawVal = keyMatch[2].trim();

    if (key === 'name') {
      name = rawVal.replace(/^['"]|['"]$/g, '').trim() || fallbackName;
      continue;
    }

    if (key === 'description') {
      const isBlockScalar = /^[>|][-+]?$/.test(rawVal);
      const joinWithNewline = rawVal.startsWith('|');
      const chunks: string[] = [];

      if (!isBlockScalar && rawVal.length > 0) {
        chunks.push(rawVal.replace(/^['"]|['"]$/g, ''));
      }

      while (i + 1 < yamlLines.length) {
        const nextLine = yamlLines[i + 1];
        if (/^\s+/.test(nextLine)) {
          chunks.push(nextLine.trim());
          i += 1;
        } else if (nextLine.trim() === '') {
          if (joinWithNewline) chunks.push('');
          i += 1;
        } else {
          break;
        }
      }

      description = (joinWithNewline ? chunks.join('\n') : chunks.join(' '))
        .replace(/\s+/g, ' ')
        .trim();
    }
  }

  return {name, description, body};
}

/**
 * Extracts H1/H2/H3 Markdown headings while statefully ignoring lines inside
 * 3+ or 4+ backtick/tilde fenced code blocks.
 */
export function extractFenceSafeHeadings(markdownBody: string): SkillOutlineHeading[] {
  const lines = markdownBody.replace(/\r\n?/g, '\n').split('\n');
  const headings: SkillOutlineHeading[] = [];
  let activeFenceChar: '`' | '~' | null = null;
  let activeFenceLen = 0;

  for (const line of lines) {
    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      const ch = marker[0] as '`' | '~';
      if (activeFenceChar === null) {
        activeFenceChar = ch;
        activeFenceLen = marker.length;
        continue;
      }
      if (ch === activeFenceChar && marker.length >= activeFenceLen && /^\s*(`{3,}|~{3,})\s*$/.test(line)) {
        activeFenceChar = null;
        activeFenceLen = 0;
        continue;
      }
    }

    if (activeFenceChar !== null) continue;

    const hMatch = /^(#{1,3})\s+(.+?)\s*$/.exec(line);
    if (!hMatch) continue;

    const level = hMatch[1].length as 1 | 2 | 3;
    const cleanText = hMatch[2]
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .trim();

    headings.push({
      level,
      text: cleanText,
      id: slugifyHeading(cleanText) || `sec-${headings.length + 1}`,
    });
  }

  return headings;
}

export function parseSkillMarkdown(slug: string, rawInput: string): ParsedSkillRecord {
  const markdown = rawInput.replace(/\r\n?/g, '\n');
  const {name, description, body} = parseSkillFrontmatter(markdown, slug);
  const headings = extractFenceSafeHeadings(body);
  const h1 = headings.find(h => h.level === 1);
  const sha256 = crypto.createHash('sha256').update(markdown, 'utf8').digest('hex').slice(0, 12);
  const lineCount = markdown.trimEnd().split('\n').length;

  return {
    slug,
    name,
    description,
    title: h1 ? h1.text : name,
    sha256,
    lineCount,
    headings: headings.filter(h => h.level >= 2),
    h2Count: headings.filter(h => h.level === 2).length,
    h3Count: headings.filter(h => h.level === 3).length,
    markdown,
  };
}

export function listCanonicalSkillSlugs(repoRoot: string): string[] {
  const skillsRoot = path.join(repoRoot, 'skills');
  if (!fs.existsSync(skillsRoot)) {
    throw new Error(`Missing skills directory at ${skillsRoot}`);
  }

  if (fs.existsSync(path.join(repoRoot, '.git'))) {
    try {
      const out = execFileSync('git', ['ls-files', '-z', '--cached', '--', 'skills/*/SKILL.md'], {
        cwd: repoRoot,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        windowsHide: true,
      });
      const tracked = new Set<string>();
      for (const entry of out.split('\0')) {
        const clean = entry.replace(/\\/g, '/').trim();
        const m = /^skills\/([^/]+)\/SKILL\.md$/.exec(clean);
        if (m && !m[1].startsWith('.') && fs.existsSync(path.join(skillsRoot, m[1], 'SKILL.md'))) {
          tracked.add(m[1]);
        }
      }
      if (tracked.size > 0) {
        return [...tracked].sort();
      }
    } catch {
      // Fall back to filesystem scan when git binary is unavailable
    }
  }

  return fs
    .readdirSync(skillsRoot, {withFileTypes: true})
    .filter(d => d.isDirectory() && !d.name.startsWith('.'))
    .map(d => d.name)
    .sort();
}

export function loadSkillsVaultFromDisk(repoRoot: string): SkillsVaultPayload {
  const skillsRoot = path.join(repoRoot, 'skills');
  const slugs = listCanonicalSkillSlugs(repoRoot);

  const skills = slugs.map(slug => {
    const skillPath = path.join(skillsRoot, slug, 'SKILL.md');
    if (!fs.existsSync(skillPath)) {
      throw new Error(`Missing SKILL.md inside skills/${slug}/`);
    }
    const raw = fs.readFileSync(skillPath, 'utf8');
    return parseSkillMarkdown(slug, raw);
  });

  // Place flagship `alamehan-playbook` first in default visual order, followed alphabetically by siblings
  skills.sort((a, b) => {
    if (a.slug === 'alamehan-playbook') return -1;
    if (b.slug === 'alamehan-playbook') return 1;
    return a.slug.localeCompare(b.slug);
  });

  return {
    skills,
    totalSkills: skills.length,
    totalLines: skills.reduce((acc, s) => acc + s.lineCount, 0),
    totalHeadings: skills.reduce((acc, s) => acc + s.headings.length, 0),
  };
}

const ACTIVE_PORCELAIN_FAMILIES = new Set([
  'Bricolage Grotesque',
  'Figtree',
  'Geist Mono',
]);

/**
 * Rewrites `@import "@mehan/astryx/fonts.css";` in memory before PostCSS runs so
 * both the web build (`dist/`) and offline single-file (`SKILLS.html`) ship only
 * the 3 active Porcelain font families (`~215 KB`) instead of all 10 mood font
 * families (`~1 MB`), while keeping `src/mehan.css` on disk 100% unmodified for
 * `astryx doctor`.
 */
export function porcelainFontsOnlyPlugin(repoRoot = path.resolve(import.meta.dirname)): Plugin {
  const astryxDir = path.join(repoRoot, 'node_modules', '@mehan', 'astryx');
  const fontsCssPath = path.join(astryxDir, 'fonts.css');

  return {
    name: 'mehan-porcelain-fonts-only',
    enforce: 'pre',
    transform(code, id) {
      const cleanId = id.replace(/\\/g, '/').split('?')[0];
      if (!cleanId.endsWith('/src/mehan.css')) return null;
      if (!fs.existsSync(fontsCssPath)) return null;

      const rawCss = fs.readFileSync(fontsCssPath, 'utf8');
      const keptBlocks: string[] = [];
      for (const match of rawCss.matchAll(/@font-face\s*\{[\s\S]*?\}/g)) {
        const block = match[0];
        const famMatch = /font-family:\s*['"]([^'"]+)['"]/.exec(block);
        if (!famMatch || !ACTIVE_PORCELAIN_FAMILIES.has(famMatch[1])) continue;
        const rewritten = block.replace(/url\((['"]?)\.\/fonts\/([^)'"]+)\1\)/g, (_m, _q, file) => {
          const absPosix = path.join(astryxDir, 'fonts', file).replace(/\\/g, '/');
          return `url("${absPosix}")`;
        });
        keptBlocks.push(rewritten);
      }

      const withoutFullFonts = code.replace(
        /@import\s+['"]@mehan\/astryx\/fonts\.css['"]\s*;\r?\n?/,
        '',
      );
      return {
        code: `${withoutFullFonts}\n\n${keptBlocks.join('\n\n')}\n`,
        map: null,
      };
    },
  };
}

const VIRTUAL_ID = 'virtual:mehan-skills';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;

export function mehanSkillsPlugin(repoRoot = path.resolve(import.meta.dirname)): Plugin {
  return {
    name: 'mehan-skills-virtual-loader',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;
      const skillsDir = path.join(repoRoot, 'skills');
      if (fs.existsSync(skillsDir)) {
        for (const entry of fs.readdirSync(skillsDir, {withFileTypes: true})) {
          if (entry.isDirectory() && !entry.name.startsWith('.')) {
            const p = path.join(skillsDir, entry.name, 'SKILL.md');
            if (fs.existsSync(p)) this.addWatchFile(p);
          }
        }
      }
      const payload = loadSkillsVaultFromDisk(repoRoot);
      const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
      return `export const SKILLS_VAULT = ${safeJson};\nexport default SKILLS_VAULT;\n`;
    },
    configureServer(server) {
      const skillsDir = path.join(repoRoot, 'skills');
      server.watcher.add(skillsDir);
      server.watcher.on('all', (_event, filePath) => {
        if (filePath.includes(`${path.sep}skills${path.sep}`)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            server.ws.send({type: 'full-reload'});
          }
        }
      });
    },
  };
}
