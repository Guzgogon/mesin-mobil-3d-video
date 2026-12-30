# Mode Otomatis — satu prompt, semua tahap

Tempel **satu blok di bagian 2** ke muse Anda, ganti bagian `<...>` saja, lalu muse harus menjalankan seluruh tahap 0–6 sendiri tanpa berhenti di tengah untuk bertanya. Kalau ada yang kosong, muse memakai **nilai bawaan** di bagian 3.

## 1. Kapan dipakai
- Saat Anda ingin muse "langsung jalan" dari baca resep sampai verifikasi, tanpa Anda harus bertanya tahap demi tahap.
- Saat Anda sudah pernah menyalin skill (`tuntas-baca-repo`) dan ingin alurnya otomatis.
- Saat Anda hanya ingin hasil video jadi; Anda tidak mau mengurus urutan sendiri.

## 2. Prompt otomatis (salin ini)

```
MULAI OTOMATIS. Kerjakan semua tahap 0–6 di bawah ini sendiri, berurutan, tanpa
menunggu saya di tengah jalan. Jangan berhenti di rencana, daftar langkah, atau janji.

TOPIK: cara kerja <NAMA MESIN>
BIDANG: <01-tambang / 02-pertanian / 03-perkakas / 04-manufaktur / 05-perkebunan /
         06-rumahtangga / 07-medis / 08-lingkungan>
NOMOR ENTRI: <mis. T-01; kosongkan = muse pilih yang paling dekat>
GAYA: <1–26; kosongkan = 1 Cel-Shaded>
26 Dokumenter Mekanik Realistis — tampilkan mesin seperti direkam langsung di bengkel, bukan produk baru yang dipoles (16). Jika GAYA=26, gunakan Three.js MeshStandardMaterial dengan pasangan metalness/roughness: besi cor #595E61 .86/.68, baja bubut #B5B8BB .95/.29, cat industri #D99121 .03/.44, karet #252629 0/.84. Tambahkan guratan konsentris pada muka bubut, tekstur halus pada coran, lapisan oli tipis hanya di sambungan bergerak. Kunci tekstur ke UV, bevel tepi 0.5% dari sisi terpendek. Gunakan refleksi lingkungan PMREM, cahaya lebar dari samping seperti jendela bengkel, pengisi 1/3 kekuatan utama, bayangan kontak lembut, ACESFilmicToneMapping exposure 1 dan keluaran sRGB. Kamera perspektif FOV vertikal 32°, dorong perlahan ke sambungan aktif saat terkunci lalu kembali ke tampilan utuh. Jaga kedua permukaan yang bertemu tetap tajam; tanpa outline, neon atau goyangan. Pertahankan label bebas tumpang tindih dan subtitle di bawah. Cek baut, karet dan coran terlihat berbeda tanpa sorotan putih berlebih. Contoh: gearbox, LATAR 18, ALAS H.
LATAR: <1–24; kosongkan = 1 Studio Ungu>
ALAS: <A–J; kosongkan = rekomendasi latar>

Katalog tambahan di bawah ini berlaku di semua tahap, mengungguli batas lama 15/14/D. Untuk ID tambahan gunakan resep berikut, bukan indeks array demo. Buat material, latar dan alas terpisah; jangan gandakan lantai atau mengubah gerak mesin.

GAYA tambahan — warna utama/aksen, teknik render:
16 Studio Otomotif PBR — baja #9BA7B1/oranye #FF681E. MeshStandardMaterial metalness .88 roughness .29; karet .02/.82. Gunakan environment studio PMREM, dua softbox dan tepi bevel. Tanpa outline.
17 Potongan Ensiklopedia — gading #F6EDDC/merah #C43131. Potong casing saja dengan clipping plane; tutup penampang dengan mesh berarsir 45°. Bagian bergerak tetap utuh.
18 Diorama Miniatur — mint #84C8B1/kuning #FFC34A. Kamera perspektif 22°, elevasi 32°, bayangan lembut. Kaburkan hanya properti jauh.
19 Ukiran Tinta — kertas #E8D8B6/tinta #30241F. Arsiran silang terikat UV, jarak 6 px pada skala akhir; tambah lapis kedua di bayangan.
20 Kertas Berlapis — krem #F8EBCF/biru #23699C. Siluet ekstrusi tipis, tepi putih dan bayangan kontak; kamera hampir frontal, pertahankan kedalaman sambungan.
21 Termografi Ilustratif — ungu #250F54 → merah #F54836 → kuning #FFE875. Shader berdasarkan fase kerja, bukan suhu terukur; beri legenda 'simulasi' tanpa angka sensor.
22 Krom Monokrom — grafit #24262A/perak #DEE3E9. PBR .96/.17, environment strip putih memanjang; komponen aktif saja berwarna #F8A620.
23 Stop Motion Bengkel — oker #D99A43/biru #344657. Material matte bertekstur halus. Sampel pose rakit pada floor(t*12)/12; saat mesin bekerja kembali ke waktu kontinu.
24 Komik Halftone — nila #202346/merah #E74A42. Dua tingkat toon, raster titik 5 px hanya di bayangan; teks digambar sesudah efek.
25 Jalur Tenaga — casing #394553, penggerak #FFAA25, keluaran #28D8C3. Sorot poros → transmisi → aktuator sesuai hubungan fisik. Pulsa emissive 0.8 detik per tahap, bukan seluruh mesin sekaligus.

LATAR tambahan — warna jauh, properti, arah cahaya, alas bawaan:
15 Studio Cyclorama #B9C1CA — lantai melengkung tanpa garis horizon, softbox kiri atas + rim kanan; E.
16 Pit Balap #22262E — pintu garasi, garis petak merah, lampu strip atas; F.
17 Pelabuhan Fajar #E5B18F — kontainer bertingkat dan siluet crane, matahari rendah kanan; G.
18 Bengkel Kereta #484E58 — jendela tinggi, rel sejajar, cahaya miring kiri; H.
19 Sawah Pagi #B7CFBE — teras hijau dan kabut di horizon, cahaya hangat belakang; G.
20 Tambang Terbuka #BF8154 — jenjang batu berlapis, jalan angkut jauh, matahari kiri atas; G.
21 Ruang Turbin #263C48 — pipa vertikal dan titian jauh, lampu putih atas; I.
22 Galeri Marmer #E2DAD2 — panel batu dan celah cahaya vertikal, pantulan lembut kanan; E.
23 Tundra Salju #B4CEDF — punggung gunung, salju hanya di belakang, rim dingin kiri; J.
24 Dermaga Lepas Pantai #18334A — pagar rendah, laut dan lampu suar jauh, rim jingga kanan; I.

ALAS tambahan — Y atas = titik kontak terbawah mesin terakit. D = maks(lebar, kedalaman) jejak mesin; ukuran berikut dikalikan D. Pusatkan di bawah jejak, bukan pivot engkol. Ganti alas bawaan bila ALAS diisi.
E Cakram bertingkat — dua silinder radius .82/.76 tinggi .08/.04, lis metal tipis.
F Lift gunting — dek 1.4×.06×1.2, dua pasang lengan X di bawah tinggi .28, kaki hitam.
G Pelat lapangan — beton 1.55×.09×1.35 dengan empat sudut baja dan garis pengaman kuning.
H Rel servis — dua balok baja 1.5×.09×.12 pada z=±.32, enam bantalan melintang, pelat dudukan rata di atas.
I Kisi modular — rangka 1.45×.12×1.3 dengan 16 bilah sejajar, dua strip solid di titik beban.
J Podium heksagonal — silinder enam sisi radius 1 tinggi .14, sabuk cahaya tipis pada sisi, permukaan matte.

Cek: muat seluruh tapak (termasuk sudut), perbesar alas bila perlu. Saat instalasi kendaraan, transisikan ke tanah sebelum kendaraan bergerak. Kurangi kontras properti jauh, jangan kaburkan label. Laporkan ketiga ID. Contoh: excavator T-01 → GAYA 16, LATAR 20, ALAS G; gearbox → 25, 18, H.
DURASI: <40 atau 56; kosongkan = 40>
VERSI BERSIH: <ya / tidak; kosongkan = ya>

Tahap 0 — Baca (wajib, jangan menebak):
1. Ambil daftar file dulu dan baca semuanya sampai habis (bukan sebagian):
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/SKILL.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/00-KERANGKA.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/<BIDANG>.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/GAYA.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/09-gaya-parameter.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/PANGGUNG.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill/resep/10-part-tambahan.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill-kerja/SKILL.md
   - https://raw.githubusercontent.com/Guzgogon/mesin-mobil-3d-video/main/skill-kerja/PELAJARAN.md
2. Kalau ada file yang gagal diambil (tidak ada internet), lanjutkan dengan file yang ada
   dan sebut di laporan file mana yang belum terbaca. Jangan mengarang isinya.
3. Tulis 5 baris "Peta Repo": entri mesin yang dipakai, angka kunci, gaya, latar, cara cek.

Tahap 1 — Pilih parameter:
- Kalau NOMOR ENTRI kosong: pilih entri yang namanya paling dekat dengan TOPIK; kalau
  tidak ada yang cocok, pakai siluet & fungsi mesin yang benar dengan palet SKILL.md.
- Kalau GAYA/LATAR kosong: pakai nilai bawaan di bagian 3.
- Jangan mengubah keluarga mesin (4-tak / 2-tak / listrik / dst.) kalau musuhnya sudah jelas.

Tahap 2 — Rencana (tulis 1–5 baris, lalu langsung kerjakan):
- File yang dibuat: index.html + main.js (atau satu file HTML + satu file JS).
- Cara cek: hook window.__engine(t) + publish_preview.
- Yang mungkin tidak bisa dicek: browser sungguhan, rekaman (sebut di laporan).

Tahap 3 — Tulis kode sesuai resep:
- Kanvas 720x1280, satu kanvas: renderer -> ctx.drawImage -> overlay; preserveDrawingBuffer true.
- Material toon 4 tingkat + outline EdgesGeometry; NoToneMapping; tanpa PMREM/RoomEnvironment.
- Part mesin semua dari resep/<BIDANG>.md; minimal 36 langkah perakitan
  (resep/10-part-tambahan.md); tiap part punya posisi @(x,y,z), ukuran, warna, gerakan G:.
- Kotak label komponen acak (kiri/kanan/atas/bawah), TIDAK menutupi part yang sedang
  dipasang; subtitle di bawah; judul mengecil setelah 3.4 dtk.
- Gaya sesuai nomor GAYA: salin nilai dari resep/09-gaya-parameter.md, jangan mengarang.
- Latar sesuai nomor LATAR dari PANGGUNG.md; fog, grid, floor, cahaya, kamera, properti.
- Subtitle + label + judul digambar ke kanvas yang sama supaya ikut terekam.
- VERSI BERSIH ya: sembunyikan #controls saat merekam; captureStream hanya dari #view.
- Tambahkan hook window.__engine(t) yang merakit dari t = 0 dan mengembalikan posisi part.

Tahap 4 — Verifikasi sendiri:
- Perbaiki error sintaks/import sendiri sampai bisa dijalankan.
- Panggil publish_preview; baca error yang dikembalikan; perbaiki; ulangi sampai sukses.
- Cek window.__engine(19) (dan 10 / 30) sampai hasilnya masuk akal: part masuk, tidak
  menumpuk, tidak melayang. Tulis angka yang gagal dicek, jangan mengklaim sudah dicek.
- Baca PELAJARAN.md; jangan ulangi kesalahan yang sudah tercatat di sana.

Tahap 5 — Perbaikan (maks 3 putaran):
- Kalau ada part melayang, menumpuk, atau subtitle menutupi part: perbaiki sendiri
  (posisi, register/base+off, skala, posisi label) lalu cek ulang.
- Kalau 3 putaran masih gagal: laporkan bagian mana yang gagal dan angkanya.

Tahap 6 — Laporan akhir + belajar:
- 2–5 baris: file yang dibuat, hasil cek (publish_preview + __engine), yang belum dicek,
  langkah saya berikutnya (tekan Run, rekan, atau pakai versi bersih).
- Tambahkan 1–3 pelajaran baru ke PELAJARAN.md (gejala -> sebab -> perbaikan -> cara cek),
  jangan menghapus pelajaran lama.
- Jangan commit/push kecuali saya minta; sebut "belum di-commit" di laporan.

Kapan berhenti dan bertanya padaku (hanya ini):
- NAMA MESIN belum jelas, atau mesin punya 2 makna yang hasilnya beda jauh.
- Butuh izin/akun (GitHub, hosting, API key).
- Perubahan yang tidak bisa dibatalkan (hapus/ubah repo publik).
Selain itu: putuskan sendiri, pilih yang paling dekat, dan sebut pilihanmu di laporan.
```

