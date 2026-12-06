#!/usr/bin/env node
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from '@playwright/test';

const rootDir = path.resolve(import.meta.dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const skillsDir = path.join(rootDir, 'skills');
const fontsDir = path.join(rootDir, 'node_modules', '@mehan', 'astryx', 'fonts');
fs.mkdirSync(assetsDir, {recursive: true});

function readFontDataUri(filename) {
  const full = path.join(fontsDir, filename);
  return `data:font/woff2;base64,${fs.readFileSync(full).toString('base64')}`;
}

const bricolageUri = readFontDataUri('bricolage-grotesque-latin-opsz-normal.woff2');
const figtreeUri = readFontDataUri('figtree-latin-wght-normal.woff2');
const geistMonoUri = readFontDataUri('geist-mono-latin-600-normal.woff2');

function listTrackedSkillSlugs() {
  if (fs.existsSync(path.join(rootDir, '.git'))) {
    try {
      const out = execFileSync('git', ['ls-files', '-z', '--cached', '--', 'skills/*/SKILL.md'], {
        cwd: rootDir,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        windowsHide: true,
      });
      const tracked = out
        .split('\0')
        .map(s => /^skills\/([^/]+)\/SKILL\.md$/.exec(s.replace(/\\/g, '/').trim())?.[1])
        .filter(slug => slug && !slug.startsWith('.') && fs.existsSync(path.join(skillsDir, slug, 'SKILL.md')));
      if (tracked.length > 0) return [...new Set(tracked)].sort();
    } catch {
      // Fallback below
    }
  }
  return fs
    .readdirSync(skillsDir, {withFileTypes: true})
    .filter(d => d.isDirectory() && !d.name.startsWith('.'))
    .map(d => d.name)
    .sort();
}

const skillSlugs = listTrackedSkillSlugs();

const shownSlugs = skillSlugs.slice(0, 3);
const extraCount = skillSlugs.length - shownSlugs.length;
const slugSummary =
  extraCount > 0 ? `${shownSlugs.join(' · ')} · +${extraCount} more` : shownSlugs.join(' · ');

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <defs>
    <style>
      @font-face { font-family: 'MehanDisplay'; src: url('${bricolageUri}') format('woff2'); font-weight: 200 800; font-style: normal; }
      @font-face { font-family: 'MehanBody'; src: url('${figtreeUri}') format('woff2'); font-weight: 300 900; font-style: normal; }
      @font-face { font-family: 'MehanMono'; src: url('${geistMonoUri}') format('woff2'); font-weight: 600; font-style: normal; }
    </style>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8fafc"/>
      <stop offset="0.55" stop-color="#eff6ff"/>
      <stop offset="1" stop-color="#eef2ff"/>
    </linearGradient>
    <linearGradient id="blu" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#60a5fa"/>
      <stop offset="0.5" stop-color="#2563eb"/>
      <stop offset="1" stop-color="#1d4ed8"/>
    </linearGradient>
    <linearGradient id="vio" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#a78bfa"/>
      <stop offset="1" stop-color="#6d28d9"/>
    </linearGradient>
    <linearGradient id="grn" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#34d399"/>
      <stop offset="1" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="slt" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#334155"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="36" y="34" width="1128" height="562" rx="32" fill="#ffffff" stroke="#dbeafe" stroke-width="2.5"/>

  <!-- Top Brand Pill & @alamehan Keycap -->
  <g transform="translate(76, 68)">
    <rect x="0" y="4" width="52" height="50" rx="14" fill="#1e40af"/>
    <rect x="0" y="0" width="52" height="50" rx="14" fill="url(#blu)"/>
    <path d="M15 36 V16 L26 27 L37 16 V36" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="37" cy="39" r="3.4" fill="#34d399"/>
    <text x="68" y="25" fill="#0f172a" font-family="'MehanDisplay', system-ui, sans-serif" font-size="22" font-weight="800">Mehan Skills</text>
    <text x="68" y="45" fill="#64748b" font-family="'MehanBody', system-ui, sans-serif" font-size="15" font-weight="600">Drop-In Playbooks for AI Assistants · @alamehan</text>
  </g>

  <rect x="920" y="74" width="204" height="38" rx="19" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
  <circle cx="942" cy="93" r="5" fill="#2563eb"/>
  <text x="1030" y="99" text-anchor="middle" fill="#1d4ed8" font-family="'MehanMono', monospace" font-size="13.5" font-weight="600">1 Skill = 1 SKILL.md</text>

  <!-- Main Headline -->
  <text x="76" y="192" fill="#0f172a" font-family="'MehanDisplay', system-ui, sans-serif" font-size="45" font-weight="800" letter-spacing="-0.025em">Production Craft &amp; Guardrails,</text>
  <text x="76" y="248" fill="#2563eb" font-family="'MehanDisplay', system-ui, sans-serif" font-size="45" font-weight="800" letter-spacing="-0.025em">Distilled into Drop-In SKILL.md Files.</text>
  <text x="76" y="296" fill="#475569" font-family="'MehanBody', system-ui, sans-serif" font-size="20.5" font-weight="500">Stop re-typing engineering rules in every new chat. Built on Mehan Design System.</text>

  <!-- 2.5D 3-Stage Vault Strip -->
  <rect x="76" y="334" width="1048" height="176" rx="22" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Stage 1: Prompt Roulette -->
  <g transform="translate(116, 362)">
    <rect x="0" y="6" width="248" height="114" rx="16" fill="#cbd5e1"/>
    <rect x="0" y="0" width="248" height="114" rx="16" fill="#ffffff" stroke="#fda4af" stroke-width="2"/>
    <circle cx="24" cy="26" r="6" fill="#f43f5e"/>
    <text x="40" y="31" fill="#be123c" font-family="'MehanMono', monospace" font-size="12.5" font-weight="600">WITHOUT SKILLS</text>
    <rect x="20" y="48" width="184" height="9" rx="4.5" fill="#e2e8f0"/>
    <rect x="20" y="66" width="152" height="9" rx="4.5" fill="#fecdd3"/>
    <text x="20" y="96" fill="#64748b" font-family="'MehanBody', system-ui, sans-serif" font-size="14" font-weight="600">750+ repetitive prompts</text>
  </g>

  <!-- Arrow 1 -->
  <path d="M 384 422 L 434 422" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="6 6" stroke-linecap="round"/>
  <path d="M 426 414 L 438 422 L 426 430" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Stage 2: Mehan Synthesis Crucible -->
  <g transform="translate(458, 362)">
    <rect x="0" y="6" width="284" height="114" rx="16" fill="#ddd6fe"/>
    <rect x="0" y="0" width="284" height="114" rx="16" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
    <rect x="20" y="18" width="40" height="40" rx="11" fill="url(#vio)"/>
    <polygon points="40,27 48,38 40,49 32,38" fill="#ffffff"/>
    <text x="72" y="36" fill="#0f172a" font-family="'MehanDisplay', system-ui, sans-serif" font-size="17" font-weight="800">Mehan Synthesis Forge</text>
    <text x="72" y="56" fill="#64748b" font-family="'MehanBody', system-ui, sans-serif" font-size="14" font-weight="600">Anti-bias · Clean-slate · Bilingual</text>
    <text x="20" y="94" fill="#5b21b6" font-family="'MehanMono', monospace" font-size="13" font-weight="600">${skillSlugs.length} Standalone Skills · Zero Deps</text>
  </g>

  <!-- Arrow 2 -->
  <path d="M 762 422 L 812 422" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="6 6" stroke-linecap="round"/>
  <path d="M 804 414 L 816 422 L 804 430" stroke="#059669" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Stage 3: Ready SKILL.md Vault -->
  <g transform="translate(836, 362)">
    <rect x="0" y="6" width="252" height="114" rx="16" fill="#1e40af"/>
    <rect x="0" y="0" width="252" height="114" rx="16" fill="url(#blu)"/>
    <rect x="18" y="18" width="164" height="32" rx="9" fill="url(#slt)"/>
    <text x="32" y="39" fill="#34d399" font-family="'MehanMono', monospace" font-size="14.5" font-weight="600">&gt;_ SKILL.md</text>
    <circle cx="214" cy="34" r="14" fill="url(#grn)" stroke="#ffffff" stroke-width="2"/>
    <polyline points="208,34 212.5,38.5 221,29.5" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="18" y="75" fill="#ffffff" font-family="'MehanDisplay', system-ui, sans-serif" font-size="15.5" font-weight="700">Auto-Discovered Globally</text>
    <text x="18" y="96" fill="#dbeafe" font-family="'MehanBody', system-ui, sans-serif" font-size="13.5" font-weight="600">Antigravity · Claude · Cursor · Codex</text>
  </g>

  <!-- Bottom URL & Skill Chips -->
  <text x="76" y="556" fill="#2563eb" font-family="'MehanMono', monospace" font-size="16" font-weight="600">alamehan.github.io/mehan-skills</text>
  <text x="1124" y="556" text-anchor="end" fill="#64748b" font-family="'MehanMono', monospace" font-size="14" font-weight="600">${slugSummary}</text>
</svg>
`;

const pngPath = path.join(assetsDir, 'og-cover.png');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: {width: 1200, height: 630},
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html><body style="margin:0;padding:0;overflow:hidden">${ogSvg}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path: pngPath, type: 'png'});
  const sizeKb = (fs.statSync(pngPath).size / 1024).toFixed(1);
  console.log(`Built assets/og-cover.png (${sizeKb} KB) across ${skillSlugs.length} skills.`);
} finally {
  await browser.close();
}
