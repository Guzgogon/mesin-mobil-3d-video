# Anti-AI Slop — Standar Produksi Animasi Mekanis

Skill ini mengatur **kualitas hasil**, bukan gaya visual. Pakai bersama `SKILL.md`, `GAYA.md`, `PANGGUNG.md`, dan `resep/`. Tujuannya mencegah video yang terlihat meyakinkan tetapi salah secara mekanis, kosong secara implementasi, atau tidak pernah diverifikasi.

## 0. Kontrak kerja

- **Selesai** berarti hasil render terlihat, hubungan mekanis utama benar, dan semua pemeriksaan yang mungkin dilakukan sudah dilakukan.
- Klaim harus diberi status: `VERIFIED` (ada bukti), `APPROXIMATED` (pendekatan yang dijelaskan), atau `UNKNOWN` (belum diketahui).
- Jangan menyebut efek, material, atau resep "sudah diterapkan" hanya karena namanya ada di kode. Bukti visual atau nilai yang dikembalikan hook wajib ada.
- Fungsi kosong, efek placeholder, dan tombol yang tidak pernah menyelesaikan tugas dihitung **belum selesai**.
- Jangan menambah fitur, komponen, atau efek baru untuk menutupi kekurangan komponen utama.

## 1. Hard fail — otomatis tidak lulus, berapa pun skornya

- Layar hitam/kosong, render pertama tidak muncul, atau video hasil rekaman tidak dapat diputar.
- Proses rekaman tidak pernah berhenti, tombol terkunci, atau tidak ada hasil yang bisa diunduh.
- Komponen melayang, saling menembus, atau terpasang pada sambungan yang tidak ada.
- Mekanisme utama bertentangan dengan resep: arah putaran salah, rasio gigi terbalik, klep dan piston tidak sinkron, atau aktuator bergerak tanpa sumber gerak.
- Komponen utama hilang, tertutup permanen, atau berubah bentuk tanpa penjelasan.
- Label menunjuk ke komponen yang salah atau menutupi komponen yang sedang dipasang.
- Klaim angka teknis, suhu, daya, atau efisiensi tanpa sumber.
- Efek gaya 16–26 tetap berupa placeholder saat video dinyatakan selesai.

## 2. Akurasi mekanis

Sebelum memodelkan, tulis **satu tabel hubungan kritis**:

| Hubungan | Contoh | Bukti yang dicek |
|---|---|---|
| Kontak | piston–liner, roda gigi–roda gigi | jarak permukaan, tidak ada celah/penetrasi |
| Arah | engkol–cam, input–output gearbox | tanda putaran dan rasio |
| Batas gerak | boom–stick–bucket | sudut minimum/maksimum, tidak saling tembus |
| Urutan | hisap–kompresi–bakar–buang | fase 0–1 dan bukaan klep |
| Sambungan | poros–bearing–rumah bearing | titik pusat dan sumbu yang sama |
| Tumpuan | track–tanah, roda–rel | bidang kontak dan tidak melayang |

Aturan:
- Tetapkan skala, titik nol, dan bounding box sebelum menempatkan part.
- Gunakan poros dan pusat geometri yang sama untuk part yang bersambung.
- Periksa gerak pada beberapa waktu, bukan satu frame.
- Jangan menambah baut, kabel, atau selang tanpa fungsi yang jelas.
- Untuk mesin yang belum dirujuk, gunakan status `APPROXIMATED` dan sebutkan bagian yang disederhanakan.

## 3. Tingkat detail geometri

Kerjakan berurutan; jangan lompat ke detail permukaan sebelum bentuk utama benar.

| Level | Isi | Contoh |
|---|---|---|
| L0 | Siluet dan proporsi | blok, kepala, tangki, kabin |
| L1 | Part fungsional utama | piston, rod, crank, gear, boom |
| L2 | Sambungan dan detail fungsional | bearing, seal, pin, fitting, baut hex |
| L3 | Detail permukaan | guratan bubut, coran, cat, oli, aus |

