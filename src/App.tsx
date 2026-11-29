import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Badge,
  Button,
  IconButton,
  MoreMenu,
  SegmentedControl,
  SegmentedControlItem,
  Tab,
  TabList,
  useToast,
} from '@astryxdesign/core';
import {
  ShortcutSheet,
  copyTextSafe,
  downloadBlob,
  resolveMehanDna,
  useMehanShortcuts,
} from '@mehan/astryx';
import {
  ExternalLink,
  Info,
  Keyboard,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import {SKILLS_VAULT, type ParsedSkillRecord} from 'virtual:mehan-skills';
import {MehanProvider} from './MehanProvider';
import {MehanSkillsMark} from './components/MehanSkillsMark';
import {StudioInfoDialog} from './components/StudioInfoDialog';
import {
  buildAgentInstallPrompt,
  buildShareUrl,
  formatStudioHash,
  loadPersistedStudioPrefs,
  parseStudioHash,
  savePersistedStudioPrefs,
  type StudioInfoTab,
  type StudioLang,
  type StudioTab,
} from './studioState';
import {OverviewView} from './views/OverviewView';
import {SetupView} from './views/SetupView';
import {SimulatorView} from './views/SimulatorView';
import {SkillsExplorerView} from './views/SkillsExplorerView';

interface StudioShellProps {
  lang: StudioLang;
  setLang: React.Dispatch<React.SetStateAction<StudioLang>>;
  mode: 'light' | 'dark';
  setMode: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
}

function StudioShell({lang, setLang, mode, setMode}: StudioShellProps) {
  const isId = lang === 'id';
  const showToast = useToast();
  const skills = SKILLS_VAULT.skills;
  const validSlugs = useMemo(() => skills.map(s => s.slug), [skills]);

  const initialRoute = useMemo(
    () =>
      parseStudioHash(
        typeof window !== 'undefined' ? window.location.hash : '',
        validSlugs,
      ),
    [validSlugs],
  );

  const [activeTab, setActiveTab] = useState<StudioTab>(initialRoute.tab);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialRoute.skillSlug ?? skills[0]?.slug ?? 'alamehan-playbook',
  );
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoTab, setInfoTab] = useState<StudioInfoTab>('overview');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const dna = useMemo(
    () =>
      resolveMehanDna({
        name: 'mehan-porcelain',
        atmosphere: 'porcelain',
        accent: 'blueberry',
      }),
    [],
  );

  const navigateRoute = useCallback(
    (nextTab: StudioTab, nextSlug?: string) => {
      const resolvedSlug =
        nextSlug && validSlugs.includes(nextSlug) ? nextSlug : selectedSlug;
      setActiveTab(nextTab);
      if (nextSlug && validSlugs.includes(nextSlug)) {
        setSelectedSlug(nextSlug);
      }
      if (typeof window !== 'undefined') {
        const nextHash = formatStudioHash(nextTab, resolvedSlug);
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
        window.scrollTo(0, 0);
      }
    },
    [selectedSlug, validSlugs],
  );

  const selectSkillInPlace = useCallback(
    (nextSlug: string) => {
      if (!validSlugs.includes(nextSlug)) return;
      setSelectedSlug(nextSlug);
      if (typeof window !== 'undefined' && (activeTab === 'skills' || activeTab === 'simulator')) {
        const nextHash = formatStudioHash(activeTab, nextSlug);
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
        if (activeTab === 'skills') {
          window.scrollTo({top: 0, behavior: 'instant'});
        }
      }
    },
    [activeTab, validSlugs],
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseStudioHash(window.location.hash, validSlugs);
      setActiveTab(prev => {
        if (prev !== parsed.tab) {
          window.scrollTo({top: 0, behavior: 'instant'});
        }
        return parsed.tab;
      });
      if (parsed.skillSlug) {
        setSelectedSlug(parsed.skillSlug);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [validSlugs]);

  const handleCopyText = useCallback(
    async (text: string, toastBody: string) => {
      await copyTextSafe(text);
      showToast({type: 'info', body: toastBody});
    },
    [showToast],
  );

  const handleCopySkill = useCallback(
    async (skill: ParsedSkillRecord) => {
      await copyTextSafe(skill.markdown);
      showToast({
        type: 'info',
        body: isId
          ? `Isi ${skill.slug}/SKILL.md berhasil disalin.`
          : `Copied ${skill.slug}/SKILL.md to clipboard.`,
      });
    },
    [isId, showToast],
  );

  const handleDownloadSkill = useCallback(
    (skill: ParsedSkillRecord) => {
      const filename = `${skill.slug}-SKILL.md`;
      const blob = new Blob([skill.markdown], {type: 'text/markdown;charset=utf-8'});
      downloadBlob(filename, blob);
      showToast({
        type: 'info',
        body: isId ? `${filename} berhasil diunduh.` : `Downloaded ${filename}.`,
      });
    },
    [isId, showToast],
  );

  const handleShareLink = useCallback(
    async (tab: StudioTab, slug: string) => {
      const url = buildShareUrl(tab, slug);
      await copyTextSafe(url);
      showToast({
        type: 'info',
        body: isId
          ? `Tautan langsung (${slug}) disalin.`
          : `Copied direct share link (${slug}).`,
      });
    },
    [isId, showToast],
  );

  const handleCopySetupPrompt = useCallback(async () => {
    await copyTextSafe(buildAgentInstallPrompt(lang));
    showToast({
      type: 'info',
      body: isId
        ? 'Prompt pasang semua skill disalin — tempel ke asisten AI-mu!'
        : 'Copied 1-paste setup prompt — paste into your AI assistant!',
    });
  }, [isId, lang, showToast]);

  const openInfoModal = useCallback((targetTab: StudioInfoTab = 'overview') => {
    setInfoTab(targetTab);
    setInfoOpen(true);
  }, []);

  useMehanShortcuts([
    {
      keys: '?',
      label: isId ? 'Buka daftar pintasan keyboard' : 'Open keyboard shortcuts sheet',
      group: isId ? 'Umum' : 'General',
      onPress: () => setShortcutsOpen(prev => !prev),
    },
    {
      keys: '/',
      label: isId ? 'Cari skill di Koleksi Skill' : 'Search skills in Skills tab',
      group: isId ? 'Navigasi' : 'Navigation',
      onPress: () => {
        navigateRoute('skills', selectedSlug);
        window.setTimeout(() => searchInputRef.current?.focus(), 40);
      },
    },
    {
      keys: '1',
      label: isId ? 'Buka tab Beranda' : 'Switch to Overview tab',
      group: isId ? 'Navigasi' : 'Navigation',
      onPress: () => navigateRoute('overview'),
    },
    {
      keys: '2',
      label: isId ? 'Buka tab Koleksi Skill' : 'Switch to Skills tab',
      group: isId ? 'Navigasi' : 'Navigation',
      onPress: () => navigateRoute('skills', selectedSlug),
    },
    {
      keys: '3',
      label: isId ? 'Buka tab Simulasi' : 'Switch to Simulator tab',
      group: isId ? 'Navigasi' : 'Navigation',
      onPress: () => navigateRoute('simulator', selectedSlug),
    },
    {
      keys: '4',
      label: isId ? 'Buka tab Cara Pakai' : 'Switch to Setup tab',
      group: isId ? 'Navigasi' : 'Navigation',
      onPress: () => navigateRoute('setup'),
    },
  ]);

  return (
    <div className="studio-shell">
      <header className="studio-topbar">
        <div className="studio-topbar-inner">
          <div className="studio-brand">
            <button
              type="button"
              className="studio-brand-btn"
              onClick={() => navigateRoute('overview')}
            >
              <MehanSkillsMark size={32} />
              <span className="studio-wordmark">Mehan Skills</span>
            </button>
            <span className="studio-version-badge">
              <Badge
                variant="neutral"
                label={isId ? `${skills.length} skill` : `${skills.length} skills`}
              />
            </span>
          </div>

          <nav className="studio-topnav" aria-label="Mehan Skills Studio navigation">
            <TabList
              role="tablist"
              aria-label={isId ? 'Bagian Mehan Skills Studio' : 'Mehan Skills Studio sections'}
              value={activeTab}
              onChange={val => navigateRoute(val as StudioTab, selectedSlug)}
              overflow="auto"
            >
              <Tab value="overview" label={isId ? 'Beranda' : 'Overview'} />
              <Tab value="skills" label={isId ? 'Koleksi Skill' : 'Skills'} />
              <Tab value="simulator" label={isId ? 'Simulasi' : 'Simulator'} />
              <Tab value="setup" label={isId ? 'Cara Pakai' : 'Setup'} />
            </TabList>
          </nav>

          {/* Desktop Action Cluster */}
          <div className="studio-actions-cluster studio-actions-desktop">
            <SegmentedControl
              label="Language"
              size="sm"
              value={lang}
              onChange={val => setLang(val as StudioLang)}
            >
              <SegmentedControlItem value="id" label="ID" />
              <SegmentedControlItem value="en" label="EN" />
            </SegmentedControl>

            <IconButton
              variant="ghost"
              size="sm"
              label={isId ? 'Tentang & Panduan' : 'About & Guide'}
              icon={<Info size={15} />}
              onClick={() => openInfoModal('overview')}
            />

            <IconButton
              variant="ghost"
              size="sm"
              label={isId ? 'Pintasan keyboard' : 'Keyboard shortcuts'}
              icon={<Keyboard size={15} />}
              onClick={() => setShortcutsOpen(true)}
            />

            <IconButton
              variant="secondary"
              size="sm"
              label={mode === 'light' ? (isId ? 'Mode gelap' : 'Dark mode') : isId ? 'Mode terang' : 'Light mode'}
              icon={mode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              onClick={() => setMode(prev => (prev === 'light' ? 'dark' : 'light'))}
            />

            <Button
              variant="primary"
              size="sm"
              label={isId ? 'Salin Prompt Pasang' : 'Copy Setup Prompt'}
              icon={<Sparkles size={14} />}
              onClick={() => void handleCopySetupPrompt()}
            />
          </div>

          {/* Mobile Action Cluster (Official @astryxdesign/core MoreMenu) */}
          <div className="studio-actions-cluster studio-actions-mobile">
            <IconButton
              variant="secondary"
              size="sm"
              label={mode === 'light' ? (isId ? 'Mode gelap' : 'Dark mode') : isId ? 'Mode terang' : 'Light mode'}
              icon={mode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              onClick={() => setMode(prev => (prev === 'light' ? 'dark' : 'light'))}
            />

            <MoreMenu
              size="sm"
              variant="ghost"
              alignment="end"
              presentation="popover"
              label={isId ? 'Opsi lainnya' : 'More options'}
              items={[
                {
                  id: 'lang',
                  label: isId ? 'Switch to English (EN)' : 'Ganti ke Bahasa Indonesia (ID)',
                  onClick: () => setLang(isId ? 'en' : 'id'),
                },
                {
                  id: 'info',
                  label: isId ? 'Tentang & Panduan' : 'About & Guide',
                  onClick: () => openInfoModal('overview'),
                },
                {type: 'divider'},
                {
                  id: 'github',
                  label: 'GitHub · mehan-skills ↗',
                  href: 'https://github.com/alamehan/mehan-skills',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
              ]}
            />

            <Button
              variant="primary"
              size="sm"
              label={isId ? 'Pasang' : 'Install'}
              icon={<Sparkles size={14} />}
              onClick={() => void handleCopySetupPrompt()}
            />
          </div>
        </div>
      </header>

      <main className="studio-main">
        {activeTab === 'overview' && (
          <OverviewView
            lang={lang}
            mode={mode}
            dna={dna}
            skills={skills}
            totalHeadings={SKILLS_VAULT.totalHeadings}
            onNavigate={navigateRoute}
            onCopySkill={skill => void handleCopySkill(skill)}
            onOpenInfo={openInfoModal}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsExplorerView
            lang={lang}
            skills={skills}
            selectedSlug={selectedSlug}
            searchInputRef={searchInputRef}
            onSelectSkill={selectSkillInPlace}
            onCopySkill={skill => void handleCopySkill(skill)}
            onDownloadSkill={handleDownloadSkill}
            onShareLink={(tab, slug) => void handleShareLink(tab, slug)}
            onNavigateSimulator={slug => navigateRoute('simulator', slug)}
          />
        )}

        {activeTab === 'simulator' && (
          <SimulatorView
            lang={lang}
            skills={skills}
            selectedSlug={selectedSlug}
            onSelectSkill={selectSkillInPlace}
            onShareLink={(tab, slug) => void handleShareLink(tab, slug)}
          />
        )}

        {activeTab === 'setup' && (
          <SetupView
            lang={lang}
            skills={skills}
            onCopyText={(txt, msg) => void handleCopyText(txt, msg)}
            onCopySkill={skill => void handleCopySkill(skill)}
            onDownloadSkill={handleDownloadSkill}
          />
        )}
      </main>

      <footer className="studio-footer">
        <span>
          {isId
            ? 'Dirancang & ditempa oleh M. Raihan Rafiiful Allaam (@alamehan) di atas '
            : 'Designed & forged by M. Raihan Rafiiful Allaam (@alamehan) atop '}
        </span>
        <a
          className="mh-inline-ext-link"
          href="https://alamehan.github.io/mehan-design-system/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Mehan Design System</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
        <span> · </span>
        <a
          className="mh-inline-ext-link"
          href="https://github.com/alamehan/mehan-skills"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </footer>

      <StudioInfoDialog
        isOpen={infoOpen}
        onOpenChange={setInfoOpen}
        tab={infoTab}
        onTabChange={setInfoTab}
        lang={lang}
        skillCount={skills.length}
        totalHeadings={SKILLS_VAULT.totalHeadings}
      />

      <ShortcutSheet
        isOpen={shortcutsOpen}
        onOpenChange={setShortcutsOpen}
        title={isId ? 'Pintasan keyboard Studio' : 'Studio keyboard shortcuts'}
        searchPlaceholder={isId ? 'Saring pintasan…' : 'Filter shortcuts…'}
      />
    </div>
  );
}

export function App() {
  const initial = useMemo(() => loadPersistedStudioPrefs(), []);
  const [lang, setLang] = useState<StudioLang>(initial.lang);
  const [mode, setMode] = useState<'light' | 'dark'>(initial.mode);

  useEffect(() => {
    savePersistedStudioPrefs({lang, mode});
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }, [lang, mode]);

  return (
    <MehanProvider mode={mode}>
      <StudioShell lang={lang} setLang={setLang} mode={mode} setMode={setMode} />
    </MehanProvider>
  );
}
