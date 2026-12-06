import React, {useEffect, useRef, useState} from 'react';
import {
  Badge,
  Button,
  Card,
  Dialog,
  DialogHeader,
  Grid,
  HStack,
  Heading,
  Layout,
  LayoutContent,
  SegmentedControl,
  SegmentedControlItem,
  Stack,
  Text,
} from '@astryxdesign/core';
import {ExternalLink, Link2, Maximize2, RotateCcw} from 'lucide-react';
import type {ParsedSkillRecord} from 'virtual:mehan-skills';
import {
  resolveSkillShowcase,
  type SimulatorScenario,
} from '../data/skillShowcaseMeta';
import type {StudioLang, StudioTab} from '../studioState';

interface SimulatorViewProps {
  lang: StudioLang;
  skills: ParsedSkillRecord[];
  selectedSlug: string;
  onSelectSkill: (slug: string) => void;
  onShareLink: (tab: StudioTab, slug: string) => void;
}

function ArenaStageBody({
  lang,
  scenario,
  visibleStep,
  mobileLane,
  onMobileLaneChange,
}: {
  lang: StudioLang;
  scenario: SimulatorScenario;
  visibleStep: number;
  mobileLane: 'after' | 'before';
  onMobileLaneChange: (lane: 'after' | 'before') => void;
}) {
  const isId = lang === 'id';

  return (
    <Stack gap={3}>
      <div className="ms-mobile-lane-switch">
        <SegmentedControl
          label={isId ? 'Pilih lajur perbandingan' : 'Choose comparison lane'}
          size="sm"
          value={mobileLane}
          onChange={val => onMobileLaneChange(val as 'after' | 'before')}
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

      <div className="ms-arena-grid" data-mobile-lane={mobileLane}>
        {/* Left: Without Skill */}
        <div className="ms-lane ms-lane-before">
          <div className="ms-lane-head">
            <span className="ms-lane-title">
              <i className="ms-dot-bad" aria-hidden="true" />
              <span>{isId ? 'Tanpa Skill · Prompt Roulette' : 'Without Skill · Prompt Roulette'}</span>
            </span>
            <Badge variant="warning" label={scenario.beforeTurns[lang]} />
          </div>

          <div className="ms-chat-list">
            {scenario.before.map((msg, idx) => {
              const shown = idx * 2 < visibleStep;
              return (
                <div
                  key={`b-${idx}`}
                  className={`ms-chat-msg is-${msg.tone} ${shown ? 'is-shown' : 'is-pending'}`}
                >
                  <div className="ms-chat-role">{msg.role[lang]}</div>
                  <div className="ms-chat-text">{msg.text[lang]}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: With Mehan Skills */}
        <div className="ms-lane ms-lane-after">
          <div className="ms-lane-head">
            <span className="ms-lane-title">
              <i className="ms-dot-good" aria-hidden="true" />
              <span>{isId ? 'Dengan Mehan Skills' : 'With Mehan Skills'}</span>
            </span>
            <Badge variant="success" label={scenario.afterTurns[lang]} />
          </div>

          <div className="ms-chat-list">
            {scenario.after.map((msg, idx) => {
              const shown = idx * 2 + 1 < visibleStep;
              return (
                <div
                  key={`a-${idx}`}
                  className={`ms-chat-msg is-${msg.tone} ${shown ? 'is-shown' : 'is-pending'}`}
                >
                  <div className="ms-chat-role">{msg.role[lang]}</div>
                  <div className="ms-chat-text">
                    {msg.tone === 'user-cmd' ? `> ${msg.text[lang]}` : msg.text[lang]}
                  </div>
                  {msg.badges && msg.badges.length > 0 && (
                    <div className="ms-chat-badges">
                      {msg.badges.map((b, bIdx) => (
                        <span key={`${b.en}-${bIdx}`} className="ms-chat-badge">
                          {`✓ ${b[lang]}`}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Stack>
  );
}

export function SimulatorView({
  lang,
  skills,
  selectedSlug,
  onSelectSkill,
  onShareLink,
}: SimulatorViewProps) {
  const isId = lang === 'id';
  const activeSkill = skills.find(s => s.slug === selectedSlug) ?? skills[0];
  const meta = resolveSkillShowcase(activeSkill);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mobileLane, setMobileLane] = useState<'after' | 'before'>('after');
  const [focusDialogOpen, setFocusDialogOpen] = useState(false);
  const [visibleStep, setVisibleStep] = useState(99);
  const timersRef = useRef<number[]>([]);
  const runIdRef = useRef(0);
  const prevSlugRef = useRef(selectedSlug);

  const safeScenarioIdx = scenarioIdx < meta.scenarios.length ? scenarioIdx : 0;
  const activeScenario = meta.scenarios[safeScenarioIdx] ?? meta.scenarios[0];

  const clearTimers = () => {
    timersRef.current.forEach(t => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (prevSlugRef.current !== selectedSlug) {
      prevSlugRef.current = selectedSlug;
      clearTimers();
      setScenarioIdx(0);
      setVisibleStep(99);
    }
  }, [selectedSlug]);

  const triggerReplay = (nextScenario: SimulatorScenario) => {
    clearTimers();
    const runId = ++runIdRef.current;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const totalSteps = Math.max(nextScenario.before.length, nextScenario.after.length) * 2 + 1;

    if (reduced) {
      setVisibleStep(totalSteps);
      return;
    }

    setVisibleStep(0);
    for (let step = 1; step <= totalSteps; step += 1) {
      const timer = window.setTimeout(() => {
        if (runIdRef.current !== runId) return;
        setVisibleStep(step);
      }, 110 + step * 240);
      timersRef.current.push(timer);
    }
  };

  const handleSkillChange = (slug: string) => {
    prevSlugRef.current = slug;
    onSelectSkill(slug);
    setScenarioIdx(0);
    const target = skills.find(s => s.slug === slug) ?? skills[0];
    const targetMeta = resolveSkillShowcase(target);
    if (targetMeta.scenarios[0]) {
      triggerReplay(targetMeta.scenarios[0]);
    }
  };

  const handleScenarioChange = (id: string) => {
    const idx = meta.scenarios.findIndex(s => s.id === id);
    const nextIdx = idx >= 0 ? idx : 0;
    setScenarioIdx(nextIdx);
    if (meta.scenarios[nextIdx]) {
      triggerReplay(meta.scenarios[nextIdx]);
    }
  };

  const telemetryRows = isId
    ? [
        {label: 'Sesi 01 · 6 Aplikasi Studio Awal (Pra-Skill)', val: '266 prompt', pct: 69, kind: 'before'},
        {label: 'Sesi 02 · Design System & Portofolio (Pra-Skill)', val: '385 prompt', pct: 100, kind: 'before'},
        {label: 'Sesi 03 · Penyulingan Skill Inti', val: '123 prompt', pct: 32, kind: 'forge'},
        {label: 'Sesi 04 · Rilis 4 Layout CV & Studio Potret (Dengan Skill)', val: '22 putaran ✓', pct: 7, kind: 'after'},
        {label: 'Sesi 05 · Mesin Cache SHA-256 49× Lebih Cepat (Dengan Skill)', val: '15 putaran ✓', pct: 5, kind: 'after'},
      ]
    : [
        {label: 'Session 01 · First 6 Core Studios (Pre-Skill)', val: '266 prompts', pct: 69, kind: 'before'},
        {label: 'Session 02 · Design System & Portfolio (Pre-Skill)', val: '385 prompts', pct: 100, kind: 'before'},
        {label: 'Session 03 · Distilling Core Skill Vault', val: '123 prompts', pct: 32, kind: 'forge'},
        {label: 'Session 04 · 4 Executive CV Layouts & Portrait (With Skill)', val: '22 turns ✓', pct: 7, kind: 'after'},
        {label: 'Session 05 · SHA-256 Proof Cache 49× Faster (With Skill)', val: '15 turns ✓', pct: 5, kind: 'after'},
      ];

  return (
    <div className="mh-overview-column">
      <Stack gap={5}>
        <Card>
          <Stack gap={4}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Stack gap={1}>
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <Badge
                    variant="info"
                    label={
                      isId
                        ? 'SIMULASI INTERAKTIF · LINTAS SEMUA SKILL'
                        : 'INTERACTIVE SIMULATOR · ALL VAULT SKILLS'
                    }
                  />
                </HStack>
                <Heading level={2}>
                  {isId
                    ? 'Rasakan Bedanya: Prompt Bolak-Balik vs. Memakai Mehan Skills'
                    : 'Feel the Difference: Prompt Roulette vs. Mehan Skills'}
                </Heading>
                <Text color="secondary">
                  {isId
                    ? 'Pilih skill mana pun di bawah atau buka Mode Panggung untuk merekam demo bersih.'
                    : 'Switch across any skill in the vault below or open Focus Stage for a clean screen-recording frame.'}
                </Text>
              </Stack>

              <HStack gap={2} wrap="wrap" vAlign="center">
                <Button
                  variant="primary"
                  size="sm"
                  label={isId ? 'Putar Ulang' : 'Replay Demo'}
                  icon={<RotateCcw size={14} />}
                  onClick={() => triggerReplay(activeScenario)}
                />
                <Button
                  variant="secondary"
                  size="sm"
                  label={isId ? 'Mode Panggung' : 'Focus Stage'}
                  icon={<Maximize2 size={14} />}
                  onClick={() => setFocusDialogOpen(true)}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  label={isId ? 'Salin Tautan' : 'Copy Link'}
                  icon={<Link2 size={14} />}
                  onClick={() => onShareLink('simulator', activeSkill.slug)}
                />
              </HStack>
            </HStack>

            {/* Skill Picker + Sub-Scenario Picker */}
            <Stack gap={2}>
              <div className="mh-seg-scroll">
                <SegmentedControl
                  label={isId ? 'Pilih skill untuk disimulasikan' : 'Select skill to simulate'}
                  size="sm"
                  value={activeSkill.slug}
                  onChange={handleSkillChange}
                >
                  {skills.map(s => (
                    <SegmentedControlItem key={s.slug} value={s.slug} label={s.slug} />
                  ))}
                </SegmentedControl>
              </div>

              {meta.scenarios.length > 1 ? (
                <div className="mh-seg-scroll">
                  <SegmentedControl
                    label={isId ? 'Pilih skenario' : 'Select scenario'}
                    size="sm"
                    value={activeScenario.id}
                    onChange={handleScenarioChange}
                  >
                    {meta.scenarios.map(sc => (
                      <SegmentedControlItem
                        key={sc.id}
                        value={sc.id}
                        label={sc.tabLabel[lang]}
                      />
                    ))}
                  </SegmentedControl>
                </div>
              ) : (
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <Badge variant="purple" label={activeSkill.slug} />
                  <Text weight="semibold">{activeScenario.tabLabel[lang]}</Text>
                </HStack>
              )}
            </Stack>

            <ArenaStageBody
              lang={lang}
              scenario={activeScenario}
              visibleStep={visibleStep}
              mobileLane={mobileLane}
              onMobileLaneChange={setMobileLane}
            />
          </Stack>
        </Card>

        {/* Empirical Session Telemetry Proof Card */}
        <Card>
          <Stack gap={4}>
            <Stack gap={1}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Badge
                  variant="success"
                  label={
                    isId
                      ? 'BUKTI TELEMETRI SESI PRODUKSI NYATA'
                      : 'VERIFIED PRODUCTION SESSION TELEMETRY'
                  }
                />
              </HStack>
              <Heading level={3}>
                {isId
                  ? 'Bukan Klaim Kosong — Terukur pada Rilis Produk Nyata'
                  : 'Measured Across Real Production Releases'}
              </Heading>
              <Text color="secondary">
                {isId
                  ? 'Catatan jumlah instruksi manual saat merilis fitur produksi nyata sebelum memakai skill (Sesi 01–03: 774 prompt total) dibanding dua rilis besar pertama sesudah alamehan-playbook aktif (Sesi 04 & 05 — memangkas ~90% bolak-balik koreksi).'
                  : 'Real user prompt counts recorded across multi-app production releases before packaging rules into SKILL.md (Sessions 01–03: 774 prompts total) vs. the first two major releases shipped with alamehan-playbook (Sessions 04 & 05 — cutting ~90% of corrective back-and-forth).'}
              </Text>
            </Stack>

            <Grid columns={{minWidth: 280, max: 2, repeat: 'fit'}} gap={4}>
              <div className="mh-iter-card">
                <strong className="mh-iter-title">
                  {isId
                    ? 'Jumlah Prompt Manual per Sesi hingga Rilis Bersih'
                    : 'Manual User Prompts per Session to Clean Release'}
                </strong>
                <div className="ms-telemetry-list">
                  {telemetryRows.map(r => (
                    <div key={r.label} className="ms-telemetry-row">
                      <div className="ms-telemetry-meta">
                        <span>{r.label}</span>
                        <span className="studio-mono-pill">{r.val}</span>
                      </div>
                      <div className="ms-telemetry-track">
                        <div
                          className={`ms-telemetry-fill is-${r.kind}`}
                          style={{width: `${r.pct}%`}}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mh-iter-card">
                <strong className="mh-iter-title">
                  {isId
                    ? 'Jejak Ketikan Asli pada Sesi 05 (Tuntas dalam 15 Putaran)'
                    : 'Actual Command Trace in Session 05 (Shipped in 15 Turns)'}
                </strong>
                <div className="ms-terminal-trace">
                  <div>
                    <span className="t-cmd">&gt; playbook</span>{' '}
                    <span className="t-dim"># auto-detects clean repo state</span>
                  </div>
                  <div>
                    <span className="t-cmd">&gt; playbook 1</span>{' '}
                    <span className="t-dim"># first-principles architecture challenge</span>
                  </div>
                  <div>
                    <span className="t-cmd">&gt; playbook 2</span>{' '}
                    <span className="t-dim"># hunt last-mile gaps &amp; reject bloat</span>
                  </div>
                  <div>
                    <span className="t-cmd">&gt; playbook 3</span>{' '}
                    <span className="t-dim"># lock blueprint + 0%-memory subagent audit</span>
                  </div>
                  <div>
                    <span className="t-cmd">&gt; playbook 4</span>{' '}
                    <span className="t-dim"># canonical build (checks 310s -&gt; 6.3s)</span>
                  </div>
                  <div>
                    <span className="t-cmd">&gt; playbook 0</span>{' '}
                    <span className="t-dim"># cleanup + doc sync + cold sign-off</span>
                  </div>
                  <div className="t-ok">✓ Optimal Peak — all checks green, shipped cleanly</div>
                </div>

                <HStack gap={3} wrap="wrap" vAlign="center">
                  <a
                    className="mh-inline-ext-link"
                    href="https://alamehan.github.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{isId ? 'Lihat Ekosistem Produk Live' : 'Explore Live Product Ecosystem'}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a
                    className="mh-inline-ext-link"
                    href="https://alamehan.github.io/mehan-design-system/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Mehan Design System</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </HStack>
              </div>
            </Grid>
          </Stack>
        </Card>
      </Stack>

      {/* Accessible Focus Stage Recording Dialog (@astryxdesign/core <Dialog>) */}
      <Dialog
        isOpen={focusDialogOpen}
        onOpenChange={setFocusDialogOpen}
        width={960}
        maxHeight="88dvh"
      >
        <Layout
          header={
            <DialogHeader
              title={
                focusDialogOpen
                  ? `${activeSkill.slug} · ${activeScenario.tabLabel[lang]}`
                  : isId
                    ? 'Mode Panggung'
                    : 'Focus Stage'
              }
              onOpenChange={setFocusDialogOpen}
            />
          }
          content={
            <LayoutContent>
              {focusDialogOpen ? (
                <Stack gap={3}>
                  <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                    <div className="mh-seg-scroll">
                      <SegmentedControl
                        label={isId ? 'Pilih skill' : 'Select skill'}
                        size="sm"
                        value={activeSkill.slug}
                        onChange={handleSkillChange}
                      >
                        {skills.map(s => (
                          <SegmentedControlItem key={s.slug} value={s.slug} label={s.slug} />
                        ))}
                      </SegmentedControl>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      label={isId ? 'Putar Ulang' : 'Replay Demo'}
                      icon={<RotateCcw size={14} />}
                      onClick={() => triggerReplay(activeScenario)}
                    />
                  </HStack>

                  <ArenaStageBody
                    lang={lang}
                    scenario={activeScenario}
                    visibleStep={visibleStep}
                    mobileLane={mobileLane}
                    onMobileLaneChange={setMobileLane}
                  />
                </Stack>
              ) : null}
            </LayoutContent>
          }
        />
      </Dialog>
    </div>
  );
}