Larangan:
- Silinder polos disebut baut berkepala hex.
- Roda gigi dekoratif tanpa jumlah gigi dan rasio.
- Selang acak tanpa fitting, clamp, dan jalur masuk-keluar.
- "Greeble" acak untuk mengisi ruang kosong.

## 4. Material

Material dipilih berdasarkan fungsi, bukan satu material untuk seluruh mesin.

| Material | Metalness | Roughness | Ciri |
|---|---:|---:|---|
| Baja poles | 1.00 | 0.15 | refleksi tajam, tepi terang |
| Baja bubut | 1.00 | 0.32 | guratan konsentris |
| Besi cor | 0.90 | 0.75 | permukaan kasar, tidak mengilap |
| Aluminium | 1.00 | 0.38 | terang, refleksi lembut |
| Tembaga/kuningan | 1.00 | 0.28–0.30 | warna hangat |
| Cat industri | 0.00 | 0.42 | warna solid, aus hanya di tepi |
| Karet | 0.00 | 0.85 | matte, tidak memantul |
| Plastik ABS | 0.00 | 0.48 | highlight lebar |
| Kaca | 0.00 | 0.08 | transmisi/transparansi, bukan sekadar opacity |
| Oli | 0.00 | 0.12 | hanya di sambungan bergerak |

Aturan:
- Goresan dan aus hanya di area kontak atau gesekan.
- Jangan memakai noise global untuk semua permukaan.
- Gaya 16, 22, dan 26 wajib memakai PBR, PMREM/RoomEnvironment, dan ACES; gaya lain mengikuti `resep/09-gaya-parameter.md`.
- Jangan memakai glow atau neon untuk menutupi bentuk yang belum benar.

## 5. Koreografi perakitan

Urutan yang disarankan:
1. Alas dan tumpuan.
2. Inti tenaga: poros engkol, piston, silinder.
3. Transmisi: gear, rantai/sabuk, aktuator.
4. Sistem pendukung: pelumasan, pendinginan, bahan bakar/listrik.
5. Penutup dan rumah komponen.
6. Aksesori eksternal dan label.

Aturan:
- Part datang dari arah sambungan yang masuk akal; jangan menembus komponen lain.
- Part besar lebih lambat; part kecil lebih cepat.
- Minimal 36 langkah, tetapi setiap langkah harus menambah komponen atau sambungan nyata.
- Jangan mengulang baut yang sama sebagai pengisi durasi.
- Label mengikuti part yang sedang dipasang dan tidak menutupi area kerja.

## 6. Kamera dan pencahayaan

Gunakan daftar bidikan, bukan satu orbit untuk seluruh video.

| Fase | Bidikan | Tujuan |
|---|---|---|
| pembuka | hero shot | memperlihatkan hasil akhir |
| perakitan awal | wide/exploded | memperlihatkan cakupan komponen |
| perakitan utama | tracking | mengikuti part besar |
| sambungan | macro | baut, bearing, seal |
| mekanisme | cutaway | bagian dalam |
| kerja | mechanical follow | alur tenaga |
| instalasi | dolly out | mesin masuk ke bodi |
| aksi | action shot | mesin bekerja |
| penutup | closing | hasil utuh |

Aturan:
- Satu bidikan satu ide; jangan memotong di tengah gerakan penting.
- Kamera tidak boleh memotong komponen atau menembus geometri.
- Key, fill, dan rim harus jelas; jangan semua permukaan sama terang.
- Bayangan kontak wajib ada pada alas.
- Jangan memakai depth of field untuk menyembunyikan kesalahan model.

## 7. Cerita dan teks

- Pembuka menyebut masalah/fungsi; tengah menjelaskan sebab-akibat; akhir memperlihatkan mesin bekerja.
- Narasi menjelaskan **mengapa**, bukan hanya menyebut nama komponen.
- Jangan memakai angka teknis tanpa sumber.
- Subtitle di area aman, tidak menutupi komponen.
- Label singkat, satu ide per label.
- Jangan mengulang kalimat yang sama sepanjang video.

## 8. Kontinuitas

