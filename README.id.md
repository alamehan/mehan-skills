<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme-header-light.svg" />
    <img alt="Mehan Skills — @alamehan 2.5D kinetic banner" src="./assets/readme-header-light.svg" width="100%" />
  </picture>

  <p>
    <a href="./README.md">← English</a> · <strong>Bahasa Indonesia</strong>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="https://alamehan.github.io/mehan-skills/"><strong>✨ Buka Live Studio</strong></a> ·
    <a href="./SKILLS.html">SKILLS.html Offline</a> ·
    <a href="./skills">Daftar Skill</a> ·
    <a href="https://alamehan.github.io">Portfolio</a> ·
    <a href="./LICENSE">Lisensi MIT</a>
  </p>
</div>

> ⚡ Playbook satu-file yang memandu AI menguji ide bebas bias, menjaga kualitas kode, merapikan repo & menyusun cerita produk serta dokumentasi — crafted by @alamehan
>
> `ai-agents` `agent-skills` `prompt-engineering` `claude-code` `cursor` `antigravity` `developer-tools` `software-quality`

---

## Kenapa Mehan Skills Dibuat

Setiap kali memulai proyek baru atau membuka sesi obrolan AI baru, mengulang standar kerja yang sama — bagaimana menguji ide agar bebas bias dan tidak kebablasan, memastikan tampilan dan kode patuh pada sistem desain resmi, merapikan struktur folder tanpa merusak fitur yang sudah jalan, hingga merangkum cerita produk 20 detik dan menyelaraskan dokumentasi sebelum rilis — memakan banyak waktu dan rawan melenceng kalau aturannya hanya tersimpan di riwayat obrolan lama.

