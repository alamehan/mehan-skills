import React, {useState} from 'react';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  Collapsible,
  Grid,
  HStack,
  Heading,
  SegmentedControl,
  SegmentedControlItem,
  Stack,
  Text,
} from '@astryxdesign/core';
import {Copy, Download, ShieldCheck, Sparkles, Terminal} from 'lucide-react';
import type {ParsedSkillRecord} from 'virtual:mehan-skills';
import {resolveSkillShowcase} from '../data/skillShowcaseMeta';
import {
  CLI_SETUP_POSIX,
  CLI_SETUP_POWERSHELL,
  buildAgentInstallPrompt,
  type StudioLang,
} from '../studioState';

interface SetupViewProps {
  lang: StudioLang;
  skills: ParsedSkillRecord[];
  onCopyText: (text: string, toastMsg: string) => void;
  onCopySkill: (skill: ParsedSkillRecord) => void;
  onDownloadSkill: (skill: ParsedSkillRecord) => void;
}

export function SetupView({
  lang,
  skills,
  onCopyText,
  onCopySkill,
  onDownloadSkill,
}: SetupViewProps) {
  const isId = lang === 'id';
  const [osShell, setOsShell] = useState<'ps' | 'posix'>('ps');
  const installPrompt = buildAgentInstallPrompt(lang);
  const cliSnippet = osShell === 'ps' ? CLI_SETUP_POWERSHELL : CLI_SETUP_POSIX;

  const rules = isId
    ? [
        {
          code: 'RULE 01',
          title: 'Portabilitas Satu File (1 Skill = 1 SKILL.md)',
          desc: 'Seluruh instruksi, templat, dan daftar periksa wajib utuh di dalam skills/<slug>/SKILL.md agar bekerja identik lewat auto-discovery maupun lampiran 1 file.',
        },
        {
          code: 'RULE 02',
          title: 'Frontmatter Valid & Bersih dari Path Lokal',
          desc: 'Awali setiap SKILL.md dengan YAML name (sama persis dengan nama folder) dan description yang jelas, tanpa path mesin pribadi atau token rahasia.',
        },
        {
          code: 'RULE 03',
          title: 'Kesetaraan Katalog 2 Bahasa & Verifikasi Studio',
          desc: 'Saat skill baru ditambahkan, perbarui README.md & README.id.md lalu jalankan pnpm verify — Studio dan tes otomatis memetakan skill baru tanpa rakitan manual.',
        },
      ]
    : [
        {
          code: 'RULE 01',
          title: 'Single-File Portability (1 Skill = 1 SKILL.md)',
          desc: 'Every skill must live completely inside skills/<slug>/SKILL.md (including templates & checklists) so it works both via global auto-discovery and as a single attached file.',
        },
        {
          code: 'RULE 02',
          title: 'Valid Frontmatter & Clean Public Hygiene',
          desc: 'Start every SKILL.md with YAML name (matching folder slug) and third-person description, with zero local machine paths or provider secret prefixes.',
        },
        {
          code: 'RULE 03',
          title: 'Bilingual Catalog Parity & Studio Verification',
          desc: 'Whenever adding a skill, list it in README.md & README.id.md and run pnpm verify — virtual:mehan-skills updates the Studio catalog & outline automatically.',
        },
      ];

  return (
    <div className="mh-overview-column">
      <Stack gap={5}>
        {/* Option A: 1-Prompt Zero-Command Agent Setup */}
        <Card>
          <Stack gap={3}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Badge
                  variant="info"
                  label={isId ? 'PALING PRAKTIS · 1 PROMPT' : 'FASTEST · 1 AGENT PROMPT'}
                />
              </HStack>
              <Button
                variant="primary"
                size="sm"
                label={isId ? 'Salin Prompt Pasang Otomatis' : 'Copy AI Setup Prompt'}
                icon={<Sparkles size={14} />}
                onClick={() =>
                  onCopyText(
                    installPrompt,
                    isId ? 'Prompt instalasi disalin!' : 'Copied AI setup prompt!',
                  )
                }
              />
            </HStack>

            <Heading level={2}>
              {isId
                ? 'Cara 1 · Biarkan Agen AI Memasang Semuanya untukmu'
                : 'Option 1 · Let Your AI Coding Agent Install Everything'}
            </Heading>
            <Text color="secondary">
              {isId
                ? 'Tempel satu pesan ini ke Antigravity, Claude Code, atau Cursor — agen akan melakukan clone dan menautkan folder ./skills ke direktori skill globalnya tanpa perlu ketik perintah manual.'
                : 'Paste this single prompt into Antigravity, Claude Code, or Cursor — your assistant will clone the repository and link ./skills into its global skills directory automatically.'}
            </Text>

            <div className="mh-quickstart-body">
              <CodeBlock language="markdown" code={installPrompt} />
            </div>
          </Stack>
        </Card>

        {/* Option B: Terminal Junction / Symlink */}
        <Card>
          <Stack gap={3}>
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <HStack gap={2} vAlign="center">
                <Terminal size={17} aria-hidden="true" />
                <Heading level={3}>
                  {isId
                    ? 'Cara 2 · Pasang Global lewat Terminal (Sekali Saja)'
                    : 'Option 2 · One-Time Terminal Link (Global Auto-Discovery)'}
                </Heading>
              </HStack>

              <HStack gap={2} wrap="wrap" vAlign="center">
                <SegmentedControl
                  label={isId ? 'Sistem operasi' : 'Operating system'}
                  size="sm"
                  value={osShell}
                  onChange={val => setOsShell(val as 'ps' | 'posix')}
                >
                  <SegmentedControlItem value="ps" label="Windows PowerShell" />
                  <SegmentedControlItem value="posix" label="macOS / Linux" />
                </SegmentedControl>

                <Button
                  variant="secondary"
                  size="sm"
                  label={isId ? 'Salin Perintah' : 'Copy Commands'}
                  icon={<Copy size={14} />}
                  onClick={() =>
                    onCopyText(
                      cliSnippet,
                      isId ? 'Perintah terminal disalin!' : 'Terminal commands copied!',
                    )
                  }
                />
              </HStack>
            </HStack>

            <div className="mh-quickstart-body">
              <CodeBlock
                language={osShell === 'ps' ? 'powershell' : 'bash'}
                code={cliSnippet}
              />
            </div>
          </Stack>
        </Card>

        {/* Option C: Direct Single-File Download / Copy for Web AI Chats */}
        <Card>
          <Stack gap={3}>
            <Heading level={3}>
              {isId
                ? 'Cara 3 · Pakai Langsung 1 File di Chat AI Web (Claude, ChatGPT, Codex)'
                : 'Option 3 · Direct Single-File Use in Web AI Chats (Claude, ChatGPT, Codex)'}
            </Heading>
            <Text color="secondary">
              {isId
                ? 'Tidak memakai IDE lokal? Cukup salin atau unduh satu file SKILL.md di bawah lalu lampirkan di sesi obrolanmu.'
                : 'Using a browser chat or Project knowledge base? Copy or download any single SKILL.md below and attach it directly.'}
            </Text>

            <Grid columns={{minWidth: 250, max: 3, repeat: 'fit'}} gap={3}>
              {skills.map(s => {
                const meta = resolveSkillShowcase(s);
                return (
                  <div key={s.slug} className="mh-iter-card">
                    <div className="mh-iter-top">
                      <span className="mh-iter-num">SKILL.md</span>
                      <h4 className="mh-iter-title">{s.slug}</h4>
                    </div>
                    <p className="mh-iter-desc">{meta.category[lang]}</p>
                    <div className="ms-trigger-row">
                      <span className="ms-trigger-lbl">
                        {isId ? 'Pemicu:' : 'Trigger:'}
                      </span>
                      <code className="ms-code-chip">{meta.triggerExample}</code>
                    </div>
                    <HStack gap={2} wrap="wrap">
                      <Button
                        variant="secondary"
                        size="sm"
                        label={isId ? 'Salin' : 'Copy'}
                        icon={<Copy size={13} />}
                        onClick={() => onCopySkill(s)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        label={isId ? 'Unduh .md' : 'Download .md'}
                        icon={<Download size={13} />}
                        onClick={() => onDownloadSkill(s)}
                      />
                    </HStack>
                  </div>
                );
              })}
            </Grid>
          </Stack>
        </Card>

        {/* Progressive Disclosure: Contributor & Authoring Rules */}
        <Card>
          <Stack gap={2}>
            <HStack gap={2} vAlign="center">
              <ShieldCheck size={18} aria-hidden="true" />
              <Heading level={4}>
                {isId
                  ? 'Ingin Menambah atau Menulis Skill Baru?'
                  : 'Contributing or Authoring New Skills?'}
              </Heading>
            </HStack>
            <Collapsible
              defaultIsOpen={false}
              trigger={
                isId
                  ? 'Lihat 3 standar baku penulisan SKILL.md di repositori ini'
                  : 'View the 3 authoring rules for adding new SKILL.md files'
              }
            >
              <div className="mh-quickstart-body">
                <Grid columns={{minWidth: 240, max: 3, repeat: 'fit'}} gap={3}>
                  {rules.map(r => (
                    <div key={r.code} className="mh-iter-card">
                      <div className="mh-iter-top">
                        <span className="mh-iter-num">{r.code}</span>
                        <h4 className="mh-iter-title">{r.title}</h4>
                      </div>
                      <p className="mh-iter-desc">{r.desc}</p>
                    </div>
                  ))}
                </Grid>
              </div>
            </Collapsible>
          </Stack>
        </Card>
      </Stack>
    </div>
  );
}