Periksa:
- Skala dan orientasi part tidak berubah tanpa alasan.
- Warna material konsisten antaradegan.
- Jumlah part tidak berubah tiba-tiba.
- Arah putaran dan gerak tetap sama.
- Part tidak berpindah tempat saat kamera berubah.
- Status perakitan tidak mundur tanpa penjelasan.

## 9. Verifikasi wajib

1. **Build/render**: `publish_preview` berhasil; tidak ada error sintaks/import.
2. **Frame awal**: render pertama terlihat, bukan hitam.
3. **Hook mesin**: `window.__engine(10/19/30)` mengembalikan posisi masuk akal; tidak ada `NaN`.
4. **Visual**: tangkapan layar pada pembuka, tengah perakitan, sambungan, kerja, dan penutup.
5. **Gerak**: periksa minimal tiga waktu berurutan; tidak ada lompatan, penetrasi, atau part diam yang seharusnya bergerak.
6. **Gaya**: untuk 16–26, periksa checklist `resep/09-gaya-parameter.md` bagian 2c; efek yang belum tampak ditandai belum selesai.
7. **Rekaman**: mulai, berhenti otomatis, hasil bisa diputar, dan tombol unduh/bagikan menghasilkan file.
8. **Laporan**: tulis bukti yang dilihat dan daftar `UNKNOWN` yang belum bisa dicek.

## 10. Rubrik 100

| Aspek | Bobot |
|---|---:|
| Akurasi mekanis | 25 |
| Detail geometri | 15 |
| Material dan tekstur | 10 |
| Kualitas animasi | 15 |
| Sinematografi | 10 |
| Pencahayaan | 10 |
| Tipografi dan komposisi | 5 |
| Alur cerita | 5 |
| Kontinuitas | 5 |

Ambang:
- **95–100**: kandidat premium.
- **90–94**: layak publikasi setelah pemeriksaan akhir.
- **80–89**: perlu perbaikan.
- **<80**: revisi besar.
- Hard fail membatalkan skor.

Setiap nilai harus disertai bukti: frame yang dilihat, nilai hook, atau hasil pemeriksaan. Jangan menilai berdasarkan perasaan.

## 11. Pola slop yang sudah terjadi di proyek ini

| Gejala | Sebab | Perbaikan |
|---|---|---|
| Layar hitam sampai tombol ditekan | render pertama tidak dipanggil; hanya `requestAnimationFrame` | panggil `render(0)` saat mulai; sediakan loop cadangan |
| Rekaman tidak pernah berhenti | `rec.stop()` hanya bergantung pada loop waktu | timer pengaman; tombol berhenti manual |
| Video tidak bisa diputar | format MP4 dipilih tanpa fallback; stream kosong | coba WebM/MP4 berurutan; verifikasi blob |
| Part melayang | offset `register` tidak dikembalikan | simpan `base`, hitung ulang tiap frame |
| Semua part satu material | material generik | material per fungsi dan role |
| Efek gaya hanya nama | `fx` tidak diimplementasikan | helper nyata + checklist per gaya |
| 208 resep dianggap benar | tidak pernah dirender | status `UNTESTED` sampai diperiksa |
| Kamera berputar terus | tidak ada shot list | bidikan per fase |
| Label menutupi part | posisi label tetap | label menghindari bounding box part aktif |

## 12. Alur Muse

1. Baca file ini dan `resep/09-gaya-parameter.md` sebelum memilih gaya.
2. Tulis lingkup: mesin, jumlah part, gaya, latar, alas, durasi, dan status referensi.
3. Tulis hubungan mekanis kritis dan shot list.
4. Implementasikan; tandai efek yang belum lengkap sebagai belum selesai.
5. Jalankan verifikasi bagian 9.
6. Nilai dengan rubrik; sebut hard fail jika ada.
7. Laporkan bukti, skor, dan `UNKNOWN`.
8. Jangan menambah fitur di luar permintaan untuk menaikkan skor.

## 13. Batas kejujuran

Skill ini adalah **standar kerja dan checklist**, bukan jaminan hasil. Skor hanya sah jika disertai bukti. Resep yang belum dirender tetap `UNTESTED`, dan efek yang belum terlihat tetap belum selesai.
