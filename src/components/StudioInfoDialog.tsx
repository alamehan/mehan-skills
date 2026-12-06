import React, {useLayoutEffect, useRef} from 'react';
import {
  Badge,
  Dialog,
  DialogHeader,
  Divider,
  Grid,
  HStack,
  Heading,
  Layout,
  LayoutContent,
  Stack,
  Tab,
  TabList,
  Text,
} from '@astryxdesign/core';
import {ExternalLink, ShieldCheck} from 'lucide-react';
import {MehanSkillsMark} from './MehanSkillsMark';
import type {StudioInfoTab, StudioLang} from '../studioState';

interface StudioInfoDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tab: StudioInfoTab;
  onTabChange: (tab: StudioInfoTab) => void;
  lang: StudioLang;
  skillCount: number;
  totalHeadings: number;
}

export function StudioInfoDialog({
  isOpen,
  onOpenChange,
  tab,
  onTabChange,
  lang,
  skillCount,
  totalHeadings,
}: StudioInfoDialogProps) {
  const isId = lang === 'id';
  const anchorRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!isOpen || !anchorRef.current) return;
    let node: HTMLElement | null = anchorRef.current.parentElement;
    while (node) {
      if (node.scrollTop > 0) node.scrollTop = 0;
      node = node.parentElement;
    }
  }, [isOpen, tab]);

  const streams = isId
    ? [
        {
          step: '01',
          title: '750+ Prompt Produksi & Sesi Lintas Proyek Nyata',
          desc: 'Diekstrak dari ratusan putaran koreksi nyata saat membangun ekosistem aplikasi web offline, design system, dan pipeline rilis multi-repo.',
        },
        {
          step: '02',
          title: 'Aturan Kedalaman Setara (1..N) & Kesimpulan di Awal',
          desc: 'Memastikan item atau bagian ke-N mendapat ketelitian identik dengan item ke-1 — tanpa penurunan kualitas di tengah jalan.',
        },
        {
          step: '03',
          title: 'Penyaring Nilai Tambah vs. Fitur Sampah (Anti-Bloat)',
          desc: 'Memisahkan fitur penting & sentuhan pengalaman yang berharga dari hiasan berlebihan, lalu berhenti jujur saat sudah optimal.',
        },
        {
          step: '04',
          title: 'Kontrak Jelas (Langkah Kerja -> Bukti Hasil -> Batas Larangan)',
          desc: 'Setiap panduan kerja memiliki tahapan terukur, hasil nyata yang bisa dicek, dan larangan melompati Design System proyek.',
        },
        {
          step: '05',
          title: 'Audit Terpisah Tanpa Riwayat Chat (0% Memori)',
          desc: 'Memisahkan pembuat fitur dari pengaudit baru tanpa ingatan chat agar celah asumsi dan tautan rusak langsung tertangkap.',
        },
      ]
    : [
        {
          step: '01',
          title: '750+ Real Production Prompts & Multi-Repo Sessions',
          desc: 'Mined from hundreds of real corrective engineering, UX, and architecture prompts across production web studios and design systems.',
        },
        {
          step: '02',
          title: 'Equal Precision Across Every Item & Conclusion-First Clarity',
          desc: 'Guarantees the final item or section receives the exact same care as the first — eliminating late-batch fatigue or filler.',
        },
        {
          step: '03',
          title: 'Real Value vs. Speculative Bloat Filter',
          desc: 'Protects meaningful UX delighters while bluntly rejecting unnecessary toggles or complexity, stopping cleanly once quality peaks.',
        },
        {
          step: '04',
          title: 'Clear Method -> Deliverable -> Guardrail Structure',
          desc: 'Structures every skill around checkable steps, concrete outputs, and strict use of official project Design Systems.',
        },
        {
          step: '05',
          title: 'Fresh Zero-Memory Audit & Safe Reorganization',
          desc: 'Separates the context-rich builder from a fresh cold-start reviewer so hidden assumptions and broken imports never ship.',
        },
      ];

  const shortcuts = isId
    ? [
        {keys: '?', desc: 'Membuka lembar daftar pintasan keyboard'},
        {keys: '/', desc: 'Langsung fokus ke pencarian skill di tab Koleksi Skill'},
        {keys: '1 – 4', desc: 'Berpindah cepat antar tab Beranda, Koleksi Skill, Simulasi, dan Cara Pakai'},
        {keys: 'Esc', desc: 'Menutup jendela dialog, Mode Panggung, atau menu aktif'},
      ]
    : [
        {keys: '?', desc: 'Open the keyboard shortcuts reference sheet'},
        {keys: '/', desc: 'Focus the skill search input in the Skills tab'},
        {keys: '1 – 4', desc: 'Jump between Overview, Skills, Simulator, and Setup tabs'},
        {keys: 'Esc', desc: 'Dismiss the active dialog, Focus Stage, or menu'},
      ];

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      width={720}
      maxHeight="85dvh"
      purpose="info"
    >
      <Layout
        header={
          <DialogHeader
            title={
              isId
                ? 'Tentang Mehan Skills Studio & Cerita Perancangannya'
                : 'About Mehan Skills Studio & Craft Story'
            }
            onOpenChange={onOpenChange}
          />
        }
        content={
          <LayoutContent>
            {isOpen ? (
              <div ref={anchorRef}>
                <Stack gap={4}>
            <TabList
              role="tablist"
              aria-label={isId ? 'Bagian informasi Mehan Skills' : 'Mehan Skills info sections'}
              value={tab}
              onChange={val => onTabChange(val as StudioInfoTab)}
              overflow="auto"
            >
              <Tab value="overview" label={isId ? 'Gambaran' : 'Overview'} />
              <Tab value="lineage" label={isId ? 'Silsilah & Bukti' : 'Lineage & Proof'} />
              <Tab value="privacy" label={isId ? 'Privasi & Offline' : 'Privacy & Offline'} />
              <Tab value="shortcuts" label={isId ? 'Pintasan' : 'Shortcuts'} />
              <Tab value="about" label={isId ? 'Pembuat' : 'About & Creator'} />
            </TabList>

            {tab === 'overview' && (
              <Stack gap={3}>
                <HStack gap={2} wrap="wrap" vAlign="center">
                  <Badge variant="info" label={`${skillCount} SKILL.md`} />
                  <Badge variant="purple" label={`${totalHeadings}+ ${isId ? 'Bab Terstruktur' : 'Structured Sections'}`} />
                  <Badge variant="success" label="Mehan Design System · Porcelain" />
                </HStack>
                <Text>
                  {isId
                    ? 'Mehan Skills adalah rumah terbuka untuk seluruh panduan kerja agen AI satu-file (@alamehan). Setiap skill merangkum standar uji ide bebas bias, kepatuhan Design System, perapihan repositori aman, cerita produk 20 detik, hingga dokumentasi dwibahasa ke dalam satu file SKILL.md mandiri yang langsung berjalan di mana saja.'
                    : 'Mehan Skills is the open home for portable single-file AI agent playbooks (@alamehan). Every skill distills anti-bias ideation, Design System discipline, safe repository untangling, 20-second product stories, and bilingual documentation into one self-contained SKILL.md that works anywhere.'}
                </Text>
                <ol className="mh-info-steps">
                  <li>
                    {isId
                      ? '1 Skill = 1 File SKILL.md: tidak ada ketergantungan paket luar bagi pengguna yang hanya ingin menautkan folder ./skills.'
                      : '1 Skill = 1 SKILL.md File: zero external package dependencies required to consume ./skills in any AI assistant.'}
                  </li>
                  <li>
                    {isId
                      ? 'Dibangun resmi di atas Mehan Design System (@astryxdesign/core + @mehan/astryx) lengkap dengan SKILLS.html satu-file offline.'
                      : 'Built officially atop Mehan Design System (@astryxdesign/core + @mehan/astryx) with 100% offline SKILLS.html parity.'}
                  </li>
                  <li>
                    {isId
                      ? 'Otomatis & Evergreen: menambah folder baru di skills/<slug>/SKILL.md langsung memperbarui katalog, garis besar bab, dan pengunci tes.'
                      : 'Automatic & Evergreen: dropping a new skills/<slug>/SKILL.md automatically updates the catalog, outline explorer, and parity tests.'}
                  </li>
                </ol>
              </Stack>
            )}

            {tab === 'lineage' && (
              <Stack gap={3}>
                <Text color="secondary">
                  {isId
                    ? 'Seluruh aturan dan daftar periksa di dalam Mehan Skills disintesis dari lima fondasi rekayasa nyata:'
                    : 'Every law, phase, and verification gate inside Mehan Skills synthesizes five real-world foundations:'}
                </Text>
                <Grid columns={{minWidth: 240, max: 2, repeat: 'fit'}} gap={3}>
                  {streams.map(item => (
                    <div key={item.step} className="mh-iter-card">
                      <div className="mh-iter-top">
                        <span className="mh-iter-num">{item.step}</span>
                        <h3 className="mh-iter-title">{item.title}</h3>
                      </div>
                      <p className="mh-iter-desc">{item.desc}</p>
                    </div>
                  ))}
                </Grid>
              </Stack>
            )}

            {tab === 'privacy' && (
              <Stack gap={3}>
                <HStack gap={2} vAlign="center">
                  <ShieldCheck size={18} />
                  <Heading level={3}>
                    {isId
                      ? '100% Lokal, Tanpa Pelacak & Siap Offline (SKILLS.html)'
                      : '100% Local, Zero Telemetry & Offline-Ready (SKILLS.html)'}
                  </Heading>
                </HStack>
                <dl className="mh-info-dl">
                  <div className="mh-info-dl-row">
                    <dt>{isId ? 'Nol panggilan jaringan' : 'Zero network calls'}</dt>
                    <dd>
                      {isId
                        ? 'Font WOFF2 (Bricolage Grotesque, Figtree, Geist Mono) dan seluruh teks SKILL.md dibundel langsung sehingga SKILLS.html bekerja utuh lewat file://.'
                        : 'WOFF2 fonts (Bricolage Grotesque, Figtree, Geist Mono) and all SKILL.md files are bundled directly so SKILLS.html runs 100% offline over file://.'}
                    </dd>
                  </div>
                  <div className="mh-info-dl-row">
                    <dt>{isId ? 'Penyimpanan preferensi' : 'Preference storage'}</dt>
                    <dd>
                      {isId
                        ? 'Hanya menyimpan pilihan bahasa (ID/EN) dan tema (Terang/Gelap) di localStorage browser perangkatmu.'
                        : 'Stores only your language (ID/EN) and theme (Light/Dark) preference in local browser storage.'}
                    </dd>
                  </div>
                </dl>
              </Stack>
            )}

            {tab === 'shortcuts' && (
              <Stack gap={2}>
                <dl className="mh-info-dl">
                  {shortcuts.map(s => (
                    <div key={s.keys} className="mh-info-dl-row">
                      <dt>
                        <span className="studio-mono-pill">{s.keys}</span>
                      </dt>
                      <dd>{s.desc}</dd>
                    </div>
                  ))}
                </dl>
              </Stack>
            )}

            {tab === 'about' && (
              <Stack gap={3}>
                <div className="mh-creator-card">
                  <div className="mh-about-hero">
                    <MehanSkillsMark size={48} />
                    <div className="mh-about-hero-meta">
                      <Heading level={3}>M. Raihan Rafiiful Allaam (@alamehan)</Heading>
                      <Text color="secondary">
                        {isId
                          ? 'Product Designer & Product Engineer — Pencipta Mehan Design System, Mehan Skills & Tools Factory'
                          : 'Product Designer & Product Engineer — Creator of Mehan Design System, Mehan Skills & Tools Factory'}
                      </Text>
                    </div>
                  </div>
                  <Divider />
                  <HStack gap={3} wrap="wrap" vAlign="center">
                    <a
                      className="mh-inline-ext-link"
                      href="https://alamehan.github.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{isId ? 'Portofolio & Studi Kasus' : 'Portfolio & Case Studies'}</span>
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
                    <a
                      className="mh-inline-ext-link"
                      href="https://github.com/alamehan/mehan-skills"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub · mehan-skills</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </HStack>
                </div>
              </Stack>
            )}
                </Stack>
              </div>
            ) : null}
          </LayoutContent>
        }
      />
    </Dialog>
  );
}
