import React, {useState} from 'react';
import {
  Badge,
  Button,
  Card,
  Grid,
  HStack,
  Heading,
  SegmentedControl,
  SegmentedControlItem,
  Stack,
  Text,
} from '@astryxdesign/core';
import type {ResolvedMehanDna} from '@mehan/astryx/dna';
import {Copy, Eye, Heart, Play, Sparkles, Terminal} from 'lucide-react';
import type {ParsedSkillRecord} from 'virtual:mehan-skills';
import {resolveSkillShowcase} from '../data/skillShowcaseMeta';
import type {StudioInfoTab, StudioLang, StudioTab} from '../studioState';
import {VaultDistillManifesto} from './VaultDistillManifesto';

interface OverviewViewProps {
  lang: StudioLang;
  mode: 'light' | 'dark';
  dna: ResolvedMehanDna;
  skills: ParsedSkillRecord[];
  totalHeadings: number;
  onNavigate: (tab: StudioTab, skillSlug?: string) => void;
  onCopySkill: (skill: ParsedSkillRecord) => void;
  onOpenInfo: (tab: StudioInfoTab) => void;
}

export function OverviewView({
  lang,
  mode,
  dna,
  skills,
  totalHeadings,
  onNavigate,
  onCopySkill,
  onOpenInfo,
}: OverviewViewProps) {
  const isId = lang === 'id';
  const [previewMode, setPreviewMode] = useState<'after' | 'before'>('after');
  const [previewSlug, setPreviewSlug] = useState<string>(skills[0]?.slug ?? 'alamehan-playbook');

  const activePreviewSkill = skills.find(s => s.slug === previewSlug) ?? skills[0];
  const activeMeta = activePreviewSkill ? resolveSkillShowcase(activePreviewSkill) : null;
  const activeScenario = activeMeta?.scenarios[0];

  return (
    <div className="mh-overview-column">
      <Stack gap={6}>
        {/* BEAT 1: CALM EDITORIAL HERO + LIVE INTERACTIVE MINI STAGE */}
        <section className="studio-hero">
          <Grid columns={{minWidth: 300, max: 2, repeat: 'fit'}} gap={6} align="center">
            <Stack gap={3}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Badge
                  variant="info"
                  label={
                    isId
                      ? 'Panduan Kerja Siap Pakai untuk AI'
                      : 'Drop-In Playbooks for AI Assistants'
                  }
                />
                <Badge
                  variant="success"
                  label={
                    isId
                      ? `${skills.length} Skill Mandiri · Tanpa Dependensi`
                      : `${skills.length} Standalone Skills · Zero Dependencies`
                  }
                />
              </HStack>

              <Heading level={1}>
                {isId
                  ? 'Berhenti mengetik instruksi panjang berulang — cukup panggil skill-nya, AI langsung paham standar kerja.'
                  : 'Stop re-typing long engineering rules — invoke one skill, and your AI follows production standards.'}
              </Heading>

              <Text color="secondary">
                {isId
                  ? 'Kumpulan file SKILL.md siap pakai yang memandu asisten AI menguji ide secara jujur tanpa menjilat, membangun fitur mengikuti Design System resmi, merapikan folder kusut tanpa merusak build, hingga menyusun cerita produk 20 detik dan README dua bahasa yang jernih.'
                  : 'Ready-to-use SKILL.md files that guide your AI assistant to challenge ideas honestly, build through official Design Systems, untangle messy repos without breaking builds, and craft 20-second product stories & welcoming bilingual READMEs.'}
              </Text>

              <HStack gap={2} wrap="wrap" vAlign="center">
                <Button
                  variant="primary"
                  label={isId ? 'Coba Simulasi Before vs. After' : 'Try Before vs. After Simulator'}
                  icon={<Play size={15} />}
                  onClick={() => onNavigate('simulator', skills[0]?.slug)}
                />
                <Button
                  variant="secondary"
                  label={isId ? 'Lihat Isi Koleksi Skill' : 'Browse All Skills'}
                  onClick={() => onNavigate('skills', skills[0]?.slug)}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  label={isId ? 'Cara Pasang 10 Detik' : '10-Second Setup'}
                  icon={<Sparkles size={14} />}
                  onClick={() => onNavigate('setup')}
                />
              </HStack>

              <div>
                <button
                  type="button"
                  className="mh-author-pill"
                  onClick={() => onOpenInfo('about')}
                >
                  <Heart size={12} aria-hidden="true" />
                  <span>
                    {isId
                      ? 'Oleh Raihan Allaam (@alamehan) · Cerita, silsilah & arsitektur'
                      : 'By Raihan Allaam (@alamehan) · Story, lineage & architecture'}
                  </span>
                </button>
              </div>
            </Stack>

            {/* Right: Live Interactive Mini Before/After Stage */}
            <div className="mh-hero-stage">
              <div className="mh-hero-stage-hud">
                <span className="mh-hero-stage-pill">
                  <i aria-hidden="true" />
                  {isId ? 'Pratinjau Langsung' : 'Live Skill Preview'}
                </span>
                <span className="mh-hero-stage-meta">1 Skill = 1 SKILL.md</span>
              </div>

              <div
                className="mh-hero-shot-frame"
                style={{
                  borderRadius: '16px',
                  backgroundImage:
                    mode === 'dark'
                      ? 'linear-gradient(145deg, rgba(37,99,235,0.22), rgba(15,23,42,0.55))'
                      : 'linear-gradient(145deg, rgba(219,234,254,0.85), rgba(238,242,255,0.9))',
                  boxShadow: `0 3px 0 ${dna.accent.buttonLip}, 0 14px 26px -10px rgba(15, 23, 42, 0.22)`,
                }}
              >
                <div className="mh-hero-shot-window" style={{borderRadius: '12px'}}>
                  <div className="mh-hero-window-bar">
                    <div className="mh-hero-window-left">
                      <div className="mh-hero-window-dots" aria-hidden="true">
                        <span style={{backgroundColor: '#f43f5e'}} />
                        <span style={{backgroundColor: '#f59e0b'}} />
                        <span style={{backgroundColor: '#10b981'}} />
                      </div>
                      <span className="mh-hero-window-title">
                        {activePreviewSkill?.slug ?? 'mehan-skills'}
                      </span>
                    </div>
                    <span className="mh-hero-window-badge">
                      <Badge
                        variant={previewMode === 'after' ? 'success' : 'warning'}
                        label={
                          previewMode === 'after'
                            ? activeScenario?.afterTurns[lang] ?? '1 SKILL.md'
                            : activeScenario?.beforeTurns[lang] ?? 'Prompt Roulette'
                        }
                      />
                    </span>
                  </div>

                  <Stack gap={2}>
                    <div className="mh-seg-scroll">
                      <SegmentedControl
                        label={isId ? 'Mode perbandingan' : 'Comparison mode'}
                        size="sm"
                        value={previewMode}
                        onChange={val => setPreviewMode(val as 'after' | 'before')}
                      >
                        <SegmentedControlItem
                          value="after"
                          label={isId ? 'Dengan Mehan Skills' : 'With Mehan Skills'}
                        />
                        <SegmentedControlItem
                          value="before"
                          label={isId ? 'Tanpa Skill' : 'Without Skill'}
                        />
                      </SegmentedControl>
                    </div>

                    <div className="mh-hero-vibes" role="group" aria-label={isId ? 'Pilih skill' : 'Select skill'}>
                      {skills.map(s => (
                        <button
                          key={s.slug}
                          type="button"
                          className={`mh-vibe-chip ${s.slug === activePreviewSkill?.slug ? 'is-active' : ''}`}
                          onClick={() => setPreviewSlug(s.slug)}
                        >
                          <Terminal size={11} aria-hidden="true" />
                          <span>{s.slug.replace(/^alamehan-/, '')}</span>
                        </button>
                      ))}
                    </div>

                    {activeScenario && (
                      <div
                        className={`ms-mini-preview-box ${previewMode === 'after' ? 'is-good' : 'is-bad'}`}
                      >
                        <div className="ms-mini-cmd">
                          {previewMode === 'after'
                            ? `> ${activeScenario.after[0]?.text[lang] ?? ''}`
                            : activeScenario.before[0]?.text[lang] ?? ''}
                        </div>
                        <div className="ms-mini-out">
                          {previewMode === 'after'
                            ? activeScenario.after[activeScenario.after.length - 1]?.text[lang]
                            : activeScenario.before[activeScenario.before.length - 1]?.text[lang]}
                        </div>
                      </div>
                    )}
                  </Stack>
                </div>
              </div>
            </div>
          </Grid>
        </section>

        {/* BEAT 2: 2.5D VAULT DISTILLATION DIORAMA & SPINE */}
        <Card>
          <VaultDistillManifesto
            lang={lang}
            dna={dna}
            mode={mode}
            skillCount={skills.length}
            totalHeadings={totalHeadings}
            onNavigateTab={tab => onNavigate(tab, skills[0]?.slug)}
            onOpenStory={() => onOpenInfo('lineage')}
          />
        </Card>

        {/* BEAT 3: EQUALIZED ALL-SKILLS CATALOG GRID (1..N AUTO-DISCOVERED) */}
        <section aria-labelledby="vault-catalog-heading">
          <Stack gap={4}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Stack gap={1}>
                <Heading level={2} id="vault-catalog-heading">
                  {isId
                    ? 'Daftar Lengkap Skill Siap Pakai'
                    : 'All Ready-to-Use Skills'}
                </Heading>
                <Text color="secondary">
                  {isId
                    ? 'Setiap skill cukup 1 file SKILL.md mandiri — bisa dipasang global sekali atau dilampirkan langsung ke chat AI mana pun.'
                    : 'Every skill is a single self-contained SKILL.md file — install globally once or attach directly into any AI chat.'}
                </Text>
              </Stack>
              <Badge
                variant="neutral"
                label="1 Skill = 1 SKILL.md"
              />
            </HStack>

            <Grid columns={{minWidth: 280, max: 3, repeat: 'fit'}} gap={4}>
              {skills.map(skill => {
                const meta = resolveSkillShowcase(skill);
                return (
                  <Card key={skill.slug}>
                    <div className="ms-vault-card-inner">
                      <Stack gap={2}>
                        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                          <Badge variant={meta.badgeVariant} label={meta.category[lang]} />
                          <span className="studio-mono-pill">
                            {isId
                              ? `${skill.headings.length} bagian`
                              : `${skill.headings.length} sections`}
                          </span>
                        </HStack>

                        <Heading level={3}>{skill.slug}</Heading>
                        <Text color="secondary">{meta.summary[lang]}</Text>
                      </Stack>

                      <div className="ms-vault-card-foot">
                        <div className="ms-trigger-row">
                          <span className="ms-trigger-lbl">
                            {isId ? 'Pemicu:' : 'Trigger:'}
                          </span>
                          <code className="ms-code-chip">{meta.triggerExample}</code>
                        </div>

                        <HStack gap={2} wrap="wrap">
                          <Button
                            variant="primary"
                            size="sm"
                            label={isId ? 'Salin SKILL.md' : 'Copy SKILL.md'}
                            icon={<Copy size={13} />}
                            onClick={() => onCopySkill(skill)}
                          />
                          <Button
                            variant="secondary"
                            size="sm"
                            label={isId ? 'Simulasi' : 'Simulate'}
                            icon={<Play size={13} />}
                            onClick={() => onNavigate('simulator', skill.slug)}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            label={isId ? 'Bedah Isi' : 'Inspect'}
                            icon={<Eye size={13} />}
                            onClick={() => onNavigate('skills', skill.slug)}
                          />
                        </HStack>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </Grid>
          </Stack>
        </section>
      </Stack>
    </div>
  );
}
