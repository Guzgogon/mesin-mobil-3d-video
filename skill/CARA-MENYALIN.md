# Cara menyalin skill ini ke AI Anda

Skill ini satu folder (`skill/`) berisi `SKILL.md`. File itu adalah resep lengkapnya; AI yang membacanya bisa membuat video mesin 3D yang sama tanpa perlu bertanya. Yang perlu Anda lakukan: pindahkan folder itu ke tempat AI Anda membaca skill, atau tempel isinya ke kolom instruksi.

## 1. Salin filenya dulu
Ambil [skill/SKILL.md](SKILL.md) dari proyek ini. Kalau perlu membawa hasil persisnya, salin juga `index.html`, `main.js`, `TUTORIAL.md`, `server.js`, dan `Dockerfile` ke folder proyek AI Anda. Skill-nya sendiri cukup satu file.

Nama foldernya biarkan `mesin-3d-prosedural/` (atau `skill/`), isi `SKILL.md` di dalamnya. Jangan mengubah dua baris di antara `---` paling atas (`name:` dan `description:`) — itu yang dibaca AI untuk tahu kapan skill dipakai.

## 2. Claude Code
Taruh foldernya di salah satu tempat:
- Khusus proyek: `.claude/skills/mesin-3d-prosedural/SKILL.md`
- Untuk semua proyek di komputer itu: `~/.claude/skills/mesin-3d-prosedural/SKILL.md`

Lalu minta biasa, misalnya "buat video animasi 3D cara kerja gearbox potret 9:16 pakai skill mesin-3d-prosedural". Claude Code membaca deskripsi skill dan memuat `SKILL.md` sendiri.

## 3. Claude (web / aplikasi)
1. Buka **Settings → Capabilities → Skills** (nama menu bisa sedikit berbeda, cari "Skills").
2. Pilih **Upload skill**, lalu unggah file ZIP berisi folder skill (folder dengan `SKILL.md` di dalamnya). Kalau unggahan ditolak, coba ZIP yang `SKILL.md`-nya langsung di akar.
3. Aktifkan skill-nya, lalu mulai chat dan sebut namanya: "pakai skill mesin-3d-prosedural untuk video roller coaster".

Alternatif tanpa unggah: buat Proyek, tempel seluruh isi `SKILL.md` ke **Project instructions**, lalu lampirkan `index.html` dan `main.js` ke proyek itu sebagai contoh hasil.

## 4. ChatGPT
ChatGPT tidak membaca folder skill seperti Claude Code. Ada dua cara yang bekerja:
- **Custom GPT / Projects**: tempel seluruh isi `SKILL.md` ke kolom Instructions, lalu unggah `index.html` dan `main.js` sebagai *Knowledge* (kalau tersedia) atau lampirkan di chat pertama.
- **Chat biasa**: lampirkan `SKILL.md` ke chat, lalu tulis "Ikuti lampiran ini sebagai resep; buat video cara kerja mesin uap potret 9:16".

## 5. Gemini / Gemini CLI
- **Gem**: tempel isi `SKILL.md` ke Instructions Gem, simpan; Anda tinggal memilih Gem itu tiap ingin membuat video.
- **Gemini CLI**: kalau versi Anda mendukung folder skill, letakkan di `.gemini/skills/mesin-3d-prosedural/SKILL.md`; kalau tidak, taruh `SKILL.md` di akar proyek dan sebut "baca SKILL.md lalu kerjakan" di prompt.

## 6. AI lain (Cursor, Copilot, agent lain)
Pada dasarnya sama: AI butuh (a) isi `SKILL.md` sebagai instruksi dan (b) proyek tempat ia menulis kode.
- **Cursor**: salin isi `SKILL.md` ke `.cursor/rules/mesin-3d-prosedural.mdc` (atau letakkan di `.cursor/skills/mesin-3d-prosedural/SKILL.md` bila versi Anda mendukung skills).
- **GitHub Copilot**: letakkan `SKILL.md` di `.github/` dan sebut di `AGENTS.md`/`copilot-instructions.md`: "Sebelum membuat video 3D, baca skill di `.github/SKILL.md`."
- **Agent tanpa dukungan skill**: tempel isi `SKILL.md` ke system prompt/custom instruction, atau kirim sebagai pesan pertama.

## 7. Supaya hasilnya persis sama
Skill memuat angka final, jadi AI yang mengikutinya akan mendekati hasil di proyek ini. Tiga hal yang paling menentukan:
1. **Ikuti bagian 1–3 apa adanya** (satu kanvas + `preserveDrawingBuffer`, material toon 4 tingkat + outline, tanpa PBR/tone mapping).
2. **Jangan ubah kinematika** di bagian 7; itu yang membuat piston, klep, cam, dan rantai terlihat benar.
3. **Minta AI mengecek dengan hook `window.__engine(n)`** di bagian 13, lalu bandingkan posisi dan tangkapan layar. Kalau ada part melayang atau menumpuk, tunjuk bagian 12 (jebakan) — perbaikannya sudah tertulis di sana.

Setelah AI selesai menulis `index.html` + `main.js`, jalankan di browser (atau pratinjau FreeMilk) dan tekan **Rekam** untuk mendapatkan video. Kalau memakai server + Dockerfile, pastikan hosting-nya menjalankan server (cek `/healthz`), bukan hanya menyajikan file statis.


## 8. Skill kedua — cara kerja AI (`skill-kerja/`)
Ada dua skill di repo ini:
| Folder | Isi | Untuk apa |
|---|---|---|
| `skill/` | `SKILL.md` + `VARIAN.md` + `GAYA.md` + `DAFTAR-MESIN.md` + `PANGGUNG.md` + `INSTALASI.md` + `resep/` | Resep video mesin 3D (isi + varian + gaya + katalog + panggung + instalasi + angka per mesin) |
| `skill-kerja/` | `SKILL.md` + `PELAJARAN.md` | Cara kerja AI: baca repo tuntas, kerjakan sampai selesai, verifikasi, belajar mandiri (cara) |

Pasang keduanya dengan cara yang sama: untuk Claude Code taruh `skill-kerja/` di `.claude/skills/tuntas-baca-repo/` (harus berisi `SKILL.md` dan `PELAJARAN.md`), lalu sebut namanya: "pakai skill tuntas-baca-repo dan mesin-3d-prosedural". Untuk AI yang hanya punya kotak instruksi, tempel isi `skill-kerja/SKILL.md` ke system/custom instruction, sedangkan `skill-kerja/PELAJARAN.md` dilampirkan atau ditempel di chat pertama. `PELAJARAN.md` harus bisa ditulis AI Anda (di repo/catatan proyeknya) supaya pelajarannya bertambah tiap sesi.
