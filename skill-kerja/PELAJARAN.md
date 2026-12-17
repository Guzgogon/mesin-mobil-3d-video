# Pelajaran yang sudah didapat (jangan diulang)

Catatan belajar AI untuk repo ini. Tambahkan entri baru setelah tuntas; baca sebelum mulai. Format: gejala → sebab → perbaikan → cara cek.

## 2026 — Proyek mesin mobil 3D (Three.js)

1. **Query string `?t=18` tidak sampai ke kode di FreeMilk.** Gejala: lompatan waktu tidak jalan. Sebab: pratinjau FreeMilk membuang query string (`location.search === ""`). Perbaikan: pakai hook `window.__engine(n)` di akhir `main.js`. Cek: panggil `window.__engine(19)` dan lihat posisi.
2. **Pratinjau statis tidak menjalankan `server.js`.** Gejala: `/healthz` mengembalikan HTML "Site not found", tombol link unduh tidak aktif. Sebab: Dockerfile tidak di-build karena repo belum terhubung ke GitHub. Perbaikan: `publish_preview` hanya setelah repo punya remote GitHub; cek `fetch('/healthz').then(r => r.text())` — harus JSON. Sebelum itu, tombol **Bagikan / Simpan** (blob) tetap berfungsi.
3. **`<a download>` untuk blob tidak menyimpan di Safari iOS.** Gejala: tombol Unduh diam saja. Sebab: batasan iOS. Perbaikan: `navigator.share({ files: [file] })` lewat tombol "Bagikan / Simpan"; "Buka di tab baru" sebagai cadangan. Cek: tombol memanggil lembar bagikan iOS.
4. **Sprite tanpa `map` tampil kotak solid.** Sebab: `SpriteMaterial` tanpa tekstur = kotak. Perbaikan: `CanvasTexture` radial gradien (`glowTexture()`). Cek: percikan busi bulat lembut.
5. **Part masuk tidak muncul / melayang (camshaft, flywheel, sprocket, klep).** Sebab: `update()` menimpa `position` tanpa offset `register`. Perbaikan: selalu `position = base + off`; part bergerak ditambah gerakan kinematik. `base` diambil setelah posisi akhir diset. Cek: `window.__engine(19)` — `cam0.y ≈ 5.45`, `flywheel.x ≈ −3.02`, `block.y ≈ 3.5`, `head.y ≈ 4.8`.
6. **`ReferenceError: Cannot access 't' before initialization`.** Sebab: modul memakai `t` (let di bawah) saat mendefinisikan geometri. Perbaikan: pindahkan `let t = 0` ke atas atau jangan pakai `t` di level modul. Cek: `typeof window.__engine === "function"`.
7. **Gaya PBR terlihat plastik, bukan seperti referensi.** Sebab: `MeshStandardMaterial` + `RoomEnvironment`/PMREM + tone mapping. Perbaikan: `MeshToonMaterial` + gradient map 4 tingkat + `EdgesGeometry` outline + `NoToneMapping`; latar ungu, alas kayu, dial jam. Cek: warna rata, ada garis tepi gelap, tidak ada kilap metalik.
8. **Kamera terlalu dekat sehingga mesin terpotong di potret.** Perbaikan: radius ≥ 20, FOV 38. Cek: tangkapan layar t = 19 (semua part terlihat).
9. **Judul menutupi mesin.** Perbaikan: kartu judul mengecil & naik setelah 3.4 dtk; label di-clamp `max(t<4.4 ? 430 : 170, …)`. Cek: t = 10, label tidak menimpa kartu.
10. **`PHASE`/`CYCLE0` proyek mobil dipilih saat tuning visual; versi rumus yang sinkron dengan TDC ada di `skill/VARIAN.md` bagian 2.** Untuk 4 silinder 1-3-4-2: `PHASE = [0, π, π, 0]`, `CYCLE0 = [0.5, 0.75, 0.25, 0]`. Cek: `cos(theta_fire[i] + PHASE[i]) ≈ 1`. `main.js` proyek ini belum diubah.
11. **`dt` besar saat tab kembali dari background → animasi melompat.** Perbaikan: `dt = Math.min(0.05, (now − last)/1000)`. Cek: setelah pindah tab, gerakan tetap halus.
12. **Font pixel jatuh ke monospace.** Sebab: font belum dimuat saat frame pertama. Perbaikan: tunggu `document.fonts.load('16px "Press Start 2P"')` + `document.fonts.ready` dalam `try/catch`. Cek: judul tampak pixel.
13. **Repo tidak bisa dibuat publik dari aplikasi; repo publik dibuat baru.** Sebab: tidak ada alat ubah visibilitas. Perbaikan: buat repo publik (`mesin-mobil-3d-video`) dan push ke remote `github-pub`. Cek: buka `raw.githubusercontent.com/...` tanpa login.
14. **`main.js` ditulis ulang penuh membuat pratinjau sempat menampilkan layar hitam 40 dtk versi lama.** Sebab: server pratinjau masih menyajikan versi sebelumnya. Perbaikan: panggil `publish_preview` lagi, cek ulang. Cek: halaman mulai dari judul, bukan langsung layar hitam.

## Cara menambah pelajaran baru
```
## <tanggal> — <tugas singkat>
N. **<gejala>.** Sebab: … Perbaikan: … Cek: …
```
