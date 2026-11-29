<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme-header-light.svg" />
    <img alt="Mehan Skills — @alamehan 2.5D kinetic banner" src="./assets/readme-header-light.svg" width="100%" />
  </picture>

  <p>
    <a href="./README.md">← English</a> · <strong>Bahasa Indonesia</strong>
    &nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="https://alamehan.github.io/mehan-skills/"><strong>🌐 Buka Live Studio</strong></a> ·
    <a href="./SKILLS.html">SKILLS.html Offline</a> ·
    <a href="./skills">Daftar Skill</a> ·
    <a href="https://alamehan.github.io">Portfolio</a> ·
    <a href="./LICENSE">Lisensi MIT</a>
  </p>
</div>

> ⚡ Playbook satu-file yang memandu AI menguji ide bebas bias, menjaga kualitas kode, merapikan repo & menulis dokumentasi — crafted by @alamehan
>
> `ai-agents` `agent-skills` `prompt-engineering` `claude-code` `cursor` `antigravity` `developer-tools` `software-quality`

---

## Kenapa Mehan Skills Dibuat

Setiap kali memulai proyek baru atau membuka sesi obrolan AI baru, mengulang standar kerja yang sama — bagaimana menguji ide agar bebas bias dan tidak kebablasan (*over-engineering*), memastikan UI dan kode patuh pada Design System resmi, merapikan struktur folder tanpa merusak fitur yang sudah jalan, hingga menyelaraskan seluruh dokumentasi sebelum rilis — memakan banyak waktu dan rawan melenceng kalau aturannya hanya tersimpan di riwayat chat lama.

**Mehan Skills** merangkum alur kerja Product Design dan Product Engineering dari **[M. Raihan Rafiiful Allaam (`@alamehan`)](https://alamehan.github.io)** ke dalam **buku panduan satu file yang praktis** (`1 Skill = 1 SKILL.md`), didampingi **[Mehan Skills Studio](https://alamehan.github.io/mehan-skills/)** interaktif (tersedia juga `100%` *offline* lewat **[`SKILLS.html`](./SKILLS.html)**) yang dibangun resmi di atas **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)**.

---

## Langsung Lihat & Coba Sekarang

| Apa yang ingin kamu lakukan | Buka bagian ini |
|---|---|
| **Menjelajahi seluruh koleksi skill, mencoba simulasi Before vs. After & menyalin prompt instalasi 1-klik** | Buka **[Mehan Skills Studio (`alamehan.github.io/mehan-skills`)](https://alamehan.github.io/mehan-skills/)** *(atau klik ganda **[`SKILLS.html`](./SKILLS.html)** secara offline)* |
| **Menguji ide tanpa bias, menggarap & melacak akar bug lewat jalur resmi, menjaga repo *evergreen*, *sync* dokumen & audit rilis `0%` memori (`playbook`)** | Buka **[`alamehan-playbook`](./skills/alamehan-playbook/SKILL.md)** |
| **Merapikan struktur folder proyek yang berantakan tanpa bikin error** | Buka **[`alamehan-repo-tidy`](./skills/alamehan-repo-tidy/SKILL.md)** |
| **Membuat halaman depan GitHub 2 bahasa yang ramah & beranimasi 2.5D** | Buka **[`alamehan-readme`](./skills/alamehan-readme/SKILL.md)** |
| **Melihat standar desain UI & mesin warna OKLCH yang mentenagai Studio ini** | Kunjungi **[Mehan Design System](https://alamehan.github.io/mehan-design-system/)** · **[Portfolio](https://alamehan.github.io)** |

---

## Keunggulan Utama

- **Murni Satu File Utuh (`Nol Dependensi` untuk Pemakai Skill):** Setiap skill tersimpan lengkap di dalam satu file `SKILL.md` (berisi panduan, templat visual, hingga gerbang pengecekan) — menautkan folder `./skills` tidak memerlukan `npm install`.
- **Studio Interaktif Lintas Semua Skill (`Web Live` + `SKILLS.html` Offline):** Dibangun resmi memakai `@astryxdesign/core` + `@mehan/astryx` (`Porcelain SaaS` Terang/Gelap, `ID`/`EN`, WCAG 2.2 AA), dilengkapi panggung distilasi 2.5D level vault, arena simulasi `Before vs. After` untuk seluruh skill + `Mode Panggung` (*Focus Stage*), pembaca garis besar bab otomatis, dan tautan langsung (`#skills/<slug>`, `#simulator/<slug>`).
- **Playbook Kualitas Ideasi hingga Pra-Rilis (`alamehan-playbook`):** Cukup ketik `playbook` untuk mengakses 8 hukum inti dan 12+0 alur kerja — dari uji ide *first principles* & penyaring nilai vs. fitur sampah (*anti-bloat*), implementasi jalur resmi, debug akar masalah, cek layar responsif nyata, arsitektur *evergreen*, *sync* dokumen `git diff`, hingga audit subagen `0%` memori.
- **Perapihan Repo Aman (`alamehan-repo-tidy`) & Dokumentasi Dwibahasa (`alamehan-readme`):** Menata ulang struktur folder kusut dengan paritas build/tes `100%` serta menyusun README Inggris + Indonesia yang hangat berfont desainer asli.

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
| [`SKILLS.html`](./SKILLS.html) | Peluncur Studio interaktif satu-file `100%` *offline* (kembaran simetris `STUDIO.html` di `mehan-design-system`). |
| [`src/`](./src) & [`vite-skills-plugin.ts`](./vite-skills-plugin.ts) | Kode sumber Studio resmi `@astryxdesign/core` + `@mehan/astryx` & pemuat otomatis `skills/*/SKILL.md`. |
| [`tests/`](./tests) | Tes unit paritas katalog & kebersihan publik (Vitest) + tes visual & aksesibilitas WCAG 2.2 AA Playwright (`chromium` & `webkit`). |
| [`CLAUDE.md`](./CLAUDE.md) & [`AGENTS.md`](./AGENTS.md) | Pipeline verifikasi (`pnpm verify`) dan 3 aturan baku penulisan skill. |

</details>

<details>
<summary><strong>🧭 Pengembangan Studio &amp; Aturan Penambahan Skill</strong></summary>

- **Tambah Skill Baru Tanpa Ribet (*Zero-Drift*):** Buat `skills/<slug-baru>/SKILL.md`, cantumkan di `README.md` & `README.id.md`, lalu jalankan `pnpm verify` — `virtual:mehan-skills` otomatis menampilkannya di seluruh tampilan Studio dan tes.
- **Bebas Path Spesifik Perangkat:** Semua contoh perintah memakai `$PWD` dan `$HOME`. Lihat [`AGENTS.md`](./AGENTS.md) dan [`CLAUDE.md`](./CLAUDE.md) untuk panduan lengkap.

</details>

---

Dirancang dan dibangun sepenuh hati oleh **[M. Raihan Rafiiful Allaam (`@alamehan`)](https://alamehan.github.io)** — *Product Designer & Product Engineer*. Dirilis di bawah [Lisensi MIT](./LICENSE) (lihat [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).
