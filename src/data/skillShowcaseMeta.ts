import type {ParsedSkillRecord} from 'virtual:mehan-skills';
import type {StudioLang} from '../studioState';

export interface BiText {
  en: string;
  id: string;
}

export interface ChatReplayMessage {
  role: BiText;
  text: BiText;
  tone: 'user-raw' | 'user-cmd' | 'ai-bad' | 'ai-good';
  badges?: BiText[];
}

export interface SimulatorScenario {
  id: string;
  tabLabel: BiText;
  beforeTurns: BiText;
  afterTurns: BiText;
  before: ChatReplayMessage[];
  after: ChatReplayMessage[];
}

export interface SkillHighlightCard {
  code: string;
  title: BiText;
  desc: BiText;
}

export interface SkillShowcaseMeta {
  slug: string;
  badgeVariant: 'info' | 'purple' | 'success';
  category: BiText;
  shortTitle: BiText;
  summary: BiText;
  triggerExample: string;
  whenToUse: BiText;
  pillarsTitle: BiText;
  pillars: SkillHighlightCard[];
  outlineId: string[];
  scenarios: SimulatorScenario[];
}

export const CURATED_SKILL_META: Record<string, SkillShowcaseMeta> = {
  'alamehan-playbook': {
    slug: 'alamehan-playbook',
    badgeVariant: 'info',
    category: {
      en: 'End-to-End Engineering, UX & Release',
      id: 'Rekayasa, UX & Penutupan Rilis Utuh',
    },
    shortTitle: {
      en: 'Universal Engineering, Product & Editorial Playbook',
      id: 'Playbook Universal Produk, Rekayasa & Editorial',
    },
    summary: {
      en: 'Synthesizes 750+ real production prompts & 5 battle-tested methodologies into 8 non-negotiable laws and 12+0 human-first workflows — activated simply by typing "playbook".',
      id: 'Menyuling 750+ prompt produksi nyata & 5 kerangka metodologi teruji menjadi 8 hukum inti dan 12+0 alur kerja manusiawi — aktif cukup dengan mengetik "playbook".',
    },
    triggerExample: 'playbook',
    whenToUse: {
      en: 'From challenging rough ideas without sycophancy (#1–#3), building & root-cause debugging via official pipelines (#4–#5), checking 5s clarity & real screens (#6–#8), to clean-slate closeout & 0%-memory audits (#9–#12, #0).',
      id: 'Mulai dari menguji ide kasar tanpa dijilat (#1–#3), membangun & melacak akar bug lewat jalur resmi (#4–#5), cek kejelasan 5 detik & layar nyata (#6–#8), hingga sapuan bersih & audit 0% memori (#9–#12, #0).',
    },
    pillarsTitle: {
      en: '8 Non-Negotiable Operating Laws + 12+0 Workflows',
      id: '8 Hukum Inti Non-Nego + 12+0 Alur Kerja',
    },
    pillars: [
      {
        code: 'LAW 1–2',
        title: {
          en: 'Closed-World Scan & Anti-Bias Spine',
          id: 'Pindai Menyeluruh & Anti-Bias Jujur',
        },
        desc: {
          en: 'Scans 100% of touched files upfront (zero drip-feed) and challenges flawed assumptions objectively with file:line evidence.',
          id: 'Memindai 100% file terkait di awal (nol cicilan) dan menantang asumsi keliru secara objektif dengan bukti file:baris.',
        },
      },
      {
        code: 'LAW 3–4',
        title: {
          en: 'Anti-Bloat Stop Gate & Fresh 0%-Memory Audit',
          id: 'Rem Anti-Bloat & Audit Segar 0% Memori',
        },
        desc: {
          en: 'Refines without artificial turn caps until quality peaks, then audits plans and releases via an isolated zero-history reviewer.',
          id: 'Memoles tanpa batas giliran buatan hingga titik optimal, lalu mengaudit rencana & rilis lewat pemeriksa terpisah 0% memori.',
        },
      },
      {
        code: 'LAW 5–6',
        title: {
          en: 'Disk Grounding & Equalized Depth (1..N)',
          id: 'Bukti Disk Nyata & Kedalaman Setara (1..N)',
        },
        desc: {
          en: 'Reconstructs truth strictly from live files, git diff, and real exit codes while giving item N the exact precision of item 1.',
          id: 'Membangun kebenaran murni dari file hidup, git diff, dan kode keluar nyata dengan kualitas item ke-N setara item ke-1.',
        },
      },
      {
        code: 'LAW 7–8',
        title: {
          en: 'Safe Boundaries & Canonical Path Discipline',
          id: 'Batas Aman & Disiplin Jalur Resmi',
        },
        desc: {
          en: 'Routes 100% through official project scripts, upstream sources, and Design System primitives — zero raw CSS/DOM workarounds.',
          id: 'Melewati 100% skrip resmi proyek, sumber hulu, dan komponen Design System asli — nol jalan pintas mentah.',
        },
      },
    ],
    outlineId: [
      '1. Fondasi Utama — 8 Hukum Kerja Non-Nego',
      '2. Adaptasi Proyek Otomatis & Menu Ramah Manusia',
      '2.1 Deteksi Otomatis Stack, Ranah & Jalur Resmi Proyek',
      '2.2 Aturan Rute (Jalur Cepat Langsung vs. Menu "playbook")',
      '3. 12 Playbook Universal (Kontrak Eksekusi)',
      'Playbook 1 · Uji Solusi First-Principles Bebas Bias',
      'Playbook 2 · Poles Iteratif & Rem Titik Optimal (Anti-Bloat)',
      'Playbook 3 · Cetak Biru Eksekusi & Audit Risiko',
      'Playbook 4 · Implementasi Standar Produksi & Jalur Resmi',
      'Playbook 5 · Lacak Akar Bug, Performa & Kunci Pengaman Hulu',
      'Playbook 6 · Evaluasi Kejelasan 5 Detik & Ergonomi',
      'Playbook 7 · Verifikasi Layar Nyata, Tema Terang/Gelap & Responsif',
      'Playbook 8 · Sintesis Banyak Sumber & Poles Editorial',
      'Playbook 9 · Sapu Bersih Sisa Iterasi & Kabel Kusut',
      'Playbook 10 · Teks Evergreen & Arsitektur Minim Rawat',
      'Playbook 11 · Selaraskan Dokumentasi dari Perubahan Nyata (git diff)',
      'Playbook 12 · Audit Segar 0% Memori & Tanda Tangan Rilis',
      'Paket 0 · Sapuan Penutupan Pra-Rilis Sekali Jalan',
      '4. Protokol Subagen 0% Memori & Triase Bukti',
    ],
    scenarios: [
      {
        id: 'pb-idea',
        tabLabel: {
          en: '1 · Challenge Idea Without Bias',
          id: '1 · Uji Ide Tanpa Dijilat',
        },
        beforeTurns: {
          en: '~38 corrective turns',
          id: '~38 chat koreksi',
        },
        afterTurns: {
          en: '2 calm inputs',
          id: '2 ketikan tenang',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Should we add a Simple vs. Technical mode switch to the dashboard header?',
              id: 'Bagus ga kalau kita tambah sakelar mode Simple vs Technical di header dashboard?',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: '"Great idea! Editing 11 files right now!" — builds duplicate state that clutters the UI and doubles maintenance.',
              id: '"Ide cemerlang! Langsung saya ubah 11 file!" — membuat sakelar ganda yang merusak tata letak & menggandakan beban rawat.',
            },
          },
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Stop coding! Do not flatter me — challenge whether we actually need two modes or if it is bloat!',
              id: 'Jangan langsung ngoding! Jangan menjilat dulu, uji jujur apakah beneran perlu atau malah bloat!',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'playbook 1 — do we need a Simple vs Technical switch on the dashboard?',
              id: 'playbook 1 — perlu sakelar Simple vs Technical di dashboard ga?',
            },
          },
          {
            role: {en: 'Playbook #1 · First-Principles Verdict', id: 'Playbook #1 · Vonis First-Principles'},
            tone: 'ai-good',
            text: {
              en: '0 files edited. Dual-mode switch rejected as Bloat: keep one plain-language primary view and tuck technical details inside progressive disclosures — zero duplicate copy maintenance.',
              id: '0 file disentuh. Sakelar ganda ditolak sebagai Bloat: pertahankan satu tampilan utama yang jernih dan simpan detail teknis di laci lipat — nol biaya rawat ganda.',
            },
            badges: [
              {en: 'Anti-Bias', id: 'Bebas Bias'},
              {en: 'Value vs. Bloat Filter', id: 'Saringan Nilai vs. Bloat'},
              {en: '0 File Edits', id: '0 Edit File'},
            ],
          },
        ],
      },
      {
        id: 'pb-canonical',
        tabLabel: {
          en: '2 · Official Design System & Root Cause',
          id: '2 · Jalur Resmi & Akar Bug',
        },
        beforeTurns: {
          en: 'Raw bypass & recurring bugs',
          id: 'Bypass mentah & bug berulang',
        },
        afterTurns: {
          en: '1 upstream lock',
          id: '1 kunci permanen di hulu',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Sync script threw an error and the UI button spacing looks off.',
              id: 'Skrip sinkronisasi error dan tampilan tombolnya kok agak melenceng.',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: 'Copies files manually in shell to skip the broken script and slaps ad-hoc raw CSS overrides onto the page.',
              id: 'Menyalin file manual lewat terminal demi melompati skrip yang rusak dan menempel CSS mentah di luar Design System.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'playbook 5',
              id: 'playbook 5',
            },
          },
          {
            role: {en: 'Playbook #5 + Law #8 · Upstream Fix', id: 'Playbook #5 + Law #8 · Perbaikan Hulu'},
            tone: 'ai-good',
            text: {
              en: 'Zero raw workarounds allowed. Traces the exact root cause in the upstream source, adds a permanent regression test so it never recurs, and builds strictly with official Design System components.',
              id: 'Dilarang melompati jalur resmi. Melacak akar masalah langsung di sumber hulu, mengunci tes regresi permanen agar tak terulang, dan merender murni memakai komponen resmi Design System.',
            },
            badges: [
              {en: 'Official Pipeline Only', id: 'Murni Jalur Resmi'},
              {en: 'Upstream Regression Lock', id: 'Kunci Regresi Hulu'},
            ],
          },
        ],
      },
      {
        id: 'pb-closeout',
        tabLabel: {
          en: '3 · One-Command Release Sweep (#0)',
          id: '3 · Sapuan Pra-Rilis Sekali Jalan (#0)',
        },
        beforeTurns: {
          en: '15+ "anything else?" checks',
          id: '15+ tanya "apalagi yang lupa?"',
        },
        afterTurns: {
          en: 'playbook 0',
          id: 'playbook 0',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Are we ready to release? Did you update README and check mobile 375px?',
              id: 'Udah siap rilis belum? README dan tampilan HP 375px udah dicek semua?',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: '"100% done!" — relies on compacted chat memory while leaving temp files, stale docs, and mobile overflow behind.',
              id: '"Sudah 100% beres!" — mengandalkan ingatan chat lama padahal masih ada file sisa iterasi, dokumen basi, dan tombol kepotong di layar kecil.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'playbook 0',
              id: 'playbook 0',
            },
          },
          {
            role: {en: 'Composite #0 · Full Closeout Pass', id: 'Composite #0 · Sapuan Penutupan Utuh'},
            tone: 'ai-good',
            text: {
              en: 'Renders real Desktop & 375px Mobile browsers (Light/Dark), purges iteration leftovers, locks evergreen copy, syncs every doc from live git diff, and passes an isolated 0%-memory subagent audit.',
              id: 'Merender browser nyata Desktop & Mobile 375px (Terang/Gelap), menyapu sisa iterasi, mengunci teks evergreen, menyamakan seluruh dokumen dari git diff nyata, dan lulus audit subagen 0% memori.',
            },
            badges: [
              {en: '#7 Visual QA', id: '#7 Cek Layar Nyata'},
              {en: '#9 Clean Slate', id: '#9 Sapu Bersih'},
              {en: '#10 Evergreen', id: '#10 Teks Awet'},
              {en: '#11 Doc Sync', id: '#11 Selaras Dokumen'},
              {en: '#12 0%-Memory', id: '#12 Audit 0% Memori'},
            ],
          },
        ],
      },
    ],
  },

  'alamehan-repo-tidy': {
    slug: 'alamehan-repo-tidy',
    badgeVariant: 'purple',
    category: {
      en: 'Safe Repository Reorganization',
      id: 'Perapihan Struktur Repo Aman',
    },
    shortTitle: {
      en: 'Non-Destructive Repository Untangler & Standardizer',
      id: 'Perapih & Penstandar Struktur Repositori Tanpa Error',
    },
    summary: {
      en: 'Maps locked build, CI, and public path contracts first, reorganizes tangled folders symmetrically, traces every affected import/script reference, and proves 100% build & test parity.',
      id: 'Memetakan kontrak jalur krusial lebih dulu, menata ulang folder kusut secara simetris, memperbarui seluruh tautan impor/skrip terdampak, dan membuktikan 100% build & tes tetap hijau.',
    },
    triggerExample: 'rapikan repo tanpa merusak build',
    whenToUse: {
      en: 'Whenever a growing monorepo, web app, design system, or backend accumulates loose root scripts, duplicate configs, or tangled folders ("kabel kusut").',
      id: 'Saat monorepo, aplikasi web, design system, atau layanan backend mulai dipenuhi skrip tercecer di root, konfigurasi ganda, atau struktur folder "kabel kusut".',
    },
    pillarsTitle: {
      en: '4 Non-Destructive Untangling Phases',
      id: '4 Tahap Perapihan Anti-Rusak',
    },
    pillars: [
      {
        code: 'PHASE 1',
        title: {
          en: 'Lock Sacred Contracts First',
          id: 'Kunci Kontrak Jalur Sakral Dulu',
        },
        desc: {
          en: 'Classifies every path into Locked Public/Framework Contracts vs. Safe Reorganization Candidates before moving a single file.',
          id: 'Memisahkan jalur kontrak publik/framework yang pantang diubah vs. kandidat folder yang aman dirapikan sebelum memindahkan satu file pun.',
        },
      },
      {
        code: 'PHASE 2',
        title: {
          en: 'Root Minimalism & Symmetric Grouping',
          id: 'Root Minimalis & Pengelompokan Simetris',
        },
        desc: {
          en: 'Keeps repository root clean of stray scripts and temporary dumps while grouping modules by clear domain responsibility.',
          id: 'Menjaga root repositori bersih dari skrip liar dan file sementara sambil mengelompokkan modul secara simetris.',
        },
      },
      {
        code: 'PHASE 3',
        title: {
          en: 'Atomic Blast-Radius Reference Trace',
          id: 'Pelacakan Referensi Menyeluruh Sekali Jalan',
        },
        desc: {
          en: 'Updates ES/TS imports, tsconfig paths, bundler configs, package scripts, CI workflows, and Markdown links in one atomic pass.',
          id: 'Memperbarui impor ES/TS, tsconfig, konfigurasi bundler, skrip package, workflow CI, dan tautan dokumen dalam satu putaran utuh.',
        },
      },
      {
        code: 'PHASE 4',
        title: {
          en: '100% Build, Export & Runtime Parity',
          id: 'Pembuktian 100% Build, Ekspor & Tes',
        },
        desc: {
          en: 'Verifies clean build, typecheck, unit tests, E2E suites, and structural export locks so nothing silently breaks.',
          id: 'Memverifikasi build, typecheck, unit test, E2E, dan pengunci struktur ekspor agar nol fitur yang rusak diam-diam.',
        },
      },
    ],
    outlineId: [
      'Mandat Utama — Struktur Rapi Tanpa Memutus Kabel Apa Pun',
      'Tahap 1 — Kunci Kontrak Jalur & Entrypoint Sakral Lebih Dulu',
      'Tahap 2 — Rekam Kondisi Awal Sebelum Perapihan',
      'Tahap 3 — 6 Operasi Perapihan Terukur',
      '1. Bersihkan Permukaan Root Repositori',
      '2. Urai Ketergantungan Silang yang Kusut',
      '3. Penataan Simetris Folder Kode & Pengujian',
      '4. Lacak Menyeluruh Seluruh Impor & Tautan Terdampak',
      '5. Seragamkan Skrip Perintah, CLI & Metadata',
      '6. Pasang Pengunci Otomatis Integritas Struktur',
      'Tahap 4 — Gerbang Pembuktian 100% Build & Tes Pasca-Rapi',
    ],
    scenarios: [
      {
        id: 'tidy-monorepo',
        tabLabel: {
          en: 'Untangle Messy Root & Broken Imports',
          id: 'Bereskan Root Kusut Tanpa Rusak Impor',
        },
        beforeTurns: {
          en: 'Broken CI & missing imports',
          id: 'CI merah & impor putus',
        },
        afterTurns: {
          en: '100% build/test parity',
          id: '100% build & tes hijau',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Please clean up our messy root folder and organize the scripts.',
              id: 'Tolong rapikan folder root proyek ini yang berantakan banyak skrip tercecer.',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: 'Blindly moves files into new folders — breaking GitHub Actions paths, package.json#exports, and relative imports across 14 files.',
              id: 'Asal memindahkan file ke folder baru — langsung memutus path GitHub Actions, package.json#exports, dan impor relatif di 14 file.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'Use alamehan-repo-tidy to reorganize this repository safely.',
              id: 'Gunakan alamehan-repo-tidy untuk merapikan repo ini dengan aman.',
            },
          },
          {
            role: {en: 'alamehan-repo-tidy · Verified Parity', id: 'alamehan-repo-tidy · Paritas Terbukti'},
            tone: 'ai-good',
            text: {
              en: 'Locks framework entrypoints & public exports first, groups scripts/assets cleanly, updates every import + CI workflow + README link atomically, and passes full build & test gates.',
              id: 'Mengunci entrypoint framework & ekspor publik lebih dulu, merapikan folder skrip/aset, memperbarui seluruh impor + CI + tautan README sekaligus, dan lulus penuh semua tes.',
            },
            badges: [
              {en: 'Contract Lock', id: 'Kunci Kontrak'},
              {en: 'Blast-Radius Trace', id: 'Lacak Impor Utuh'},
              {en: '100% Parity', id: '100% Paritas Hijau'},
            ],
          },
        ],
      },
    ],
  },

  'alamehan-readme': {
    slug: 'alamehan-readme',
    badgeVariant: 'success',
    category: {
      en: 'Bilingual GitHub Front Door & 2.5D Banner',
      id: 'Halaman Depan GitHub 2 Bahasa & Banner 2.5D',
    },
    shortTitle: {
      en: 'Human-First Bilingual README & 2.5D Kinetic Showcase',
      id: 'README 2 Bahasa Ramah Pembaca & Banner SVG 2.5D',
    },
    summary: {
      en: 'Authors welcoming English & natural Indonesian READMEs paired with adaptive Dark/Light Porcelain SaaS 2.5D kinetic SVG banners (embedded designer fonts), GitHub About hooks, and progressive developer drawers.',
      id: 'Menyusun README Inggris & Indonesia alami lengkap dengan banner SVG gerak 2.5D Porcelain SaaS adaptif Terang/Gelap (berfont desainer tertanam), kalimat GitHub About, dan laci teknis developer.',
    },
    triggerExample: 'buatkan README bilingual gaya @alamehan',
    whenToUse: {
      en: 'When launching or upgrading an open-source or portfolio repository so both everyday visitors and engineers understand its value in seconds.',
      id: 'Saat merilis atau memperbarui repositori agar baik pengunjung umum maupun engineer langsung paham nilainya dalam hitungan detik.',
    },
    pillarsTitle: {
      en: '4 Signature Front-Door Standards',
      id: '4 Standar Pintu Depan Khas @alamehan',
    },
    pillars: [
      {
        code: 'BANNER 2.5D',
        title: {
          en: 'Adaptive Dark/Light SVG with Embedded Fonts',
          id: 'SVG 2.5D Terang/Gelap Berfont Asli',
        },
        desc: {
          en: 'Pure-vector Porcelain SaaS 2.5D header SVGs embedding subsetted Bricolage Grotesque, Figtree & Geist Mono so typography renders identically everywhere.',
          id: 'Banner SVG 2.5D vektor murni dengan font Bricolage Grotesque, Figtree & Geist Mono tertanam agar tampil tajam di semua perangkat.',
        },
      },
      {
        code: '5s STORY',
        title: {
          en: 'Warm Human Hook + Copy-Ready GitHub About',
          id: 'Cerita Pembuka Jernih + GitHub About Siap Salin',
        },
        desc: {
          en: 'Leads with human purpose before jargon and includes a 1-line GitHub About description + 1-paste Topics row right at the top.',
          id: 'Membuka dengan manfaat nyata yang membumi serta menyediakan deskripsi GitHub About + deretan Topics siap tempel di bagian atas.',
        },
      },
      {
        code: 'DRAWERS',
        title: {
          en: 'Progressive <details> Developer Drawers',
          id: 'Laci Lipat <details> untuk Teknis Developer',
        },
        desc: {
          en: 'Keeps the main scroll welcoming while housing setup commands, Mermaid architecture maps, and CLI tables neatly inside expandable drawers.',
          id: 'Menjaga halaman utama tetap lega sambil menyimpan perintah instalasi, diagram Mermaid, dan tabel CLI secara rapi di laci lipat.',
        },
      },
      {
        code: 'EN ⇄ ID',
        title: {
          en: 'True 1:1 English & Natural Indonesian Parity',
          id: 'Kesetaraan Utuh Inggris & Indonesia Alami',
        },
        desc: {
          en: 'Pairs README.md and README.id.md with bidirectional language switchers and warm, non-robotic Indonesian phrasing.',
          id: 'Menyandingkan README.md dan README.id.md dengan sakelar bahasa dua arah serta bahasa Indonesia yang luwes, bukan terjemahan kaku.',
        },
      },
    ],
    outlineId: [
      '1. Identitas Inti — Estetika Porcelain SaaS & Cerita Manusia di Awal',
      '2. Aturan Cerdas README Eksisting (Mode A vs. Mode B)',
      '3. Cetak Biru Banner SVG Gerak 2.5D Porcelain SaaS (920×236)',
      'Struktur Baku SVG Porcelain SaaS (Mode Gelap & Terang)',
      '4. Struktur Halaman V3 (README.md & README.id.md)',
      'Bagian 1 · Lapisan Pembaca Umum (Tanpa Blok Kode di Paruh Atas)',
      'Bagian 2 · Laci Lipat Teknis Developer (<details>)',
      'Bagian 3 · Penutup Hangat Khas @alamehan',
      '5. Daftar Periksa Verifikasi Wajib',
    ],
    scenarios: [
      {
        id: 'readme-upgrade',
        tabLabel: {
          en: 'Transform Dry Jargon README into Welcoming Showcase',
          id: 'Ubah README Kaku Jadi Pintu Depan Berkelas',
        },
        beforeTurns: {
          en: 'Dry wall of CLI flags',
          id: 'Tembok teks teknis kaku',
        },
        afterTurns: {
          en: 'Bilingual + 2.5D showcase',
          id: '2 bahasa + banner 2.5D',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Write a README for this repository.',
              id: 'Tolong buatkan README untuk repositori ini.',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: 'Dumps generic badges, robotic clichés ("blazingly fast"), broken relative links, and a long wall of terminal flags in English only.',
              id: 'Menumpuk klise promosi khas AI, tautan relatif rusak, dan daftar panjang argumen terminal dalam satu bahasa yang melelahkan dibaca.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'Upgrade this repo front door with alamehan-readme.',
              id: 'Perbarui halaman depan repo ini memakai alamehan-readme.',
            },
          },
          {
            role: {en: 'alamehan-readme · Complete Bilingual Showcase', id: 'alamehan-readme · Pintu Depan 2 Bahasa Utuh'},
            tone: 'ai-good',
            text: {
              en: 'Generates Light & Dark 2.5D kinetic SVG headers with embedded fonts, copy-ready GitHub About + Topics, human-first EN & ID narratives, collapsible developer architecture drawers, and 100% verified links.',
              id: 'Menghasilkan banner SVG gerak 2.5D Terang/Gelap berfont tertanam, GitHub About + Topics siap salin, cerita EN & ID yang ramah pembaca, laci arsitektur developer, dan 100% tautan terverifikasi.',
            },
            badges: [
              {en: 'Light/Dark 2.5D SVG', id: 'SVG 2.5D Terang/Gelap'},
              {en: 'README.md + README.id.md', id: '2 Bahasa EN + ID'},
              {en: 'Progressive Drawers', id: 'Laci Lipat Rapi'},
            ],
          },
        ],
      },
    ],
  },

  'alamehan-explainer': {
    slug: 'alamehan-explainer',
    badgeVariant: 'purple',
    category: {
      en: '20-Second Product Story & Contrast Schematic',
      id: 'Cerita Produk 20 Detik & Skema Kontras',
    },
    shortTitle: {
      en: 'Universal 20-Second Product Story & Split-Contrast Standard',
      id: 'Standar Cerita Produk 20 Detik & Skema Kontras Statis',
    },
    summary: {
      en: 'Distills any web app, CLI, or PRD into a calm 20-second Product Story — pairing verbatim builder origin archival (Original Itch) with a static Usual Way vs. Breakthrough schematic and ST0–ST6 brevity gates.',
      id: 'Menyuling aplikasi web, CLI, atau dokumen spesifikasi menjadi Cerita Produk 20 detik yang jernih — memadukan arsip keresahan asli pembuat (Original Itch) dengan diagram kontras Cara Umum vs. Terobosan serta gerbang kepadatan ST0–ST6.',
    },
    triggerExample: 'buatkan story.md (tfstory: 1) untuk produk ini',
    whenToUse: {
      en: 'When first-time visitors need to grasp why a product exists and what structural trade-off it eliminates in 20 seconds — without walls of documentation, single-role bias, or distracting animations.',
      id: 'Saat pengunjung baru perlu langsung menangkap alasan hadirnya sebuah produk dan masalah struktural yang dibereskannya dalam 20 detik — tanpa tembok teks panjang, bias satu profesi, atau animasi yang memecah fokus.',
    },
    pillarsTitle: {
      en: '4 Core Laws + 7 Hard Brevity Gates (ST0–ST6)',
      id: '4 Hukum Penulisan Inti + 7 Gerbang Kepadatan (ST0–ST6)',
    },
    pillars: [
      {
        code: 'ORIGIN ST0',
        title: {
          en: 'Verbatim Builder Itch -> Universal Tension',
          id: 'Catatan Keresahan Asli -> Masalah Universal',
        },
        desc: {
          en: 'Preserves the builder’s raw, unedited frustration word-for-word as archival proof while distilling a universal core angle free of single-job bias.',
          id: 'Menjaga catatan keresahan asli pembuat kata demi kata sebagai bukti otentik sekaligus menyuling sudut pandang lintas profesi yang relevan bagi semua orang.',
        },
      },
      {
        code: 'HOOK & BEATS',
        title: {
          en: '1-Sentence Hook + 3 Crisp Narrative Beats',
          id: '1 Kalimat Pembuka Tajam + 3 Inti Cerita',
        },
        desc: {
          en: 'Opens with real status-quo friction (never cookie-cutter "Stop..." templates or empty hype) followed by single-sentence Itch, Usual Way, and Breakthrough rows.',
          id: 'Dibuka dengan gesekan nyata di lapangan (tanpa pola kalimat seragam atau klaim promosi kosong) diikuti masing-masing 1 kalimat Keresahan, Cara Umum, dan Terobosan.',
        },
      },
      {
        code: '3 TOPOLOGIES',
        title: {
          en: 'Honest Split Schematic (Hierarchy · Pipeline · Hub)',
          id: 'Skema Kontras Jujur (Hierarki · Alur · Poros)',
        },
        desc: {
          en: 'Contrasts muted status-quo friction on the left against the product’s true structural engine (branching tree, sequential stages, or 1-to-N hub) on the right.',
          id: 'Menyandingkan kerumitan cara lama di sisi kiri dengan cara kerja struktural produk yang sesungguhnya (pohon cabang, tahapan beruntun, atau satu poros ke banyak hasil) di kanan.',
        },
      },
      {
        code: 'GATES ST1–ST6',
        title: {
          en: 'Strict Word Budgets & Bilingual Evergreen Parity',
          id: 'Batas Kata Ketat & Kesetaraan 2 Bahasa Awet',
        },
        desc: {
          en: 'Enforces 8–30 word single-sentence caps, 34–52 char schematic fit, zero volatile years/version numbers, and natural English + Indonesian parity.',
          id: 'Mengunci batas 8–30 kata satu kalimat, ukuran label skema anti-potong di layar kecil, bebas angka tahun/versi yang cepat basi, serta bahasa Inggris & Indonesia alami.',
        },
      },
    ],
    outlineId: [
      '1. Filosofi Dasar — Kenapa Banyak Penjelasan Produk Gagal Dipahami',
      '2. 5 Hukum Penulisan Wajib (Tanpa Bias Satu Profesi & Tanpa Hype)',
      '3. Deteksi Otomatis Format Keluaran (Mode A tfstory: 1 vs. Mode B)',
      '4. 7 Gerbang Batas Kata & Kepadatan (ST0–ST6)',
      '5. Templat Resmi Kapsul story.md (tfstory: 1)',
      '6. Urutan Kerja Saat Dijalankan pada Satu atau Banyak Produk',
    ],
    scenarios: [
      {
        id: 'explainer-story',
        tabLabel: {
          en: 'Distill Complex PRD into a 20-Second Product Story',
          id: 'Suling PRD Panjang Jadi Cerita Produk 20 Detik',
        },
        beforeTurns: {
          en: 'Vague tagline or 5-page essay',
          id: 'Slogan kabur atau esai panjang',
        },
        afterTurns: {
          en: '20s schematic + ST0–ST6 pass',
          id: 'Skema 20 detik + lulus ST0–ST6',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Create a quick product overview from our PRD so visitors immediately get what this app does.',
              id: 'Buatkan ringkasan produk dari PRD ini supaya pengunjung baru langsung paham gunanya.',
            },
          },
          {
            role: {en: 'Generic AI', id: 'AI Biasa'},
            tone: 'ai-bad',
            text: {
              en: 'Writes promotional clichés ("revolutionary all-in-one platform"), leaks internal architecture acronyms, and dumps four long paragraphs in one language.',
              id: 'Menulis kalimat brosur klise ("platform revolusioner serbabisa"), membocorkan singkatan teknis internal, dan menumpuk empat paragraf panjang yang melelahkan.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: 'Use alamehan-explainer to craft story.md from this PRD and FLOWS.',
              id: 'Gunakan alamehan-explainer untuk menyusun story.md dari PRD dan FLOWS ini.',
            },
          },
          {
            role: {
              en: 'alamehan-explainer · Verified 20s Product Story',
              id: 'alamehan-explainer · Cerita Produk 20 Detik Teruji',
            },
            tone: 'ai-good',
            text: {
              en: 'Archives your verbatim Original Itch, selects the honest topology (Hierarchy / Pipeline / Hub), writes a high-tension 1-sentence hook + 3 single-sentence beats + 4 cross-role pills in EN & ID, and passes ST0–ST6.',
              id: 'Mengarsipkan catatan Original Itch asli, memilih topologi skema paling jujur (Hierarki / Alur / Poros), merangkai 1 kalimat pembuka tajam + 3 inti cerita + 4 pil skenario lintas peran dalam EN & ID, serta lulus penuh ST0–ST6.',
            },
            badges: [
              {en: 'Verbatim Origin (ST0)', id: 'Arsip Asli (ST0)'},
              {en: 'Static Contrast Schematic', id: 'Skema Kontras Tenang'},
              {en: 'Bilingual EN + ID', id: 'Dwibahasa EN + ID'},
            ],
          },
        ],
      },
    ],
  },
};