**Mehan Skills** merangkum alur kerja Product Design dan Product Engineering dari **[M. Raihan Rafiiful Allaam (@alamehan)](https://alamehan.github.io)** ke dalam **buku panduan satu file yang praktis**, didampingi **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)** interaktif (tersedia juga 100% offline lewat **[SKILLS.html](./SKILLS.html)**) yang dibangun resmi di atas **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)**.

---

## Langsung Coba Sekarang

| Apa yang ingin kamu lakukan | Buka bagian ini |
|---|---|
| **Menjelajahi seluruh koleksi skill, mencoba simulasi Before vs. After & menyalin prompt pasang 1-klik** | Kunjungi **[alamehan.github.io/mehan-skills](https://alamehan.github.io/mehan-skills/)** |
| **Membuka aplikasi Studio secara penuh tanpa koneksi internet** | Unduh lalu klik dua kali **[SKILLS.html](./SKILLS.html)** |
| **Membaca atau melampirkan file panduan mandiri langsung ke ruang chat AI** | Telusuri **[folder skills](./skills)** |
| **Melihat sistem desain UI & warna yang mentenagai Studio ini** | Kunjungi **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)** ([GitHub](https://github.com/alamehan/mehan-design-system)) · **[Portfolio](https://alamehan.github.io)** |

---

## Keunggulan Utama

- **Murni Satu File Utuh per Skill:** Setiap panduan tersimpan lengkap di dalam satu file Markdown berisi aturan kerja, cetakan visual, hingga langkah pengecekan — bisa langsung dipakai tanpa instalasi tambahan.
- **Studio Interaktif Lintas Semua Skill (Web & Offline):** Jelajahi seluruh skill dalam Bahasa Indonesia atau Inggris, nyaman di mode Terang maupun Gelap, lengkap dengan daftar isi per bab dan simulasi perbandingan Before vs. After.
- **Kualitas Produk & Rekayasa dari Hulu ke Hilir:** Memandu asisten AI menguji ide secara jujur, memisahkan nilai nyata dari fitur berlebih, membangun lewat jalur komponen resmi, melacak akar masalah, dan memeriksa rilis dengan kacamata segar.
- **Perapihan Proyek Aman, Cerita Produk 20 Detik & Dokumentasi Ramah:** Menata ulang folder repositori yang kusut tanpa mematahkan aplikasi, menyuling spesifikasi panjang menjadi skema kontras produk 20 detik, serta merancang halaman depan proyek dua bahasa dengan tipografi desainer asli.

---

## Detail Teknis & Panduan Developer

<details>
<summary><strong>🛠️ Cara Pasang Cepat — Aktif Otomatis Global &amp; Lampiran Manual</strong></summary>

### Cara 1 · Aktif Otomatis di Semua Proyek Lokal (Antigravity, Claude Code, Cursor)
Salin prompt instalasi 1-klik dari **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/#setup)**, atau kloning repositori ini satu kali lalu hubungkan `./skills` ke folder skill global asisten AI-mu (`~/.gemini/config/skills` untuk Antigravity, `~/.claude/skills` untuk Claude Code, atau `~/.cursor/skills` untuk Cursor):

```powershell
# Windows PowerShell (tanpa perlu akses Administrator)
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — atau ganti ke ~/.claude/skills / ~/.cursor/skills
New-Item -ItemType Directory -Force -Path "$HOME\.gemini\config" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.gemini\config\skills" -Target "$PWD\skills"
```

```bash
# macOS / Linux
git clone https://github.com/alamehan/mehan-skills.git
cd mehan-skills

# Antigravity (~/.gemini/config/skills) — atau ganti ke ~/.claude/skills / ~/.cursor/skills
mkdir -p "$HOME/.gemini/config"
ln -sfn "$PWD/skills" "$HOME/.gemini/config/skills"
```

### Cara 2 · Lampirkan Manual 1 File (Claude Web, ChatGPT, Cursor, Codex)
Lampirkan langsung 1 file `SKILL.md` dari folder [`skills/`](./skills) (atau salin dalam 1 klik lewat [Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)) bersama repositori targetmu.

</details>

<details>
<summary><strong>🏗️ Katalog Skill, Arsitektur Studio &amp; Struktur Folder</strong></summary>

```mermaid
flowchart LR
  skills["skills/*/SKILL.md<br/>Gudang Skill Satu-File"] --> global["~/.gemini/config/skills<br/>(Aktif Otomatis Global)"]
  skills --> loader["vite-skills-plugin.ts<br/>(virtual:mehan-skills)"]
  ds["@astryxdesign/core + @mehan/astryx<br/>(Mehan Design System)"] --> studio["src/<br/>Mehan Skills Studio"]
  loader --> studio
  studio --> web["dist/<br/>GitHub Pages"]
  studio --> single["SKILLS.html<br/>100% Offline Satu-File"]
```

| Jalur | Peran |
|---|---|
| [`skills/alamehan-playbook/SKILL.md`](./skills/alamehan-playbook/SKILL.md) | Suite 8 hukum inti & 12+0 alur kerja untuk uji ide bebas bias, kepatuhan jalur resmi, debug akar masalah, cek layar responsif nyata, arsitektur *evergreen*, *sync* dokumen `git diff`, & audit rilis `0%` memori (`playbook`). |
| [`skills/alamehan-repo-tidy/SKILL.md`](./skills/alamehan-repo-tidy/SKILL.md) | Panduan merapikan struktur repositori secara menyeluruh dengan pelacakan referensi dan pembuktian build/tes. |
| [`skills/alamehan-readme/SKILL.md`](./skills/alamehan-readme/SKILL.md) | Cetakan banner SVG 2.5D `Porcelain SaaS` berfont desainer asli, kalimat *GitHub About*, dan standar kesetaraan 2 bahasa (`EN`/`ID`). |
| [`skills/alamehan-explainer/SKILL.md`](./skills/alamehan-explainer/SKILL.md) | Standar *Product Story* dua bahasa 20 detik, arsip kata demi kata `## Original Itch`, & diagram skematik kontras statis (`hierarchy`, `pipeline`, `hub`) dengan gerbang kepadatan dan *evergreen* `ST0–ST6`. |
| [`SKILLS.html`](./SKILLS.html) | Peluncur Studio interaktif satu-file `100%` *offline* (kembaran simetris `STUDIO.html` di `mehan-design-system`). |
| [`src/`](./src) & [`vite-skills-plugin.ts`](./vite-skills-plugin.ts) | Kode sumber Studio resmi `@astryxdesign/core` + `@mehan/astryx` & pemuat otomatis `skills/*/SKILL.md`. |
| [`tests/`](./tests) | Tes unit paritas katalog & kebersihan publik (Vitest) + tes visual & aksesibilitas WCAG 2.2 AA Playwright (`chromium` & `webkit`). |
| [`CLAUDE.md`](./CLAUDE.md) & [`AGENTS.md`](./AGENTS.md) | Pipeline verifikasi (`pnpm verify`) dan 3 aturan baku penulisan skill. |

</details>

<details>
<summary><strong>🧭 Pengembangan Studio &amp; Aturan Penambahan Skill</strong></summary>

- **Tambah Skill Baru Tanpa Ribet (*Zero-Drift*):** Buat `skills/<slug-baru>/SKILL.md` (`git add`), daftarkan ringkasan & simulasi dwibahasa (`EN` & `ID`) di `src/data/skillShowcaseMeta.ts`, cantumkan di `README.md` & `README.id.md`, lalu jalankan `pnpm verify` — `virtual:mehan-skills` otomatis memetakan seluruh skill terlacak Git beserta tes paritas bahasanya.
- **Bebas Path Spesifik Perangkat:** Semua contoh perintah memakai `$PWD` dan `$HOME`. Lihat [`AGENTS.md`](./AGENTS.md) dan [`CLAUDE.md`](./CLAUDE.md) untuk panduan lengkap.

</details>

---

Dirancang dan dibangun sepenuh hati oleh **[M. Raihan Rafiiful Allaam (@alamehan)](https://alamehan.github.io)** — *Product Designer & Product Engineer*. Dirilis di bawah [Lisensi MIT](./LICENSE) (lihat [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).
