import React, {useMemo, useState} from 'react';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  Collapsible,
  Grid,
  HStack,
  Heading,
  Stack,
  Text,
  TextInput,
} from '@astryxdesign/core';
import {Copy, Download, FileCode2, Link2, Play, RotateCcw} from 'lucide-react';
import type {ParsedSkillRecord} from 'virtual:mehan-skills';
import {resolveSkillShowcase} from '../data/skillShowcaseMeta';
import type {StudioLang, StudioTab} from '../studioState';

interface SkillsExplorerViewProps {
  lang: StudioLang;
  skills: ParsedSkillRecord[];
  selectedSlug: string;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onSelectSkill: (slug: string) => void;
  onCopySkill: (skill: ParsedSkillRecord) => void;
  onDownloadSkill: (skill: ParsedSkillRecord) => void;
  onShareLink: (tab: StudioTab, slug: string) => void;
  onNavigateSimulator: (slug: string) => void;
}

export function SkillsExplorerView({
  lang,
  skills,
  selectedSlug,
  searchInputRef,
  onSelectSkill,
  onCopySkill,
  onDownloadSkill,
  onShareLink,
  onNavigateSimulator,
}: SkillsExplorerViewProps) {
  const isId = lang === 'id';
  const [query, setQuery] = useState('');

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return skills;
    return skills.filter(s => {
      const meta = resolveSkillShowcase(s);
      return (
        s.slug.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        meta.summary[lang].toLowerCase().includes(q) ||
        s.headings.some(h => h.text.toLowerCase().includes(q))
      );
    });
  }, [skills, query, lang]);

  const activeSkill =
    filteredSkills.length === 0
      ? null
      : (filteredSkills.find(s => s.slug === selectedSlug) ?? filteredSkills[0]);

  const activeMeta = activeSkill ? resolveSkillShowcase(activeSkill) : null;

  let h2Counter = 0;

  return (
    <div className="cat-layout">
      {/* Left Sticky/Responsive Skill Rail */}
      <aside className="cat-sidebar" aria-label={isId ? 'Daftar skill' : 'Skill list'}>
        <div
          className="ms-sidebar-search"
          onKeyDown={e => {
            if (e.key === 'Escape' && query) {
              e.stopPropagation();
              setQuery('');
            }
          }}
        >
          <TextInput
            ref={searchInputRef}
            label={isId ? 'Cari skill atau bab (/)' : 'Search skill or section (/)'}
            placeholder={isId ? 'Ketik kata kunci...' : 'Type keyword...'}
            size="sm"
            value={query}
            onChange={setQuery}
          />
        </div>

        <nav className="cat-pillar-items" aria-label={isId ? 'Pilih skill' : 'Select skill'}>
          {filteredSkills.length === 0 ? (
            <div className="ms-empty-note" role="status">
              <Text color="secondary">
                {isId ? 'Tidak ada skill yang cocok.' : 'No matching skills found.'}
              </Text>
            </div>
          ) : (
            filteredSkills.map(s => {
              const isSelected = s.slug === activeSkill?.slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  aria-current={isSelected ? 'true' : undefined}
                  className={`ms-rail-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => onSelectSkill(s.slug)}
                >
                  <span className="ms-rail-name">{s.slug}</span>
                  <span className="studio-mono-pill">
                    {isId ? `${s.headings.length} bab` : `${s.headings.length} parts`}
                  </span>
                </button>
              );
            })
          )}
        </nav>
      </aside>

      {/* Right Skill Inspector (1:1 Honest Empty State vs. Active Skill) */}
      {!activeSkill || !activeMeta ? (
        <div className="ms-inspector-main">
          <Card>
            <Stack gap={3}>
              <Badge
                variant="warning"
                label={isId ? 'Pencarian Kosong' : 'No Search Match'}
              />
              <Heading level={3}>
                {isId
                  ? `Tidak ditemukan skill atau bab untuk "${query.trim()}"`
                  : `No skill or section matches "${query.trim()}"`}
              </Heading>
              <Text color="secondary">
                {isId
                  ? 'Coba kata kunci lain (misalnya "playbook", "readme", "impor", atau "rilis") atau tampilkan kembali seluruh daftar skill.'
                  : 'Try a broader keyword (such as "playbook", "readme", "imports", or "release") or clear the filter to view all skills.'}
              </Text>
              <HStack gap={2}>
                <Button
                  variant="secondary"
                  size="sm"
                  label={isId ? 'Reset Pencarian' : 'Clear Search'}
                  icon={<RotateCcw size={14} />}
                  onClick={() => setQuery('')}
                />
              </HStack>
            </Stack>
          </Card>
        </div>
      ) : (
        <div className="ms-inspector-main">
          <Stack gap={4}>
            <Card>
              <Stack gap={3}>
                <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Badge variant={activeMeta.badgeVariant} label={activeMeta.category[lang]} />
                    <span className="studio-mono-pill">{`skills/${activeSkill.slug}/SKILL.md`}</span>
                  </HStack>

                  <Button
                    variant="ghost"
                    size="sm"
                    label={isId ? 'Salin Tautan Skill' : 'Copy Share Link'}
                    icon={<Link2 size={14} />}
                    onClick={() => onShareLink('skills', activeSkill.slug)}
                  />
                </HStack>

                <Heading level={2}>{activeMeta.shortTitle[lang]}</Heading>
                <Text color="secondary">{activeMeta.summary[lang]}</Text>

                <div className="ms-when-box">
                  <strong className="ms-when-label">
                    {isId ? 'Kapan Dipakai:' : 'When to Activate:'}
                  </strong>
                  <span>{activeMeta.whenToUse[lang]}</span>
                </div>

                <HStack gap={2} wrap="wrap" vAlign="center">
                  <Button
                    variant="primary"
                    label={isId ? 'Salin Isi SKILL.md' : 'Copy Full SKILL.md'}
                    icon={<Copy size={15} />}
                    onClick={() => onCopySkill(activeSkill)}
                  />
                  <Button
                    variant="secondary"
                    label={isId ? 'Unduh SKILL.md' : 'Download SKILL.md'}
                    icon={<Download size={15} />}
                    onClick={() => onDownloadSkill(activeSkill)}
                  />
                  <Button
                    variant="secondary"
                    label={isId ? 'Lihat Simulasi Before/After' : 'Open in Simulator'}
                    icon={<Play size={15} />}
                    onClick={() => onNavigateSimulator(activeSkill.slug)}
                  />
                </HStack>
              </Stack>
            </Card>

            {/* Core Pillars Grid */}
            <Card>
              <Stack gap={3}>
                <Heading level={3}>{activeMeta.pillarsTitle[lang]}</Heading>
                <Grid columns={{minWidth: 230, max: 2, repeat: 'fit'}} gap={3}>
                  {activeMeta.pillars.map(p => (
                    <div key={p.code} className="mh-iter-card">
                      <div className="mh-iter-top">
                        <span className="mh-iter-num">{p.code}</span>
                        <h4 className="mh-iter-title">{p.title[lang]}</h4>
                      </div>
                      <p className="mh-iter-desc">{p.desc[lang]}</p>
                    </div>
                  ))}
                </Grid>
              </Stack>
            </Card>

            {/* Plain-Language Section Map + Progressive Raw Markdown Drawer */}
            <Card>
              <Stack gap={3}>
                <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                  <HStack gap={2} vAlign="center">
                    <FileCode2 size={17} aria-hidden="true" />
                    <Heading level={3}>
                      {isId
                        ? `Isi & Struktur Pembahasan (${activeSkill.headings.length} Bagian)`
                        : `What's Inside (${activeSkill.headings.length} Sections)`}
                    </Heading>
                  </HStack>
                  <Badge
                    variant="neutral"
                    label={isId ? 'Peta isi otomatis' : 'Section map'}
                  />
                </HStack>

                <div className="ms-outline-grid">
                  {activeSkill.headings.map((h, i) => {
                    if (h.level === 2) h2Counter += 1;
                    const marker =
                      h.level === 2 ? String(h2Counter).padStart(2, '0') : '↳';
                    return (
                      <div
                        key={`${h.id}-${i}`}
                        className={`ms-outline-item is-h${h.level}`}
                      >
                        <span className="studio-mono-pill">{marker}</span>
                        <span>
                          {isId && activeMeta.outlineId[i] ? activeMeta.outlineId[i] : h.text}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <Collapsible
                  defaultIsOpen={false}
                  trigger={
                    isId
                      ? `Buka Teks Asli Lengkap (${activeSkill.slug}/SKILL.md · ${activeSkill.lineCount} baris)`
                      : `Inspect Full Raw Source (${activeSkill.slug}/SKILL.md · ${activeSkill.lineCount} lines)`
                  }
                >
                  <div className="mh-quickstart-body">
                    <CodeBlock
                      language="markdown"
                      code={activeSkill.markdown}
                      maxHeight={420}
                      hasCopyButton
                    />
                  </div>
                </Collapsible>
              </Stack>
            </Card>
          </Stack>
        </div>
      )}
    </div>
  );
}