/**
 * Evergreen resolver: returns rich curated showcase metadata when present, or
 * synthesizes complete, balanced metadata automatically from `ParsedSkillRecord`
 * whenever a brand-new `skills/<slug>/SKILL.md` is added to the folder!
 */
export function resolveSkillShowcase(skill: ParsedSkillRecord): SkillShowcaseMeta {
  const curated = CURATED_SKILL_META[skill.slug];
  if (curated) return curated;

  const h2s = skill.headings.filter(h => h.level === 2);
  const h3s = skill.headings.filter(h => h.level === 3);
  const combinedHeadings = [...h2s, ...h3s].slice(0, 4);
  const autoPillars: SkillHighlightCard[] = combinedHeadings.map((h, idx) => ({
    code: `SEC 0${idx + 1}`,
    title: {en: h.text, id: h.text},
    desc: {
      en: `Structured section from ${skill.slug}/SKILL.md — inspect the outline below for full execution rules.`,
      id: `Bagian terstruktur dari ${skill.slug}/SKILL.md — lihat rincian bab di bawah untuk aturan lengkapnya.`,
    },
  }));

  return {
    slug: skill.slug,
    badgeVariant: 'info',
    category: {
      en: 'Portable Single-File Skill',
      id: 'Skill Satu-File Portabel',
    },
    shortTitle: {
      en: skill.title,
      id: skill.title,
    },
    summary: {
      en: skill.description || `Self-contained AI agent skill (${skill.slug}).`,
      id: skill.description || `Panduan kerja mandiri satu-file untuk agen AI (${skill.slug}).`,
    },
    triggerExample: skill.slug,
    whenToUse: {
      en: skill.description || `Attach or invoke ${skill.slug} whenever running this workflow.`,
      id: skill.description || `Panggil atau lampirkan ${skill.slug} saat membutuhkan alur kerja ini.`,
    },
    pillarsTitle: {
      en: 'Core Sections Discovered in SKILL.md',
      id: 'Bagian Inti di Dalam SKILL.md',
    },
    pillars: autoPillars,
    outlineId: skill.headings.map(h => h.text),
    scenarios: [
      {
        id: `${skill.slug}-default`,
        tabLabel: {
          en: `Manual Prompting vs. ${skill.slug}`,
          id: `Prompt Manual vs. ${skill.slug}`,
        },
        beforeTurns: {
          en: 'Repeated manual instructions',
          id: 'Instruksi berulang manual',
        },
        afterTurns: {
          en: '1 portable SKILL.md',
          id: '1 SKILL.md siap pakai',
        },
        before: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-raw',
            text: {
              en: 'Re-explaining workflow rules, edge cases, and verification steps from scratch in a new chat.',
              id: 'Menjelaskan ulang aturan alur kerja, celah risiko, dan langkah pengecekan dari nol di setiap sesi baru.',
            },
          },
        ],
        after: [
          {
            role: {en: 'You', id: 'Kamu'},
            tone: 'user-cmd',
            text: {
              en: `Run ${skill.slug}`,
              id: `Jalankan ${skill.slug}`,
            },
          },
          {
            role: {en: skill.slug, id: skill.slug},
            tone: 'ai-good',
            text: {
              en: skill.description || 'Executes the complete self-contained workflow consistently from a single SKILL.md file.',
              id: skill.description || 'Menjalankan seluruh standar kerja secara konsisten dari satu file SKILL.md mandiri.',
            },
            badges: [
              {en: '1 Skill = 1 SKILL.md', id: '1 Skill = 1 SKILL.md'},
              {en: `${skill.lineCount} lines`, id: `${skill.lineCount} baris`},
            ],
          },
        ],
      },
    ],
  };
}
