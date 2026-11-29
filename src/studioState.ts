export type StudioLang = 'id' | 'en';
export type StudioTab = 'overview' | 'skills' | 'simulator' | 'setup';
export type StudioInfoTab = 'overview' | 'lineage' | 'privacy' | 'shortcuts' | 'about';

export interface StudioRoute {
  tab: StudioTab;
  skillSlug?: string;
}

const STORAGE_KEY = 'mehan-skills-studio-v1';
const VALID_TABS = new Set<StudioTab>(['overview', 'skills', 'simulator', 'setup']);

export function loadPersistedStudioPrefs(): {lang: StudioLang; mode: 'light' | 'dark'} {
  if (typeof window === 'undefined') {
    return {lang: 'id', mode: 'light'};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as {lang?: string; mode?: string}) : null;
    const lang: StudioLang = parsed?.lang === 'en' ? 'en' : 'id';
    const mode: 'light' | 'dark' =
      parsed?.mode === 'dark' || parsed?.mode === 'light'
        ? parsed.mode
        : window.matchMedia?.('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    return {lang, mode};
  } catch {
    return {lang: 'id', mode: 'light'};
  }
}

export function savePersistedStudioPrefs(prefs: {lang: StudioLang; mode: 'light' | 'dark'}): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors on restricted file:// environments
  }
}

export function parseStudioHash(hashStr: string, validSlugs: readonly string[]): StudioRoute {
  const cleaned = hashStr.replace(/^#\/?/, '').trim();
  if (!cleaned) return {tab: 'overview'};
  const [rawTab, rawSlug] = cleaned.split('/');
  const tab = VALID_TABS.has(rawTab as StudioTab) ? (rawTab as StudioTab) : 'overview';
  const skillSlug = rawSlug && validSlugs.includes(rawSlug) ? rawSlug : undefined;
  return {tab, skillSlug};
}

export function formatStudioHash(tab: StudioTab, skillSlug?: string): string {
  if (tab === 'overview') return '#overview';
  if ((tab === 'skills' || tab === 'simulator') && skillSlug) {
    return `#${tab}/${skillSlug}`;
  }
  return `#${tab}`;
}

export function buildShareUrl(tab: StudioTab, skillSlug?: string): string {
  const hash = formatStudioHash(tab, skillSlug);
  if (typeof window === 'undefined') {
    return `https://alamehan.github.io/mehan-skills/${hash}`;
  }
  if (window.location.protocol === 'file:') {
    return `https://alamehan.github.io/mehan-skills/${hash}`;
  }
  const base = window.location.href.split('#')[0];
  return `${base}${hash}`;
}

export function buildAgentInstallPrompt(lang: StudioLang): string {
  if (lang === 'id') {
    return [
      'Tolong pasang koleksi Mehan Skills secara global di perangkatku:',
      '1. Clone https://github.com/alamehan/mehan-skills.git (jika belum ada).',
      '2. Tautkan folder ./skills ke folder skill global asisten AI ini menggunakan directory junction di Windows PowerShell (tanpa hak admin) atau symlink di macOS/Linux:',
      '   - Antigravity / Gemini: ~/.gemini/config/skills',
      '   - Claude Code: ~/.claude/skills',
      '   - Cursor: ~/.cursor/skills',
      '3. Pastikan seluruh folder skill memiliki SKILL.md dan siap aktif otomatis.',
    ].join('\n');
  }
  return [
    'Please install the Mehan Skills collection globally on my machine:',
    '1. Clone https://github.com/alamehan/mehan-skills.git (if not already cloned).',
    '2. Link ./skills into this AI assistant’s global skills folder using a directory junction on Windows PowerShell (no admin needed) or a symlink on macOS/Linux:',
    '   - Antigravity / Gemini: ~/.gemini/config/skills',
    '   - Claude Code: ~/.claude/skills',
    '   - Cursor: ~/.cursor/skills',
    '3. Confirm every skill folder contains its SKILL.md and is ready for global auto-discovery.',
  ].join('\n');
}

export const CLI_SETUP_POWERSHELL = `# Windows PowerShell (no Administrator rights required)
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — or swap path to ~/.claude/skills (Claude Code) / ~/.cursor/skills (Cursor)
New-Item -ItemType Directory -Force -Path "$HOME\\.gemini\\config" | Out-Null
New-Item -ItemType Junction -Path "$HOME\\.gemini\\config\\skills" -Target "$PWD\\skills"`;

export const CLI_SETUP_POSIX = `# macOS / Linux
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — or swap path to ~/.claude/skills (Claude Code) / ~/.cursor/skills (Cursor)
mkdir -p "$HOME/.gemini/config"
ln -sfn "$PWD/skills" "$HOME/.gemini/config/skills"`;
