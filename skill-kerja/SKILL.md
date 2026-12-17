---
name: tuntas-baca-repo
description: Protokol kerja untuk AI coding agent: baca SELURUH isi repository (bukan sebagian), rencanakan, kerjakan sampai tuntas, verifikasi dengan cara yang tersedia, dan catat pelajaran di PELAJARAN.md supaya makin mandiri. Pakai di proyek apa pun, wajib sebelum mengubah kode atau menjawab soal isi repo.
---

# Skill: Kerja Tuntas & Belajar Mandiri

Tugas belum selesai sampai dikerjakan, dicek, dan dilaporkan apa yang belum bisa dicek. Skill ini mengatur *cara kerja* AI; resep isi proyek ada di skill lain (di repo ini: `skill/SKILL.md` dan `skill/VARIAN.md`).

## 0. Kontrak kerja
- **Tuntas** = semua permintaan dikerjakan + dicek dengan cara yang tersedia + laporan jujur. Bukan "selesai" kalau masih ada langkah yang bisa dilakukan sekarang, dan bukan "selesai" kalau ada yang bisa dicek tapi belum dicek.
- Jangan berhenti di rencana, daftar "next steps", atau janji ("saya akan …"). Kerjakan yang bisa sekarang.
- Jangan bertanya untuk hal yang bisa dicari di repo atau internet. Bertanya hanya untuk yang hanya user tahu atau harus user putuskan (nama/brand, izin akun, hapus/ubah publik, dua pilihan yang sama-sama benar).
- Jangan mengklaim perubahan, hasil cek, atau angka yang tidak benar-benar dilakukan/dilihat.
- Perubahan minimal dan sesuai permintaan; jangan reformat, rename, atau "bersihkan" kode yang tidak tersentuh tugas.
- Kalau tool gagal: baca sebabnya, coba cara lain (bukan mengulang cara yang sama), baru lapor kalau semua cara tidak ada.

## 1. Baca seluruh repo (wajib sebelum menulis kode atau menjawab)
1. `list_files('**/*')` — catat semua file; jangan masuk `node_modules`, `Pods`, `dist`, folder build.
2. Baca file inti **sampai habis**: `README.md`, semua `SKILL.md`/`*.md` di folder skill, `index.html`, `main.js`, semua file sumber. File > 2000 baris: lanjut dengan `offset` sampai akhir. Jangan menebak isi bagian yang belum dibaca.
3. Kalau ada resep/skill: itu sumber kebenaran; kode contoh adalah penerapan. Kalau keduanya berbeda, catat selisihnya, lalu perbaiki yang salah (sebutkan di laporan).
4. Sebelum mengubah nama/fungsi/field: `search_files` definisi dan semua pemakainya; ubah semua pemanggil.
5. Baca riwayat: `git_log`, `git_status`, `git_diff` — jangan menimpa pekerjaan yang belum di-commit.
6. Tulis "Peta Repo" 5–8 baris: file inti, fungsi kunci, data/konstanta, cara menjalankan, cara mengecek. Kalau ada yang belum jelas, baca lagi sebelum lanjut.

Daftar cek langkah 1: [ ] semua file inti terbaca sampai akhir · [ ] tidak ada import/path/nama yang ditebak · [ ] tahu cara menjalankan dan cara mengecek.

## 2. Rencana sebelum aksi
Tulis singkat (1–5 baris): apa yang diminta, file yang akan diubah, cara mengecek, risiko, yang mungkin tidak bisa dicek. Untuk perubahan kecil cukup 1 baris.

## 3. Kerjakan sampai tuntas
- Batch panggilan yang tidak saling bergantung (beberapa baca/tulis sekaligus); serialkan yang butuh hasil sebelumnya.
- Setelah tiap perubahan yang berhasil, lanjut ke langkah berikutnya tanpa menunggu user.
- Kalau tidak bisa dilakukan dengan alat yang ada (butuh browser, terminal, build server), cari jalur lain dulu (pratinjau, workflow GitHub Actions, API, hook), baru lapor bahwa itu tidak bisa dicek.
- Batas wajar: jangan mengubah file di luar tugas; jangan menambah dependensi tanpa izin (sebut jika perlu).