## 3. Nilai bawaan (kalau bagian `<...>` kosong)

| Field | Bawaan | Alasan |
|---|---|---|
| BIDANG | `01-tambang` kalau TOPIK alat berat, `06-rumahtangga` kalau peralatan rumah, `03-perkakas` kalau mesin perkakas; kalau ragu: `01-tambang` | yang paling lengkap angkanya |
| NOMOR ENTRI | entri yang namanya paling dekat dengan TOPIK | jangan mengarang ukuran |
| GAYA | 1 Cel-Shaded | ada contoh kode lengkap |
| LATAR | 1 Studio Ungu | palet default proyek |
| DURASI | 40 detik | timeline standar |
| VERSI BERSIH | ya | hasil siap diunggah |
| Langkah perakitan | 36 (dari 18–32 standar; `resep/10-part-tambahan.md`) | aturan proyek terbaru |
| Radius kamera | `r 22.2` untuk rakit (bukan 30) | mesin tidak terpotong |

## 4. Yang muse lakukan sendiri (ringkasan bila Anda ingin memeriksa)

0. Ambil 9 file di atas -> tulis "Peta Repo".

1. Pilih entri + gaya + latar (nilai bawaan kalau kosong).

2. Tulis rencana 1–5 baris -> langsung tulis kode.

   3. Tulis `index.html` + `main.js` (atau versi satu file).

   4. `publish_preview` -> perbaiki error -> ulangi.

   5. Cek `window.__engine(19)`; perbaiki posisi part/label sendiri; cek ulang.

   6. Tulis laporan + pelajaran ke `skill-kerja/PELAJARAN.md`.

## 5. Yang harus Anda lakukan setelah muse selesai
1. Tekan **Run** di chat (atau buka `index.html`).
2. Tekan **Rekam**; video berjalan di layar. Versi bersih: tombol kontrol tidak muncul
   di hasil rekaman (masih ada di luar layar, di halaman).
3. Unduh lewat **Bagikan / Simpan** (iPhone), atau **Unduh video** kalau hosting
   menjalankan server (cek `/healthz` -> JSON).
4. Kalau ada yang tidak cocok: kirim tangkapan layar + angka `__engine(n)` ke saya.

## 6. Catatan jujur
- Prompt ini mengatur **urutan kerja**; hasil bentuk tetap tergantung kemampuan muse dan
  angka di resep. Belum semua 200+ mesin/15 gaya diuji render satu per satu.
- `main.js` / `excavator.js` adalah contoh jadi (tidak wajib dibaca); tambahkan ke prompt
  bila Anda ingin hasil yang paling meniru proyek ini.
- Muse yang tidak punya akses internet harus diberi isi file secara tempel; tanpa itu tahap 0
  tidak jalan dan hasilnya bisa melenceng.