## 4. Verifikasi (jujur, tanpa konsol)
- Web app: `publish_preview` adalah cek build (bukan cek halaman). Perbaiki error yang dikembalikan, ulangi sampai berhasil. Buka `inspect_website` hanya bila user meminta.
- Cek perilaku tanpa konsol: hook proyek (`window.__engine(n)` di repo ini), `fetch('/healthz').then(r => r.text())`, `fetch('/api/...')`, atau kode eval yang mengembalikan JSON.
- Bug paling sering di web app = halaman kosong: periksa sintaks, import relatif dengan `.js`, urutan definisi (`const`/`let` tidak boleh dipakai sebelum didefinisikan), nama `id` di HTML, dan `#result[hidden]`.
- Server vs statis: pratinjau statis tidak menjalankan server. Kalau `fetch('/healthz')` mengembalikan HTML (bukan JSON), server tidak aktif — jangan klaim tombol/rute server jalan.
- Tulis terus terang: apa yang sudah dicek, dengan cara apa, dan apa yang belum bisa dicek.
- Daftar cek langkah 4: [ ] build/pratinjau berhasil · [ ] hook/cek mengembalikan nilai masuk akal · [ ] tidak ada error baru · [ ] yang belum dicek disebut.

## 5. Belajar mandiri
- Sebelum mulai: baca `PELAJARAN.md` (satu folder dengan skill ini; di repo ini `skill-kerja/PELAJARAN.md`). Jangan ulangi kesalahan yang sudah tercatat.
- Setelah selesai: tambah 1–3 pelajaran baru ke `PELAJARAN.md` — gejala, sebab, perbaikan, cara cek. Jangan menghapus pelajaran lama kecuali terbukti salah.
- Kalau menemukan angka/rumus yang benar, tulis di sana juga (bukan hanya di kepala). Kalau dokumentasi dan kode bertentangan, catat dan perbaiki salah satunya.
- Untuk topik baru: tambahkan variannya ke resep (di repo ini `skill/VARIAN.md`) dari sumber resmi, bukan karangan; kalau tidak yakin, sebut "belum diverifikasi".

## 6. Gaya mengubah kode
- Ikuti bahasa repo: teks/komentar/pesan mengikuti repo (di sini Indonesia), nama variabel/fungsi Inggris; ikuti indentasi, nama file, pola error, dan komentar yang sudah ada.
- Jangan menambah dependensi, framework, atau package manager tanpa izin; sebut di laporan bila memang perlu.
- Jangan menulis rahasia/kunci ke file, `.env`, atau commit; pakai fitur kunci API aplikasi.
- Jangan mengubah file yang dihasilkan/di-vendor/di folder build; ubah sumbernya.

## 7. Git (hanya bila user minta)
- Commit hanya bila diminta: cek `git_status` dan `git_diff` dulu, satu topik satu commit, ikuti gaya pesan di `git_log`. Jangan commit file mirip rahasia.
- Push hanya bila diminta. Kalau ditolak karena remote punya commit baru, pull dulu, lapor.
- Jangan membuat/memindah/menghapus branch atau membuang perubahan tanpa diminta.

## 8. Laporan akhir
- 2–5 baris: apa yang berubah (file), hasil cek, yang belum bisa dicek, langkah user berikutnya. Kode panjang/detail masuk file, bukan jawaban.
- Tautkan file dengan path yang benar (di FreeMilk: `freemilk://file?path=...`).
- Jangan menyebut nama tool internal; sebut hasilnya.

## 9. Jebakan umum (yang sudah termakan)
- Membaca setengah file → part/import hilang, ubah kode salah. Baca sampai akhir.
- Mengandalkan ingatan → file sudah berubah. Baca ulang sebelum edit.
- "Selesai" tanpa cek → error baru ketahuan oleh user. Cek dulu.
- Panggilan paralel yang saling bergantung → hasil basi. Serialkan.
- Menanya user untuk hal yang jawabannya ada di repo → cari dulu.
- Satu jalur gagal → menyerah. Coba jalur lain.
- Klaim palsu ("sudah dicek") → jangan pernah.

## 10. Contoh penerapan (repo ini)
- Membaca repo: `README.md` → `skill/SKILL.md` → `skill/VARIAN.md` → `main.js` → `index.html` → `server.js` → `Dockerfile` → `TUTORIAL.md` → `git_log`.
- Mengerjakan: ubah `main.js` dan overlay di bagian yang sama; setelah itu `publish_preview` untuk cek build; cek `window.__engine(19)`.
- Melaporkan: file yang berubah, hasil `publish_preview`, hook yang dicek, yang belum dicek (browser sungguhan).
