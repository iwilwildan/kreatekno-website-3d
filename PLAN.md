# Kreatekno Website 3D: Plan

_Disusun 31 Okt 2026 dari interview dengan user dan dokumen repo lama. Status: tahap 0–7 selesai (tahap 7 disetujui 13 Nov). Plan induk Solusi ada di [PLAN-SOLUSI.md](PLAN-SOLUSI.md): S5 disetujui 8 Nov; fondasi detail D0–D3 dan pilot Order Grup OG0–OG4 selesai teknis, menunggu review final pilot. Serah-terima antar sesi ada di `HANDOFF.md`._

## 1. Tujuan

Membangun ulang kreatekno.com sebagai website **mobile-first** yang menjelaskan apa yang Kreatekno kerjakan untuk UMKM dan mengubah pengunjung menjadi percakapan "Konsultasi gratis". Bedanya dengan repo lama: story Home tidak lagi memutar footage video dari tim, tapi **dunia 3D Three.js yang dibangun dari kode**, digerakkan scroll, dengan copy HTML yang menempel di permukaan adegan. Dunia yang sama dipakai ulang untuk mode Tonton di halaman Solusi.

## 2. Keputusan

### Dari interview 31 Okt 2026

| Topik                    | Keputusan                                                                                                                                                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lingkup 3D               | Story Home (18 beat) dan Solusi Tonton di Three.js. Artikel, Tentang, Kebijakan Privasi dan Solusi Baca tetap halaman HTML biasa                                                                                                               |
| Framework                | Next.js (statis) + three vanilla. Engine 3D tidak memakai React; dimuat lazy oleh client component. i18n, SEO, layout dan messages di-port dari `reference/site-nextjs/`                                                                       |
| Karakter                 | Dari kode, gaya vinyl toy (SDF + MarchingCubes, rig sendiri), sesuai rencana tahap 3 k0-k2. Tanpa model GLB luar                                                                                                                               |
| Footage dan keyframe tim | Hanya acuan (kamera, komposisi, cahaya, waktu gerak). Website tidak memutar video                                                                                                                                                              |
| Keyframe beat 3–16       | Belum ada dari tim. Kamera dan set dirancang dari dokumen tim + Master Lokasi, lalu direview tim per tahap                                                                                                                                     |
| Repo                     | GitHub `iwilwildan/kreatekno-website-3d` (remote `origin`, branch `main`), di-push 2 Nov. gh CLI belum terpasang                                                                                                                               |
| File referensi besar     | Disalin ke `refs/`, tidak masuk git                                                                                                                                                                                                            |
| Tes HP                   | PoC atau take k0-k2 sudah dites di HP Android murah user dan lancar. Model HP dan angka FPS belum dicatat                                                                                                                                      |
| Fallback                 | Kalau 3D tidak sanggup: gambar diam per beat yang dirender dari scene 3D yang sama (WebP) + copy HTML                                                                                                                                          |
| Urutan                   | Fondasi situs dulu, lalu engine 3D dan Home beat demi beat. **Instruksi user 7 Nov memajukan halaman depan Solusi untuk mulai sekarang**, tanpa mengubah pekerjaan Home yang sedang berjalan. Detail Solusi dan Tonton tetap di tahap terpisah |
| Repo lama                | Dibekukan sebagai arsip. Perubahan yang belum di-commit di sana (`SOLUSI.md`, `PORTFOLIO.md`, `prototype/solusi/`) ikut disalin ke sini                                                                                                        |
| Target                   | Tanpa deadline. Kualitas dulu, berhenti untuk review di akhir tiap tahap                                                                                                                                                                       |

### Dibawa dari repo lama (tetap berlaku)

| Topik          | Keputusan                                                                                                                                                                                                                                                                           | Sumber                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Halaman        | Home, Solusi (mengganti Portofolio, 31 Okt), Artikel, Tentang, Kebijakan Privasi                                                                                                                                                                                                    | `docs/SITE-BRIEF.md` 6, `docs/SOLUSI.md`                            |
| Bahasa         | `/` selalu Indonesia untuk semua negara. `/id` dialihkan ke `/` (308), `/en` tetap Inggris. Pilihan manual mengikuti URL tanpa cookie.                                                                                                                                              | Keputusan pengguna 28 Des 2026                                      |
| CTA            | "Konsultasi gratis" (WhatsApp click-to-chat), sekunder "Ketemu langsung". Teks yang terlihat tidak menyebut nama platform; hanya title dan meta description SEO yang memuat "WhatsApp"                                                                                              | dokumen tim, `docs/SITE-BRIEF.md` 2                                 |
| Brand          | Logo dan warna sekarang dipertahankan; font Bricolage Grotesque + Plus Jakarta Sans                                                                                                                                                                                                 | `assets/brand/README.md`                                            |
| Cerita Home    | Dokumen tim "Cerita & Copy Home (one take) · Revisi" (25 Okt): satu take, 18 beat, 19 keyframe, plus K2.1 dan K2.2 yang ditambahkan tim lewat footage 29 Okt                                                                                                                        | `refs/team/`, `docs/STORY-STAGE.md`                                 |
| Copy di adegan | Desktop: setiap copy adalah props fisik di adegan, ikut cahaya keyframe dan bergerak bersama kamera. HP: kebanyakan copy jadi kartu HTML di pita bawah (35–45% tinggi layar); kicker dan headline hero tetap di billboard, langkah customer journey tetap di panel ruko             | `docs/STORY-STAGE.md` 1                                             |
| Billboard K0   | Kosong di 3D; copy hero berupa HTML                                                                                                                                                                                                                                                 | `prototype/k0-k2/HANDOFF.md`                                        |
| Dunia k0-k2    | Satuan meter; origin di tengah pintu COMPANY di permukaan trotoar; x menyusuri jalan, y ke atas, z ke arah jalan. Ruko kanan COMPANY mint, keset kuning, huruf COMPANY Nunito ExtraBold, AO saat load, cahaya sudah disetujui                                                       | `prototype/k0-k2/HANDOFF.md`                                        |
| Skala tokoh    | Heru 1,8 m; kamera K2 dinaikkan sedikit (opsi c). Tinggi Bu Dewi dikonfirmasi di awal tahap karakter                                                                                                                                                                                | `prototype/k0-k2/HANDOFF.md`                                        |
| Gerak          | Pegas dan redaman sendiri. Gerak utama di-bake saat load lalu disampel dari posisi scroll (bisa diputar mundur); gerak sekunder memakai pegas live                                                                                                                                  | `prototype/k0-k2/HANDOFF.md`                                        |
| Solusi         | Etalase v1 (toko 3D dengan kasir Heru, Cari, Kartu masalah) tetap mengacu ke [plan induk](PLAN-SOLUSI.md). Detail dijabarkan dalam fondasi bersama dan 12 subplan. Order Grup memakai cerita inline sebagai pengalaman utama pilot; overlay Tonton lama tetap pengembangan terpisah | `docs/SOLUSI.md` 2, `docs/SOLUSI-V1-*.md`, `PLAN-SOLUSI.md` 0 dan 8 |
| CMS            | Tidak ada. Copy di file messages, artikel di MDX                                                                                                                                                                                                                                    | `docs/STACK.md` 3                                                   |
| Hosting        | Vercel (perlu akun Kreatekno)                                                                                                                                                                                                                                                       | `docs/STACK.md` 10                                                  |

## 3. Arsitektur

### 3.1 Situs

```
site/
  app/[locale]/
    page.tsx                    Home: copy dirender di server (SEO), panggung 3D di client
    solusi/page.tsx             katalog + cari          (EN: /en/solutions, usulan)
    solusi/[slug]/page.tsx      detail bersama + cerita opsional per slug (lihat subplan)
    artikel/, tentang/, kebijakan-privasi/
  components/
    layout/                     Header, MobileMenu, LangSwitch, Footer, WhatsAppButton (port)
    home/HomeStage.tsx          wrapper tinggi (±30 layar) + panggung sticky, memuat world secara lazy
    home/props/                 props HTML per beat: Billboard, Leaflet, Binder, ShopPanel, Corkboard,
                                MagazineRack, StickyNotes, Plaque, Chalkboard, PurpleFolder, RoadFooter
    solusi/                     katalog, detail; TontonOverlay lama menunggu keputusan integrasi
  world/                        engine three vanilla (lihat 3.2)
  messages/{id,en}.json         semua copy UI (port dari reference)
  content/                      artikel MDX, data solusi
  public/stills/{pc,hp}/        gambar diam per keyframe yang dirender dari scene kita sendiri
tools/
  camera-solve/                 solver kamera dari keyframe (dari prototype/k0-k2/tools)
  render/                       render stills dan shot review lewat Playwright
```

- Semua halaman dirender statis. Copy Home ada di HTML server, jadi bisa diindeks dan dibaca screen reader walau 3D belum dimuat.
- `world/` dimuat sesuai kebutuhan Home, toko Solusi, dan cerita detail yang disetujui, lewat `import()` setelah HTML tampil. Dunia per detail mengikuti subplan; hubungan dengan overlay Tonton lama dijelaskan di `PLAN-SOLUSI.md` bagian 8.
- GSAP tidak diperlukan untuk panggung 3D (kamera dihitung engine). Lenis dipakai untuk smooth wheel kalau riset tahap 1 tidak menemukan alasan menggantinya.

### 3.2 Engine dunia (`site/world/`)

| Modul                          | Isi                                                                                                 | Asal                                          |
| ------------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `core/renderer`                | WebGLRenderer, batas pixel ratio, render hanya saat ada perubahan, `webglcontextlost`, dispose      | `scene.js` k0-k2                              |
| `core/kit`                     | cache material, geometri dasar, `Batch` (merge per material), `canvasTex`, `rng` deterministik      | k0-k2 + `solusi/src/tonton/kit.js`, disatukan |
| `core/ao`                      | bake AO dengan three-mesh-bvh, dipotong per frame                                                   | k0-k2                                         |
| `core/light`                   | preset cahaya per keyframe, blend sepanjang take, adaptasi eksposur di dalam ruangan                | k0-k2 + `KEYFRAMES` di `beats.ts` lama        |
| `core/anchors`                 | permukaan 3D untuk props HTML: posisi, orientasi, ukuran dalam meter, lalu `matrix3d` CSS per frame | baru                                          |
| `core/quality`                 | pengukur FPS, tingkat kualitas, mode hemat, pindah ke fallback                                      | baru (tanpa detect-gpu)                       |
| `core/take`                    | segmen take dalam satuan layar (move + hold), `p` dari scroll, kamera pc/hp, blend menurut aspect   | `SEG`, `cameraAt`, `formatT` k0-k2            |
| `sets/*`                       | set lokasi (lihat 4.1), masing-masing chunk sendiri, dibangun saat kamera mendekat                  | `scene.js` k0-k2 dipecah                      |
| `cast/*`                       | pembangun karakter vinyl, satu file per tokoh, ORB, merpati                                         | tahap karakter                                |
| `takes/home`, `takes/solusi/*` | titik kamera, cue tokoh dan props per beat                                                          | k0-k2, `solusi/takes/order-grup.js`           |

- Bahasa: TypeScript strict seperti situsnya. Kode JS prototype di-port bertahap (`allowJs` selama port).
- WebGLRenderer, bukan WebGPURenderer, demi kompatibilitas HP murah. Dicek ulang di riset tahap 2.
- Maksimal dua set hidup bersamaan. Set yang jauh di belakang kamera dilepas dan dibangun ulang kalau pengunjung scroll mundur.

### 3.3 Copy di adegan

- **Desktop:** tiap props punya anchor 3D. Elemen HTML-nya (teks asli, bisa dipilih dan diindeks) ditransformasikan dengan `matrix3d` supaya duduk di permukaan itu dengan perspektif kamera. Lapisan cahaya tipis di atasnya mengikuti preset cahaya keyframe. Props juga punya badan 3D (stand akrilik, binder, papan) supaya terlihat menyatu.
- **HP:** kartu HTML di pita bawah yang tidak ditempel ke 3D, kecuali headline hero di billboard dan panel ruko di beat 5b.
- **Batas:** HTML tidak bisa tertutup objek 3D. Komposisi kamera dijaga supaya tidak ada benda atau tokoh yang lewat di depan copy.
- Posisi awal tiap props diambil dari tabel `docs/STORY-STAGE.md` 3, lalu disesuaikan dengan set 3D.

### 3.4 Loading, kualitas, fallback

| Keadaan                                                                        | Yang tampil                                                                           |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Halaman baru dibuka                                                            | Still K0 (WebP, preload, jadi LCP) + hero HTML di billboard. World dimuat di belakang |
| World siap (frame pertama dan AO selesai)                                      | Crossfade dari still ke canvas live                                                   |
| Tingkat tinggi                                                                 | Pixel ratio sampai 2 (desktop) atau 1,5 (HP), AO penuh                                |
| Mode hemat (otomatis dari FPS, atau dipilih)                                   | Pixel ratio 1, AO kasar, rambut dan hijab versi sederhana, awan dikurangi             |
| Fallback (tanpa WebGL2, context lost berulang, FPS tetap rendah di mode hemat) | Still per beat + copy HTML, digerakkan scroll dengan crossfade                        |
| Reduced motion atau tanpa JavaScript                                           | Versi tumpuk: tiap beat jadi section biasa dengan still-nya                           |

Still dirender oleh `tools/render` dari scene yang sama di tiap hold keyframe, versi pc dan hp. Still hanya dimuat saat dibutuhkan (kecuali K0).

### 3.5 Anggaran

| Ukuran                                                               | Batas                                |
| -------------------------------------------------------------------- | ------------------------------------ |
| LCP mobile (4G, Android menengah)                                    | < 2,5 s                              |
| JS world pertama (engine + set jalan ruko + set ruang depan COMPANY) | ≤ 350 KB gzip                        |
| Tiap chunk set berikutnya                                            | ≤ 120 KB gzip                        |
| Draw call per frame                                                  | < 120                                |
| Segitiga per frame                                                   | < 150 ribu; tiap karakter ±5–15 ribu |
| Lighthouse mobile                                                    | ≥ 85                                 |
| Still fallback                                                       | ±60–100 KB per gambar                |

### 3.6 Alat dev

- URL: `?hud` (fps, draw call, segitiga, pixel ratio), `?k=K0..K16` (lompat ke keyframe), `?fmt=pc|hp`, `?hemat`, `?shot`, `?noao`, `?zones` (area aman HP). Di window: `__world.setP(p)`, `keyP(i)`.
- `tools/render`: render stills dan shot review per keyframe untuk pc dan hp. Overlay dengan keyframe tim hanya untuk chat.
- `tools/camera-solve`: solver kamera dari keyframe (OpenCV + SciPy), hanya untuk K0 sampai K2.2 yang punya keyframe tim.

## 4. Dunia

### 4.1 Set dan keyframe

Diambil dari dokumen tim (denah, arah kamera per keyframe, master per beat).

| Set                        | Keyframe                                | Master                                                                                             | Isi utama                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Jalan ruko**          | K0, K1, K5a, K5, K9, K10, K11, K15, K16 | 1 (pagi, siang, senja, malam), 2 (+sore), 3–6, 7 (kolase deret), 8 (denah), 9 (siang, sore, malam) | Dari kiri: ruko ujung, COMPANY, 8 ruko (buah, laundry, sepatu, warteg, kosmetik, warnet, warung, elektronik) dengan panel putih di lantai 2, kantor Kreatekno (kaca ungu, pita KREATEKNO, plakat kayu dan lampu kuningan di kiri pintu), ruko ujung. Billboard di atap COMPANY. Jalan dua lajur tanpa pohon, tiang atau kendaraan; sisi seberang tidak pernah masuk frame |
| **B. Ruang depan COMPANY** | K2, K2.1, K2.2, K3, K4, K13, K14        | 11a (+senja), 11b                                                                                  | 4 meja staf melengkung (Sinta, Bayu, Nadia, Fajar), konter kasir oranye sekaligus meja Bu Dewi, rak rim kertas, gulungan banner, rak contoh cetak, printer besar dengan 3 cetakan berbingkai, pintu kayu ke kelas                                                                                                                                                         |
| **C. Ruang kelas COMPANY** | K12                                     | 12                                                                                                 | TV besar di kaki beroda, 4 meja kecil 2 × 2, jendela lebar di kiri, rak map pelatihan                                                                                                                                                                                                                                                                                     |
| **D. Lobi Kreatekno**      | K6, K7, K8, K9a                         | 10a, 10b (+sore)                                                                                   | Dinding gabus menghadap pintu, pojok tunggu (rak majalah, sofa, meja kopi), ruang rapat berdinding kaca di kiri dengan jendela ke taman, meja resepsionis di kanan, cahaya dari fasad kaca                                                                                                                                                                                |
| **E. Langit**              | K0, K10, K16                            | 9                                                                                                  | Kubah langit per waktu, awan, matahari, bintang, merpati                                                                                                                                                                                                                                                                                                                  |

Set A, B (pagi) dan E sudah ada sebagian di `prototype/k0-k2`. Kamera berpindah lokasi hanya lewat pintu, jendela terbuka atau langit (aturan dokumen tim).

### 4.2 Waktu dan cahaya sepanjang take

| Keyframe      | Waktu                                                                                   |
| ------------- | --------------------------------------------------------------------------------------- |
| K0–K5         | Pagi, matahari rendah hangat dari kiri (K5a, K5: pagi menjelang siang)                  |
| K6–K8         | Lobi terang dari fasad kaca; di K8 cahaya sore keemasan hanya lewat jendela ruang rapat |
| K9a, K9       | Golden hour                                                                             |
| K10, K11, K12 | Sore jingga (hyperlapse di beat 10–11)                                                  |
| K13, K14      | Senja, lampu gantung menyala (time-lapse di beat 13)                                    |
| K15, K16      | Malam (hyperlapse di beat 15), langit berbintang, billboard disorot lampu               |

Cahaya pada tokoh dan set sama di awal dan akhir satu beat; waktu hanya berubah di beat hyperlapse atau time-lapse, atau bertahap di langit dan jendela latar.

### 4.3 Tokoh

| Tokoh                                                 | Muncul                  | Turnaround                                        |
| ----------------------------------------------------- | ----------------------- | ------------------------------------------------- |
| Heru (Kreatekno)                                      | K1–K9, K13–K14          | `heru.png`                                        |
| Bu Dewi                                               | K2–K9, K13–K14          | `BUK DEWI.png`                                    |
| Sinta, Bayu, Nadia, Fajar                             | K2–K2.2, K12, K13       | `SINTA.png`, `BAYU.png`, `NADIA.png`, `FAJAR.png` |
| Wildan (pengajar, kemeja ungu, celana putih, lanyard) | K8, K12, K13            | `wildan.png`                                      |
| Andi                                                  | K8                      | `andi.png`                                        |
| Pelanggan                                             | K13, beat 15            | `CUST 1 WOMEN.png`, `CUST 2 MAN.png`              |
| ORB (cahaya cyan, asisten AI)                         | K13, K15, Solusi Tonton | `ORB.png`                                         |
| Merpati                                               | K0                      | -                                                 |

Ciri tiap tokoh dan pose di K2 ada di `prototype/k0-k2/HANDOFF.md`.

## 5. Tahapan

_Status: ✅ selesai · 🟡 berjalan · ⬜ belum · ⛔ terhambat._

Setiap tahap dimulai dengan riset dan pertanyaan, dan diakhiri dengan review user (screenshot di chat). Tahap berikutnya baru mulai setelah disetujui.

| #   | Tahap                         | Hasil                                                                                                                                                                                        | Bergantung pada                            | Status                                                                                          |
| --- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| 0   | Repo dan referensi            | Folder, git, salinan dokumen, prototype, aset, `PLAN.md`, `CLAUDE.md`                                                                                                                        | -                                          | ✅ 31 Okt                                                                                       |
| 1   | Fondasi situs                 | Next.js statis dengan i18n, SEO, layout, semua route sebagai placeholder                                                                                                                     | 0                                          | ✅ 31 Okt                                                                                       |
| 2   | Engine 3D + beat 1–2 di situs | Take K0 → K2 dari k0-k2 berjalan di Home, hero di billboard, still K0 sebagai LCP, fallback awal                                                                                             | 1                                          | ✅ 1 Nov (disetujui user; FPS saat scroll dan kondisi panas tidak dilaporkan)                   |
| 3   | Karakter vinyl                | Heru, Bu Dewi, Sinta, Bayu, Nadia, Fajar, merpati                                                                                                                                            | 2                                          | ✅ 1 Nov (disetujui user; belum dites di HP)                                                    |
| 4   | Animasi beat 1–2              | Heru berjalan dan membuka pintu, aksi staf, burung, kamera K2.1 dan K2.2, inersia kamera                                                                                                     | 3                                          | ✅ 1 Nov (disetujui user; belum dites di HP)                                                    |
| 5   | Beat 3–4                      | Layanan (leaflet A4 datar di konter) dan Use case (binder terbuka), tampak atas dengan tangan Heru dan Bu Dewi                                                                               | 4                                          | ✅ 7 Nov (disetujui user; belum dites di HP Android sungguhan)                                  |
| 6   | Beat 5a–5b                    | Anggukan Bu Dewi (K4.1), kamera mundur lewat pintu (K4.2), keluar bersama (K5a.1), truck right menyusuri 8 ruko dengan panel customer journey (K5a.2–K5a.5), tiba di pintu Kreatekno (K5a.6) | 5                                          | ✅ selesai, disetujui 7 Nov                                                                     |
| 7   | Beat 6–9a                     | Lobi Kreatekno: dinding gabus, rak majalah, ruang rapat dan sticky note FAQ; Wildan dan Andi                                                                                                 | 6                                          | ✅ 13 Nov (disetujui user; tes HP fisik lancar; temuan laju jalan ruko tetap di issue #9) |
| 8 | Beat 9b–11 | Plakat golden hour, naik ke langit, hyperlapse, turun ke pintu COMPANY | 7 | 🟡 langkah 1–3 selesai (13 Nov), cek akhir bersama tahap 10 (14 Nov); menunggu review dan tes HP fisik |
| 9 | Beat 12–14 | Ruang kelas dengan copy praktik di TV, ruang depan senja dengan hologram (revisi 13 Nov dari video) | 8 | 🟡 langkah 1–3 selesai (14 Nov), menunggu review dan tes HP fisik |
| 10 | Beat 15–16 | Mundur lewat pintu, malam, naik ke billboard (CTA, framing K0), mundur ke jalan malam, footer di jalan gelap (revisi 13–14 Nov) | 9 | 🟡 langkah 1–3 selesai (14 Nov), menunggu review; `issue4*.mjs` dan tes HP fisik di laptop |
| 11 | Pengerasan HP dan fallback | Still semua beat, tingkat kualitas, versi tumpuk, aksesibilitas, tes seluruh take di HP | 10 | ⬜ |
| 12  | Solusi v1 dan detail          | Etalase, Cari, Kartu, hasil, dan detail di [PLAN-SOLUSI](PLAN-SOLUSI.md). S8 mencakup Baca dan Tonton untuk 12 halaman di [subplan S8](docs/plans/solusi/PLAN-KATALOG-N8N.md). | fondasi 1–3; halaman depan dimajukan 7 Nov | 🟡 S5 disetujui. D0–D3 dan OG0–OG4 selesai teknis, menunggu review final pilot. Implementasi S8 tersedia, dengan review N6 dan N13 terbuka. |
| 13 | Solusi: Tonton lama | Rencana overlay pilot `order-grup` dan tiga take lain; hubungan dengan cerita inline diputuskan sebelum T1 | 12 | ⬜ belum mulai; keputusan integrasi terbuka |
| 14 | Halaman lain | Artikel (MDX, 5 artikel awal), Tentang, Kebijakan Privasi | 1, input tim | 🟡 plan disetujui 22 Nov; 14A Kebijakan Privasi, 14B Tentang dan 14C Artikel selesai teknis, menunggu review |
| 15 | QA dan tayang | Tes otomatis, audit, analytics, Vercel, domain | semua | ⬜ |
| 16 | Artikel 3D (Pustaka) | Halaman depan `/artikel` jadi meja perpustakaan dengan Andi pustakawan, rak buku artikel dan mode Tanya pustakawan (P0–P5 di `docs/plans/artikel/PLAN-PUSTAKA.md`). Mengubah keputusan lingkup 3D 31 Okt untuk halaman depan Artikel saja | 12 (toko Solusi), 14C | 🟡 P0 selesai; P1, P2 (24 Nov) dan P3 (25 Nov) disetujui, belum di-commit; P5 QA selesai teknis (26 Nov), menunggu persetujuan akhir |
| 17 | Tentang 3D (Museum) | Hero `/tentang` jadi balkon museum dengan Wildan penjaga museum (3D), lantai 4, 3, 2, 1 dan lobi sebagai section HTML dengan tombol lift (M0–M4 di `docs/plans/tentang/PLAN-MUSEUM.md`). Mengubah keputusan lingkup 3D 31 Okt untuk hero Tentang saja | 14B, 16 (pola Pustaka) | 🟡 M0–M3 disetujui. M4 direvisi 8 Des dari masukan tes HP, menunggu tes ulang dan review |

Tahap 14 tidak bergantung pada 3D, jadi bisa dikerjakan kapan saja setelah tahap 1 kalau input tim sudah ada.

### Tahap 1: Fondasi situs

1. Riset: versi terbaru Next.js, next-intl, Tailwind, Lenis, dan perubahan sejak scaffold lama (21 Okt); cara terbaik memuat three vanilla di App Router (client component, `import()` setelah tampil, Turbopack dan `three/addons`).
2. Scaffold `site/` dengan TypeScript strict, ESLint, Prettier.
3. Port dari `reference/site-nextjs/`: `i18n/` (routing, request, navigation), `proxy.ts`, `lib/` (wa, analytics, seo, site, cx), `components/layout/`, `JsonLd`, `styles/globals.css` (token, font), `messages/`, sitemap, robots, gambar OG, not-found, ikon.
4. Route: Home, `/solusi` (mengganti `/portofolio`), `/artikel`, `/tentang`, `/kebijakan-privasi`, plus slug EN. Menu: Portofolio → Solusi.
5. Cek: `next build` statis untuk kedua bahasa, `tsc`, `eslint`, screenshot 375×812 dan 1280×720.
6. Kalau user sudah membuat repo GitHub dan akun Vercel siap: tambah remote dan preview deploy.

**Selesai bila** semua route ter-prerender statis di ID dan EN, header, menu, footer dan tombol Konsultasi gratis berfungsi, dan user menyetujui.

#### Plan tahap 1 (disusun 31 Okt setelah riset, disetujui dan dibangun 31 Okt)

Keputusan dari riset dan jawaban user:

| Topik           | Keputusan                                                                                                                                                                                                                                                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Versi           | next 16.4.5, react/react-dom 19.3.1, next-intl 4.14.9, tailwindcss + `@tailwindcss/turbopack` 4.3.3, typescript 5.x (TS 7 butuh flag eksperimental `useTypeScriptCli`), eslint 9 (cabang maintenance) + eslint-config-next 16.4.5, prettier 3.9.10 + prettier-plugin-tailwindcss 0.8.1, zod 4.6.7, `@vercel/analytics` 2.0.1, `@phosphor-icons/react` 2.1.10 |
| Tidak di-port   | GSAP, `@gsap/react`, `components/story/` (versi footage), elkjs                                                                                                                                                                                                                                                                                              |
| Lenis           | Ditunda. Tahap 1 memakai scroll native; di tahap 2 dibandingkan dengan damping engine                                                                                                                                                                                                                                                                        |
| Statis          | `cacheComponents` + `partialPrefetching`, plus `ensureStatic = 'navigation'` di layout `[locale]` supaya build gagal kalau ada komponen dinamis                                                                                                                                                                                                              |
| i18n            | Pola reference tetap (`next/root-params`, tanpa `setRequestLocale`); `opengraph-image` menerima locale eksplisit                                                                                                                                                                                                                                             |
| Slug Solusi     | `/solusi` ↔ `/en/solutions`                                                                                                                                                                                                                                                                                                                                  |
| Home            | Hero HTML (kicker, headline, CTA) dirender server + wrapper panggung kosong berwarna untuk world di tahap 2                                                                                                                                                                                                                                                  |
| Copy SEO Solusi | Claude membuat draf ID dan EN mengikuti `docs/SITE-BRIEF.md` 2, direview user                                                                                                                                                                                                                                                                                |

Langkah:

1. Scaffold `site/` (package.json dengan versi di atas, tsconfig strict, ESLint, Prettier, `next.config.ts`, `.env.example`, `.gitignore`).
2. Port `i18n/`, `proxy.ts`, `global.d.ts`, `lib/` (site, wa, analytics, seo, cx), `components/JsonLd`, `components/layout/`, `PagePlaceholder`, `styles/globals.css`, `public/brand/`, ikon, sitemap, robots, OG, not-found, catch-all.
3. Messages: `portfolio` → `solutions`, menu Portofolio → Solusi, draf title/description Solusi; buang kunci story footage yang tidak dipakai.
4. Route: Home (hero + panggung kosong), `/solusi`, `/artikel`, `/tentang`, `/kebijakan-privasi` dan slug EN-nya, semuanya placeholder kecuali Home.
5. Cek: `npm run build` (semua route statis di ID dan EN), `typecheck`, `lint`, `format:check`; preview `site` di 375×812 dan 1280×720; menu HP, pindah bahasa, link Konsultasi gratis, 404.
6. Deploy preview dilewati sampai repo GitHub dan akun Vercel siap.

### Tahap 2: Engine 3D + beat 1–2 di situs

1. Riset: three r18x terbaru dan migration guide sejak 0.186.1, WebGL vs WebGPU di HP murah, CSS3D atau `matrix3d` manual untuk anchor HTML, bake AO di Web Worker atau saat build.
2. Pecah `prototype/k0-k2/src/scene.js` ke modul `world/` (3.2) dan satukan dengan kit Solusi.
3. `HomeStage`: wrapper tinggi, panggung sticky, `p` dari scroll, render saat ada perubahan, resize, blend pc/hp.
4. Anchor props: hero di billboard (desktop), headline di billboard + kartu bawah (HP).
5. Still K0 (pc dan hp) dari `tools/render` sebagai LCP, crossfade ke canvas.
6. Kerangka fallback dan versi tumpuk untuk K0–K2.
7. Pindahkan solver dan tool render ke `tools/`; cek OpenCV dan SciPy di laptop.
8. Cek: render K0, K1, K2 pc dan hp sama dengan `prototype/k0-k2-3d.html`; tidak ada error console; FPS di HP murah user dan HP menengah; Lighthouse mobile pertama.

**Selesai bila** beat 1–2 di situs tampil seperti prototype tahap 2, LCP di bawah 2,5 s, dan user menyetujui setelah tes di HP.

#### Plan tahap 2 (disusun 31 Okt setelah riset, disetujui dan dibangun 31 Okt)

Keputusan dari riset dan jawaban user:

| Topik             | Keputusan                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versi             | three 0.186.1 tetap (r187 mengganti PMREM, cahaya yang disetujui bisa bergeser), @types/three 0.186.0, three-mesh-bvh 0.9.16, ESLint tetap 9 (plugin eslint-config-next belum mendukung 10) |
| Renderer          | WebGLRenderer. WebGPURenderer lebih lambat di CPU dan belum didukung banyak GPU HP murah                                                                                                    |
| Copy di permukaan | `matrix3d` sendiri dari 4 sudut yang diproyeksikan, dipasang di elemen HTML yang dirender server. Bukan CSS3DRenderer (memindahkan elemen ke containernya sendiri)                          |
| AO                | Di-bake saat build oleh `tools/render`, dikirim sebagai gambar abu-abu kecil per bidang AO. HP tidak menghitung AO                                                                          |
| Bahasa engine     | TypeScript strict langsung saat `scene.js` dipecah                                                                                                                                          |
| Scroll            | Native + redaman di engine. Lenis hanya kalau wheel terasa patah-patah saat review                                                                                                          |
| Alat              | Playwright 1.64.1 (disetujui 31 Okt) di `tools/` untuk still, bake AO dan shot review. OpenCV dipasang di tahap 3 saat kamera K2 dihitung ulang                                             |
| Tes HP            | Build produksi di laptop, dibuka dari HP lewat Wi-Fi lokal                                                                                                                                  |
| Lighthouse        | Belum dipasang (library baru). Di tahap ini LCP diukur lewat Playwright (PerformanceObserver, CPU dan jaringan diperlambat); Lighthouse atau PageSpeed setelah ada deploy                   |

Langkah:

1. `site/world/` (TypeScript): `core/` (renderer, kit gabungan k0-k2 + Solusi, light, anchors, quality versi awal: pengukur FPS dan batas pixel ratio, take), `sets/` (A jalan ruko, B ruang depan COMPANY, E langit), `takes/home/` (data.json, segmen K0 → K2), figur abu-abu pengganti Heru seperti prototype. API `mount(host, opts)` → `{ setP, resize, dispose }`, tanpa membaca DOM global.
2. Bake AO: `tools/render` memuat world dengan `?bakeao`, mengambil peta AO tiap bidang, menyimpannya ke `site/public/world/ao/`. Production memuat gambar itu; kalau tidak ada (dev), AO dihitung di browser seperti prototype.
3. `HomeStage`: wrapper setinggi take (4,0 layar), panggung sticky, `p` dari scroll dengan redaman, render hanya saat ada perubahan, berhenti saat panggung tidak terlihat atau tab tersembunyi, resize dan blend pc/hp. World dimuat dengan `import()` setelah halaman tampil.
4. Anchor: wajah billboard → kicker dan headline hero (pc dan hp); di HP body dan tombol tetap kartu di pita bawah. Sebelum world siap, hero memakai posisi % billboard dari `docs/STORY-STAGE.md` supaya tidak melompat saat crossfade.
5. Still K0, K1, K2 pc dan hp (WebP, dari scene sendiri) di `site/public/stills/`. K0 lewat `<picture>` dengan `fetchpriority="high"` sebagai LCP, crossfade ke canvas saat frame pertama siap.
6. Fallback: tanpa WebGL2 atau context lost berulang → still tetap tampil dan berganti per keyframe saat scroll. Reduced motion atau tanpa JavaScript → versi tumpuk K0, K1, K2 dengan still dan copy.
7. Alat dev: `?hud`, `?k=K0|K1|K2`, `?fmt=pc|hp`, `?hemat`, `?noao`, `?shot`; `window.__world`.
8. `tools/`: pindahkan solver (`camera-solve/`) dan render (`render/`, Playwright) dari `prototype/k0-k2/tools/`.
9. Cek: render K0, K1, K2 pc dan hp dibandingkan dengan `prototype/k0-k2-3d.html` (selisih piksel); console bersih; JS world ≤ 350 KB gzip, draw call < 120, segitiga < 150 ribu; LCP terukur; build, typecheck, lint, format; tes FPS di HP Anda lewat Wi-Fi lokal.

### Tahap 3 dan 4: Karakter dan animasi beat 1–2

Mengikuti "Langkah berikutnya: tahap 3" di `prototype/k0-k2/HANDOFF.md`, tapi langsung di `site/world/cast/`:

1. Riset: karakter vinyl dari kode (SDF + MarchingCubes), material clay atau vinyl yang ringan, wajah (mata mengkilap, alis), rig Object3D dan IK dua tulang.
2. Konfirmasi tinggi Bu Dewi dan seberapa jauh kamera K2 dinaikkan; hitung ulang kamera K2 dan ukur errornya.
3. Bangun 6 tokoh + merpati; bandingkan dengan turnaround dari depan, samping, belakang, lalu di K1 dan K2.
4. Tahap 4: gerak utama di-bake dan disampel dari scroll; pegas untuk rambut, hijab, kuncir, lanyard; kamera K2.1 (dolly in + pan kiri ke Sinta dan Bayu) dan K2.2 (whip pan kanan ke Nadia dan Fajar) dari footage; Bu Dewi tetap di konter selama whip pan.

**Selesai bila** beat 1–2 lengkap dengan tokoh dan gerak, dalam anggaran, dan disetujui.

#### Plan tahap 3 (disusun 1 Nov setelah riset dan jawaban user, disetujui dan dibangun 1 Nov)

Keputusan dari riset dan jawaban user:

| Topik             | Keputusan                                                                                                                                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Skala             | Heru 1,8 m. Bu Dewi 1,60 m, berdiri di lantai kasir kayu yang dinaikkan ±25 cm di balik konter. Staf memakai tinggi realistis yang perbandingannya diambil dari `ALL KARAKTER.png`                                                                                                                                             |
| Kamera K2         | Opsi (c) dihitung ulang dengan solver: Heru 1,8 m dan Bu Dewi di lantai kasir jadi batasan, error dilaporkan. `heruAt` tidak lagi mengecilkan Heru. OpenCV dipasang sebagai `opencv-python-headless` 4.14.0.94 (cabang 4, bukan 5.0 yang baru rilis); SciPy 1.15.3 sudah ada                                                   |
| Susunan           | Satu `SkinnedMesh` per tokoh dengan bobot kaku per bagian, seperti mainan vinyl bersambungan; sambungan tersembunyi di lengan baju, kerah dan celana. ±20–25 tulang `Bone` (pinggul, 2 tulang belakang, leher, kepala, lengan dan kaki 3 ruas, plus ujung aksesori). Target 2–3 draw call per tokoh                            |
| Geometri          | Badan, lengan, kaki, sepatu dan tangan dari primitif bulat (lathe, kapsul, kotak membulat). Rambut, hijab, tutup kepala dan kuncir dari SDF yang diisi ke `MarchingCubes` resmi three (resolusi ±32–40, mode hemat ±20–24), lalu digabung jadi geometri berindeks. Dibangun saat load                                          |
| Tangan            | 4 jari + jempol berupa kapsul pendek yang menyatu ke telapak, tanpa tulang per ruas; beberapa pose tangan tetap (terbuka, menggenggam, menopang dagu, mengetik, menggaruk)                                                                                                                                                     |
| Material          | `MeshStandardMaterial` (bukan Physical): kulit vinyl agak mengkilap, kain lebih kasar. Satu atlas kanvas per tokoh berisi warna, motif (zigzag Nadia, kotak rompi Sinta dan sarung Bayu, pinggiran tunik Bu Dewi) dan serat kain halus. Wrap lighting lewat `onBeforeCompile` untuk kesan lembut, bisa dimatikan di mode hemat |
| Wajah             | Mata hitam mengkilap berupa geometri dengan material sendiri dan titik kilau yang selalu terlihat. Alis, mulut, rona pipi, kumis dan janggut digambar di tekstur kanvas wajah dengan parameter ekspresi. Ekspresi K2 mengikuti footage (cemas atau bingung), turnaround untuk wajah netral                                     |
| Rig dan IK        | Tulang `Bone` biasa, pose ditulis di kode. IK dua tulang analitik (hukum cosinus + pole) ditulis sendiri untuk tangan di konter, menopang dagu, menggaruk kepala dan kaki duduk. `CCDIKSolver` tidak dipakai                                                                                                                   |
| Gerak sekunder    | Ujung rambut, hijab, kuncir, lanyard dan tas diberi tulang ujung sekarang. `@pixiv/three-vrm-springbone` 3.5.5 dipasang di tahap 4 (bisa tanpa file VRM, joint dan collider dibuat manual)                                                                                                                                     |
| Merpati           | Burung di `sky.ts` dirapikan jadi bentuk dan warna merpati (abu, leher kehijauan, garis sayap gelap), tetap sederhana                                                                                                                                                                                                          |
| ARYA, DIMAS, RAKA | Desain lama tim Kreatekno, tidak dibangun                                                                                                                                                                                                                                                                                      |
| Chunk             | Kode tokoh di chunk `cast` sendiri (≤ 120 KB gzip), dimuat setelah frame pertama K0; K0 tidak menampilkan tokoh                                                                                                                                                                                                                |
| Bayangan dan AO   | Tokoh memberi dan menerima bayangan matahari; shadow map tetap diperbarui hanya saat ada perubahan. Tokoh tidak ikut bake AO; set di-bake ulang karena lantai kasir baru                                                                                                                                                       |
| Keyframe di git   | `prototype/k0-k2/refs-upload/*.webp` dipindah ke `refs/keyframes/` dan commit awal `2cf393c` diubah supaya file itu hilang dari riwayat, saat user minta commit berikutnya, tanpa push                                                                                                                                         |

Langkah:

1. Persiapan: pindahkan `prototype/k0-k2/refs-upload/` ke `refs/keyframes/` (K2 hp) dan `refs/Master Lokasi/` (master 7). Unduh keyframe pc K0, K1, K2 dan hp K0, K1 dari ID Drive yang sudah disetujui (maksimal 3 file per giliran) ke `refs/keyframes/`. Pasang `opencv-python-headless` 4.14.0.94, jalankan solver lama dan pastikan hasilnya sama dengan `data.json`.
2. Skala dan kamera: lantai kasir di `companyFront`, solver K2 pc dan hp dengan batasan Heru 1,8 m dan Bu Dewi 1,60 m + 25 cm, laporkan error per titik, perbarui `data.json`, `heruAt` dan posisi figur.
3. Kerangka `world/cast/`: `rig.ts` (tulang, pose, IK dua tulang), `build.ts` (primitif, SDF ke `MarchingCubes`, bobot kaku, gabung per tokoh), `atlas.ts` (kanvas warna dan motif), `face.ts` (tekstur wajah dan ekspresi), `vinyl.ts` (material dan wrap lighting).
4. Heru (`cast/heru.ts`): render depan, ¾, samping, belakang di latar abu seperti turnaround, berdampingan dengan turnaround, plus di K1 dan K2. **Berhenti untuk review di chat** sebelum tokoh lain dibuat.
5. Bu Dewi, Sinta, Bayu, Nadia, Fajar dengan pembangun yang sama: tiap tokoh dibandingkan dengan turnaround, lalu pose dan ekspresi K2 dari footage (Sinta mengetik di HP dengan notifikasi hijau, Bayu di monitor dengan tumpukan kertas, Nadia menopang dagu di depan laptop, Fajar menggaruk kepala dengan nampan dan tablet, Bu Dewi kedua tangan di konter). Juga dicek di frame akhir footage K2.1 dan K2.2.
6. Merpati di `sky.ts`.
7. Integrasi: ganti figur pengganti, hapus `cast/standIn.ts`, mode hemat (SDF lebih kasar, segmen lebih sedikit, tanpa wrap lighting).
8. Bake AO ulang dan render ulang still K0, K1, K2 pc dan hp.
9. Cek: segitiga per tokoh 5–15 ribu dan total < 150 ribu; draw call < 120 di K1 dan K2 pc/hp; waktu bangun tokoh di profil HP lambat (kalau lebih dari ±50 ms per tokoh, pindah ke Web Worker); chunk `cast` ≤ 120 KB gzip; LCP tidak berubah; overlay K1 dan K2 dengan keyframe (hanya di chat); console bersih; `build`, `typecheck`, `lint`, `format:check`; tes FPS di HP user.

**Selesai bila** Heru, Bu Dewi, Sinta, Bayu, Nadia, Fajar dan merpati mirip turnaround dari depan, samping dan belakang, berpose seperti K2, dalam anggaran, dan disetujui user.

#### Plan tahap 4 (disusun 1 Nov setelah riset dan jawaban user, disetujui dan dibangun 1 Nov)

Keputusan dari riset dan jawaban user:

| Topik              | Keputusan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Take               | K0 jeda 0,9 → crane down 1,0 → K1 jeda 0,3 → masuk 1,2 → K2 jeda 0,3 → dolly in + pan kiri 0,8 → K2.1 tanpa jeda → whip pan 0,7 → K2.2 jeda 0,6 (akhir take sementara). Total 4,0 → 5,8 layar. `KeyName` mendapat `K2.1` dan `K2.2`. **Revisi 1 Nov:** masuk 2,0, total 6,6 layar                                                                                                                                                                                                                                            |
| Gerak dari scroll  | Kamera, Heru, pintu dan burung yang keluar frame adalah fungsi murni dari `p` (dihitung tiap frame, otomatis bisa diputar mundur). Tidak memakai `AnimationMixer`                                                                                                                                                                                                                                                                                                                                                            |
| Whip pan           | Dipicu, bukan disampel. Begitu `p` melewati ambang di segmen K2.1 → K2.2, kamera berputar sendiri ±0,45 s seperti footage; scroll balik melewati ambang memutar balik. Sebelum dan sesudahnya kamera hanya hanyut pelan mengikuti scroll                                                                                                                                                                                                                                                                                     |
| Motion blur        | Hanya selama whip (±0,3 s): scene dirender ke target, lalu satu pass blur searah pan yang sebanding kecepatan putar dan sekaligus melakukan tone mapping dan sRGB. Di luar whip render langsung ke layar seperti sekarang. Mati di mode hemat                                                                                                                                                                                                                                                                                |
| Inersia kamera     | Pegas teredam kritis (posisi + kecepatan, solusi tertutup, tidak bergantung FPS) pada `p`, mengganti `shown += (target − shown)·dt·8`. Waktu redam ±0,3 s, disetel saat review (HP sudah punya momentum scroll native). Di K2.1 kecepatan kamera menyambung, tidak berhenti                                                                                                                                                                                                                                                  |
| Kamera K2.1, K2.2  | Dihitung dengan solver SciPy dari frame akhir footage `k2 - k2.1` dan `k2.1 - k2.2` (pc dan hp); ruangan tetap, hanya kamera yang dicari; error per titik dilaporkan. Jalur K2 → K2.1 maju melewati atas kepala Heru seperti footage                                                                                                                                                                                                                                                                                         |
| Heru               | K1: badan menyerong ke pintu, tangan kiri di gagang batang daun kanan (IK). Masuk: mendorong daun kanan ke dalam dengan satu dorongan, tangan ikut busur pintu lalu lepas, ±4 langkah (stride ±0,7 m), berhenti di posisi K2 menghadap ke dalam. Selama K2 → K2.2 tetap berdiri dekat pintu, napas halus, kepala menoleh ke kiri (Sinta, Bayu) lalu ke kanan (Nadia, Fajar), disampel dari `p`. **Revisi 1 Nov (user):** di K1 Heru menghadap kamera, lalu berbalik dan masuk dengan jam sendiri pada laju alami (lihat log) |
| Gait               | Fase langkah dari jarak tempuh, bukan waktu, jadi kaki tidak meluncur saat kecepatan berubah dan berjalan mundur saat scroll naik. Kaki yang menapak dikunci di lantai dengan IK dua tulang (`rig.ik`), pinggul naik-turun dan memutar, lengan berayun berlawanan. Ditulis sendiri                                                                                                                                                                                                                                           |
| Aksi staf          | Loop berbasis waktu seperti burung K0: dibatasi 30 fps (20 di hemat), hanya selama ruangan terlihat; mati di `?shot`. Sinta mengetik dengan jempol, layar HP menyala, gelembung chat hijau polos (tanpa logo) muncul dari layar tiap beberapa detik; Bayu mengetik dan sesekali melirik tumpukan slip; Nadia menopang dagu dengan kepala sedikit bergoyang; Fajar menggaruk kepala berulang dengan kepala miring; Bu Dewi tetap di konter (juga selama whip pan), napas dan kepala sedikit mengikuti Heru                    |
| Wajah              | Kedip saja: satu tulang kecil per mata (skala vertikal), kedip acak tiap 3–6 s untuk semua tokoh. Ekspresi tetap seperti tahap 3                                                                                                                                                                                                                                                                                                                                                                                             |
| Pegas              | `@pixiv/three-vrm-springbone` 3.5.5 (disetujui), dipasang versi pas, tanpa file VRM: joint dan collider (bola kepala, kapsul bahu dan dada) dibuat di kode. Dibungkus langkah tetap 60 Hz (maks 4 langkah per frame) karena redamannya per frame; `reset()` + settle untuk `?shot`, still dan lompatan `?k=`. Ikut chunk tokoh (perkiraan +10–15 KB gzip, diukur saat build)                                                                                                                                                 |
| Bagian berpegas    | Heru: 3 rantai ujung rambut belakang, lanyard + kartu, tas. Nadia: kuncir. Bu Dewi dan Sinta: ujung hijab depan, samping dan belakang (kaku, gerak halus). Fajar tidak punya ujung kain yang menjuntai, jadi tanpa pegas. Tulang ujung ditambah lewat `extraJoints`, bobot mesh SDF dihitung ulang dari posisi vertex (di tahap 3 semuanya masih kaku ke `head`, `chest` atau `spine`)                                                                                                                                       |
| Burung K0          | Terbang ambient tetap di K0. Selama ±35% awal crane down, kawanan ditambah gerak keluar ke kanan atas yang disampel dari `p` seperti footage `k0 - k1`, jadi kembali masuk saat scroll naik                                                                                                                                                                                                                                                                                                                                  |
| Bayangan           | Shadow map diperbarui hanya saat Heru atau pintu bergerak, maks 30 Hz. Aksi kecil staf dan pegas tidak memicu update (bayangan sedikit tertinggal, tidak terlihat). Ukuran map tetap 1024 (HP) dan 2048 (desktop)                                                                                                                                                                                                                                                                                                            |
| Fallback dan still | Still K2.1 dan K2.2 (pc, hp) ditambah untuk fallback tanpa WebGL. Versi tumpuk tidak berubah (beat 2 tanpa copy)                                                                                                                                                                                                                                                                                                                                                                                                             |

Langkah:

1. Persiapan: pasang `@pixiv/three-vrm-springbone@3.5.5` di `site/` (versi pas, cek `npm audit`). Ukur titik ruangan di frame akhir footage K2.1 dan K2.2 (pc dan hp, di scratchpad), tambah solve kamera saja di `tools/camera-solve/`, laporkan error, perbarui `data.json`.
2. Take dan kamera: `timing.ts` (segmen baru, `K2.1`, `K2.2`), `takes/home/index.ts` (jalur K2 → K2.1, hanyut di K2.1, whip, hanyut ke K2.2), keadaan whip berbasis waktu di `world/index.ts`, pegas teredam kritis untuk `p`, `?k=K2.1|K2.2`.
3. Inti gerak: modul `world/motion/` berisi pegas teredam kritis, pembungkus springbone langkah tetap, jam ambient bersama (burung dan staf), gait dari jarak tempuh. Loop ambient 30 fps diperluas dari burung ke ruangan.
4. Heru: pose K1 dengan tangan di gagang, dorong pintu (engsel `street.hinge` ikut tangan), jalan masuk, berhenti, tolehan kepala di K2.x, napas. Lab: `/?lab=heru&walk` untuk melihat siklus jalan dari samping.
5. Staf dan Bu Dewi: aksi loop di atas pose K2 (`poses.ts` jadi pose dasar), gelembung hijau Sinta (sprite kecil, satu draw call), tulang mata dan kedip untuk semua tokoh.
6. Pegas: tulang ujung dan bobot baru untuk Heru, Nadia, Bu Dewi, Sinta; collider; cek tidak ada rambut atau hijab yang menembus bahu saat Heru berjalan.
7. Burung keluar frame saat crane down.
8. Motion blur whip (render target + pass blur, hanya selama whip).
9. Bayangan: update dibatasi seperti di tabel.
10. Still K2.1, K2.2 pc/hp (`tools/render/stills.mjs`), still K1 dirender ulang (pose Heru baru). Bake AO tidak perlu diulang (set tidak berubah).
11. Cek:
    - urutan frame K1 → K2 dan K2 → K2.2 pc/hp berdampingan dengan footage (hanya di chat);
    - kaki yang menapak bergeser < 1 cm di dunia saat scroll maju dan mundur;
    - whip maju dan mundur, scroll cepat dan lambat;
    - FPS di Edge GPU dan profil CPU 4× saat scroll K1 → K2.2 dan saat diam di K2.2;
    - draw call < 120 (pass blur +1), segitiga < 150 ribu, chunk tokoh ≤ 120 KB gzip;
    - console bersih; `build`, `typecheck`, `lint`, `format:check`;
    - tes HP oleh user (FPS saat scroll dan saat diam di K2.2, panas setelah ±1 menit).

**Selesai bila** Heru membuka pintu dan berjalan masuk tanpa kaki meluncur (maju dan mundur), staf bergerak seperti footage, kamera K2.1 dan K2.2 cocok dengan footage dengan whip pan yang terasa cepat, pegas terlihat wajar, dalam anggaran, dan disetujui user.

#### Plan tahap 5 (revisi 2 Nov dari keyframe K3/K4 dan blockout K2.2 → K3, disetujui 2 Nov, sedang dikerjakan)

Versi 1 Nov (arc ke belakang bahu Bu Dewi lalu dolly in, leaflet di stand akrilik, kartu HP di pita bawah) diganti. Acuan baru dari user 2 Nov: keyframe K3 dan K4 pc/hp di `refs/keyframes/` dan blockout `refs/footage/blockout/K2.2 - K3 blockout v3.mp4`. Urutan prioritas: keyframe > blockout > Master 11b > dokumen tim.

Acuan yang terbaca:

| Acuan                                                                                                         | Isi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blockout K2.2 → K3 (8 dtk, label dan denah di frame; penanda waktu "Akhir K2.2", "Akhir dolly", "K2.4", "K3") | **0–2 s, dolly lurus + pan kiri:** kamera berjalan di lorong kanan (dilihat dari pintu) ke dekat dinding belakang, naik 1,15 → 1,45 m, menoleh kiri 7° → 102°. **2–4 s, orbit ke bahu kanan Bu Dewi:** lewat belakang konter, di antara Bu Dewi dan dinding belakang, dari kanan ke kirinya; menoleh 129° → 194°, menunduk 0° → 11°, tinggi 1,48 m. **4–5 s, berhenti 1 s (K2.4, over-the-shoulder, menunduk 14°):** Heru meletakkan brosur di konter, Bu Dewi menunduk melihatnya. **5–7,5 s, tilt down + push in di tinggi tetap 1,48 m:** menunduk 15° → 90°, kamera maju melewati bahu kanan Bu Dewi sampai tepat di atas konter; tangan Bu Dewi meraih brosur. **7,5–8 s, diam di K3:** keduanya memegang tepi brosur. Sepanjang take Heru berjalan dari dekat pintu lewat celah tengah ke seberang konter, brosur di tangan kanan; Bu Dewi mengangkat kepala di ±3 s |
| K3 pc                                                                                                         | Tampak atas lurus. Leaflet putih ±1,35:1 lanskap, strip ungu tipis dekat tepi atas, memenuhi ±60% lebar dan ±79% tinggi frame. Tangan kanan Heru (kulit lebih gelap) di kiri atas memegang sudut kiri atas; tangan kanan Bu Dewi di kanan bawah memegang sudut kanan bawah. Binder ungu tertutup di tepi kanan atas. Permukaan konter putih keunguan (#f0e6f2)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| K3 hp                                                                                                         | Leaflet potret ±1:1,39, memenuhi ±90% lebar. Tangan Heru dengan manset jas ungu dan kemeja putih di kiri atas, tangan Bu Dewi dengan lengan krem di kanan bawah                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| K4 pc                                                                                                         | Binder ungu terbuka di tengah, satu halaman krem: ring perak di kiri, 4 tab di kanan (kuning #fff346, toska #23f5ee, pink #ff9ad8, lila #b986dc), sampul #8442b9 di belakang halaman. Pensil kuning di kiri, pensil pink di kanan. Tangan Heru di kiri atas dan Bu Dewi di kanan bawah, keduanya bertumpu di meja. Permukaan lebih lila (#cfbee1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| K4 hp                                                                                                         | Binder yang sama terpotong di kiri (ring di tepi kiri), halaman ±80% lebar dan ±64% tinggi frame; tanpa tangan dan pensil                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

Di K3/K4 kamera menghadap pintu (menoleh ±182°) dan menunduk 90°, jadi atas frame adalah sisi Heru dan bawah frame sisi Bu Dewi. Tangan di kiri atas adalah tangan kanan Heru, tangan di kanan bawah tangan kanan Bu Dewi. Tulisan leaflet dan binder tegak bagi Bu Dewi dan kamera.

Keputusan (riset dan jawaban user 2 Nov):

| Topik            | Keputusan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kamera K2.2 → K3 | Ikut blockout: dolly lurus + pan kiri, orbit di belakang Bu Dewi ke bahu kanannya, melambat di K2.4 saat brosur diletakkan (tanpa copy, bukan jeda penuh), tilt down + push in ke tampak atas. Rig sendiri: posisi dari kurva Catmull-Rom sentripetal melewati titik blockout yang disesuaikan ke ruangan situs; arah dari yaw dan pitch (Euler `YXZ`), bukan `lookAt`, karena `lookAt` tidak stabil saat arah pandang sejajar sumbu up (menunduk 90°). FOV di-blend dari K2.2 ke K3                                                                                                                                                               |
| Kamera K3 → K4   | Tetap tampak atas, truck ke kanan ±35 cm ke arah binder. Heru menarik binder ke tengah dan membukanya; leaflet keluar frame di kiri                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Kamera K3, K4    | Tanpa solver: bidang datar tanpa titik ruangan, jadi jarak dan FOV saling menggantikan. Sudut kertas diukur di keyframe (skrip kecil di scratchpad), lalu tinggi dihitung dari FOV: jarak = tinggi frame / (2·tan(FOV/2)). Contoh pc: A4 lanskap 21 cm = 79% tinggi frame, jadi frame 26,6 cm; dengan FOV K2.2 (34°) kamera ±0,44 m di atas konter, ±1,44 m dari lantai, dekat 1,48 m di blockout. HP: FOV dipersempit ke ±45° vertikal selama tilt (74° dari K2.2 terlalu cembung untuk tampak atas), tingginya menyesuaikan. Roll 0. `tools/camera-solve` tidak dipakai di tahap ini                                                             |
| Durasi           | K2.2 → K3 2,0 layar (dolly 0,5, orbit 0,5, melambat di K2.4 0,3, tilt + push 0,7) + jeda K3 1,2; K3 → K4 0,6 + jeda K4 1,5. Take 6,6 → 11,9 layar. `KeyName` mendapat `K2.4`, `K3`, `K4` (`K2.4` titik sambungan seperti `K2.1`)                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Heru             | Jam sendiri seperti beat 1 (laju alami, dikejar pegas kritis dari scroll, bisa diputar mundur). Dari posisi K2 berjalan lewat celah tengah (antara meja Bayu dan Nadia) ke seberang konter, brosur di tangan kanan (menempel ke tulang tangan), meletakkannya datar di konter (IK), tangan tetap memegang sudut kiri atas. Beat 4: tangan kanan menggeser brosur ke kiri keluar frame, kedua tangan menarik binder ke tengah dan membuka sampulnya, lalu tangan kanan bertumpu di kiri atas seperti K4. Wajah Heru tidak terlihat di K3/K4                                                                                                         |
| Bu Dewi          | Mengangkat kepala saat Heru mendekat, menunduk melihat brosur, tangan kanan meraih dan memegang sudut kanan bawah (IK), lalu bertumpu di kanan bawah di K4. Ekspresi bergeser dari prihatin (K2) ke tertarik saat brosur diletakkan (terlihat selama orbit). Anggukan dari dokumen tim tidak dipakai karena kamera tampak atas                                                                                                                                                                                                                                                                                                                     |
| Tangan close-up  | Tangan detail untuk tampak atas: SDF + `MarchingCubes` (telapak, 4 jari dengan buku jari, jempol, kuku lebih terang di atlas), manset jas ungu + kemeja putih Heru, lengan krem Bu Dewi; ±3–5 ribu segitiga per tangan. Menggantikan tangan biasa hanya saat kamera menunduk lebih dari ±60°. Pose jari tetap (memegang tepi, bertumpu)                                                                                                                                                                                                                                                                                                            |
| Properti         | **Leaflet** A4 (29,7 × 21 cm) putih dengan strip ungu tipis dekat tepi atas: lanskap di langkah layout 0–2, potret di 3–4, mengikuti keyframe pc dan hp. **Binder** ring tebal (`refs/Properti/Binder tebal.png`): sampul ungu, 4 ring perak, tumpukan halaman krem, 4 tab warna keyframe di tepi kanan; saat dibuka sampul depan berputar ke bawah binder, jadi yang tampil satu halaman bertab; halaman sedikit melengkung dekat ring. **Pensil** kuning dan pink (heksagonal, ujung kayu dan grafit) di konter sejak K2. Binder tertutup ada di konter sejak K2. Stand akrilik dihapus                                                          |
| Set              | Printer format besar + 3 cetakan berbingkai di dinding kanan (dilihat dari pintu, Master 11b); jalur dolly lewat di dekatnya, jadi jaraknya dicek di sketsa. Permukaan konter tetap #fbf7f8; nuansa lila keyframe dari preset cahaya close-up. Kalau tidak cukup, alas meja lila di bawah binder diputuskan saat review sketsa. Bake AO ulang                                                                                                                                                                                                                                                                                                      |
| Cahaya           | Preset close-up K3/K4: lembut dan merata dari atas, bayangan tangan pendek dan lunak seperti keyframe; di-blend dari preset ruangan pagi selama tilt down. Bayangan tangan di kertas dari shadow map kalau cukup halus; kalau tidak, bayangan kontak lembut (decal) di bawah tangan                                                                                                                                                                                                                                                                                                                                                                |
| Copy desktop     | HTML asli lewat anchor `matrix3d` di wajah leaflet dan halaman binder. Saat jeda kamera tegak lurus ke kertas, jadi transform hampir 2D; kotak diberi ukuran tampilan saat jeda supaya teks tajam. Leaflet: H2 "Empat cara kami membantu usaha Anda" di bawah strip ungu dan di kanan jari Heru, 4 kolom layanan (judul + isi, label "E-course segera hadir" di panel 4). Binder, semua di satu halaman: H2, intro, 4 tab industri di tab berwarna (tombol tab ARIA, teks tegak di tab, klik dan panah keyboard, port dari `reference/site-nextjs/components/story/Binder.tsx`), 4 contoh tab aktif, tombol Konsultasi gratis dan teks di bawahnya |
| Copy HP          | Juga di kertas, tanpa kartu pita bawah: di keyframe hp kertas memenuhi layar (leaflet ±336 × 570 px, halaman binder ±300 × 520 px di 375 × 812). Leaflet: H2 + 4 layanan bertumpuk. Binder: H2, contoh tab aktif, tombol. Tab di keyframe hanya ±22 px lebar, jadi area sentuhnya diperluas ke luar halaman sampai ≥ 44 px (WCAG 2.2 AA minimal 24 px). Kalau tidak muat di layar 360 px, contoh digeser dengan scroll-snap seperti plan lama                                                                                                                                                                                                      |
| Tangan dan copy  | HTML tidak bisa tertutup objek 3D. Tata letak copy menghindari sudut kiri atas (jari Heru) dan kanan bawah (jari Bu Dewi) dengan margin dari posisi tangan saat jeda. Selama gerak, `clip-path: polygon()` sederhana (≤ 8 titik, dari kotak tangan yang diproyeksikan) memotong teks di bawah jari. Copy muncul setelah tangan diam di jeda dan mulai pergi saat gerak berikutnya mulai                                                                                                                                                                                                                                                            |
| Staf             | Aksi loop dan awan mendung tetap berjalan selama dolly dan orbit (terlihat dari samping dan belakang). Loop ambient berhenti saat kamera tampak atas karena ruangan tidak terlihat                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Halaman          | Placeholder `#layanan` diganti: link menu Layanan melompat ke jeda K3. Versi tumpuk (reduced motion, tanpa JS) mendapat section Layanan dan Use case dengan still K3/K4. Fallback still mendapat K3 dan K4                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Anggaran         | Draw call < 120 dan segitiga < 150 ribu di setiap titik. Titik terberat adalah orbit (ruangan, 6 tokoh, properti). Di K3/K4 sebagian besar ruangan di luar frustum; tambahannya 2 tangan close-up (±10 ribu), leaflet, binder (±4–6 ribu) dan pensil. Tangan close-up ikut chunk tokoh (≤ 120 KB gzip); still K3/K4 ±60–100 KB                                                                                                                                                                                                                                                                                                                     |

Catatan untuk tim (dokumen beat 3–4 perlu diperbarui): leaflet A4 datar di konter tanpa stand akrilik, K3/K4 tampak atas dengan tangan Heru dan Bu Dewi, titik K2.4, tanpa anggukan, gerak K3 → K4 (truck kanan) belum ada blockout-nya dan dirancang di sini.

Langkah:

1. Ukur dan sketsa:
   - ukur sudut kertas dan posisi tangan di keyframe K3/K4 (skrip di scratchpad);
   - petakan titik jalur blockout ke ruangan situs: lorong kanan, belakang konter, jarak ke printer, dinding belakang dan kepala Bu Dewi;
   - greybox kamera K2.4, K3, K4 pc/hp dengan kotak pengganti leaflet, binder, pensil dan tangan, plus area copy dan zona tangan;
   - urutan frame K2.2 → K3 berdampingan dengan blockout.

   **Berhenti untuk review di chat.**

2. Set dan properti: printer + 3 bingkai, leaflet (lanskap atau potret per layout), binder bertab yang bisa dibuka, pensil; bake AO ulang.
3. Tangan close-up Heru dan Bu Dewi, dibandingkan dengan keyframe (hanya di chat).
4. Gerak:
   - take dan kamera: `timing.ts`, rig yaw/pitch, titik K2.4/K3/K4, `?k=K2.4|K3|K4`;
   - Heru berjalan ke konter, brosur, binder dan pensil;
   - Bu Dewi: kepala, tangan, ekspresi;
   - cahaya close-up.
5. Copy desktop dan HP: komponen Leaflet dan Binder, anchor baru, clip-path tangan, timing masuk dan keluar.
6. Halaman: `#layanan` ke K3, versi tumpuk, still K3/K4 pc/hp, fallback.
7. Cek:
   - render jeda K3/K4 pc (1280×720) dan hp (375×812 dan 360×640) berdampingan dengan keyframe (hanya di chat);
   - urutan frame K2.2 → K3 berdampingan dengan blockout;
   - scroll maju dan mundur;
   - teks tajam saat jeda, tidak ada teks tertutup jari;
   - tab binder dengan mouse, keyboard dan sentuhan;
   - anggaran: draw call, segitiga, chunk;
   - console bersih;
   - `build`, `typecheck`, `lint`, `format:check`.

**Selesai bila** jalur kamera mengikuti blockout, K3 dan K4 cocok dengan keyframe pc dan hp, copy tajam dan bisa dibaca serta diklik di desktop dan HP, dalam anggaran, dan disetujui user.

#### Plan tahap 6 (disusun 7 Nov dari 8 video tim dan jawaban user, plan disetujui 7 Nov, tahap disetujui 7 Nov)

Acuan: 8 video 16:9 di `refs/footage/tahap6/` (belum ada versi 9:16), Master 1, 2 dan 7, dokumen tim beat 4–5b. Urutan prioritas: keyframe K4 > video > Master > dokumen tim.

**Arah video.** Tujuh nama file berarti "akhir - awal"; hanya `k5a.5 - k5a.6` yang "awal - akhir". Dicek dengan mencocokkan frame akhir dan frame awal video berikutnya (selisih piksel rata-rata 1,4–14, urutan terbalik 31–79). Urutan kontinu:

| Gerak         | File                          | Durasi | Kamera                                                                                                                                                                                                      | Isi                                                                                                                                                                                                                                                                                                  |
| ------------- | ----------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K4 → K4.1     | `k41 -k4` (1920×1080, 30 fps) | 6,1 s  | Dari tampak atas binder kamera naik sambil berputar 180° (gambar berputar searah jarum jam, ±0–3 s), lalu tilt up ke over-the-shoulder di belakang Heru (Heru di tepi kanan, membelakangi kamera). Berhenti | Bu Dewi berdiri di balik konter, kedua tangan di konter, tersenyum lalu mengangguk dengan mata terpejam (±5,5 s). Binder terbuka di tengah konter, leaflet di kanan (dari sisi Heru), rak rim kertas dan pintu kayu kelas di belakangnya. Cahaya pagi hangat ruangan, berkas sinar di lantai         |
| K4.1 → K4.2   | `k4.2-k4.1`                   | 3 s    | Dolly mundur lurus dari konter lewat lorong tengah, menembus pintu kaca yang terbuka (±1,0–1,5 s, sangat cepat), terus mundur sampai frontal ke fasad. Berhenti                                             | Heru dan Bu Dewi tetap di konter. Daun pintu menutup setelah kamera lewat. K4.2: fasad COMPANY frontal setinggi mata, pintu tertutup di tengah, kanopi, jendela kiri, pilar mint ruko buah di kanan, papan COMPANY terpotong di atas. Cahaya luar lebih terang dan netral dari K1                    |
| K4.2 → K5a.1  | `k5a.1 - k4.2`                | 3 s    | Dolly out dan sedikit naik, makin lebar. Berhenti                                                                                                                                                           | Bayangan Heru dan Bu Dewi di balik kaca buram (±0,5 s), pintu terbuka (±1 s), keduanya keluar. K5a.1: COMPANY di kiri, ruko buah dengan panel putih di kanan, rangka billboard di kiri atas, jalan di bawah; Heru di kiri menahan daun pintu, Bu Dewi di kanan                                       |
| K5a.1 → K5a.2 | `k5a.2 - k5a.1`               | 3 s    | Truck right dari diam, makin cepat                                                                                                                                                                          | Keduanya berjalan ke kanan berdampingan. K5a.2: panel ruko buah dan laundry                                                                                                                                                                                                                          |
| K5a.2 → K5a.3 | `k5a.3 - k5a.2`               | 3 s    | Truck right rata (±0,3 lebar frame per detik), tidak berhenti                                                                                                                                               | K5a.3: panel sepatu dan warteg                                                                                                                                                                                                                                                                       |
| K5a.3 → K5a.4 | `k5a.4 - k5a.3`               | 3 s    | Sama                                                                                                                                                                                                        | K5a.4: panel kosmetik dan warnet. Heru dan Bu Dewi bertukar posisi seperti saling menembus (cacat video, tidak diikuti)                                                                                                                                                                              |
| K5a.4 → K5a.5 | `k5a.5 - k5a.4`               | 3 s    | Sama                                                                                                                                                                                                        | K5a.5: panel warung dan elektronik, tepi kantor Kreatekno di kanan                                                                                                                                                                                                                                   |
| K5a.5 → K5a.6 | `k5a.5 - k5a.6`               | 3 s    | Truck right melambat sampai berhenti                                                                                                                                                                        | Heru mendahului, membuka pintu kaca Kreatekno dan berdiri di baliknya; Bu Dewi berjalan ke pintu. K5a.6: kantor Kreatekno (kaca ungu dua lantai, pita KREATEKNO, plakat kayu kosong dan lampu kuningan di kiri pintu), ruko elektronik di tepi kiri, ruko ujung abu-biru muda dengan balkon di kanan |

Deret ruko di video sama dengan Master 7: buah (mint), laundry (krem), sepatu (pink), warteg (cyan muda), kosmetik (hijau), warnet (biru), warung (krem pucat), elektronik (mint toska), Kreatekno (ungu), ruko ujung (abu-biru). Tiap ruko ±7 m, sama dengan ruko buah dan laundry di situs (Master 7: ruko 0,62 × lebar COMPANY 11,6 m). Jadi dari COMPANY ke pintu Kreatekno ±60 m.

**Selisih dengan acuan lain:**

- Dokumen tim tidak punya K4.1, K4.2, K5a.1–K5a.6. K5a.6 setara K5 dokumen tim (beat 6 mulai dari sini). Di K5 dokumen tim panel elektronik (CTA) ada di kiri frame; di video panel itu sudah hampir keluar frame di K5a.6 dan terbaca di K5a.5. Ikut video.
- Dokumen tim: Heru dan Bu Dewi keluar bersama kamera. Video: kamera keluar sendiri dulu (K4.2), keduanya menyusul (K5a.1). Ikut video.
- Anggukan Bu Dewi (dokumen tim beat 4) yang tidak dipakai di tahap 5 sekarang ada di K4.1.
- Master 2 menaruh ruko pink di kiri Kreatekno; video dan Master 7 menaruh ruko elektronik. Ikut video.
- Video K4 memakai 4 alat tulis dan tanpa tangan; situs tetap mengikuti keyframe K4 (pensil kuning dan pink, tangan Heru dan Bu Dewi).
- STORY-STAGE (pertanyaan 2 untuk tim): video bergerak rata, web perlu jeda baca. Jawaban di bawah: hanyut pelan.

Keputusan (jawaban user 7 Nov):

| Topik                                | Keputusan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyframe                             | `KeyName` mendapat `K4.1`, `K4.2`, `K5a.1`–`K5a.6`. Semua dari frame akhir video (pc); HP dirancang sendiri karena belum ada video 9:16                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Durasi (±8 layar, take 11,9 → ±19,9) | K4 → K4.1 1,0; jeda K4.1 0,3; K4.1 → K4.2 0,6; K4.2 → K5a.1 0,7 (K4.2 titik lewat yang melambat, tanpa jeda); jeda K5a.1 0,2; lima gerak truck 0,5; empat jeda hanyut di K5a.2–K5a.5 0,6; jeda K5a.6 0,3. Total 8,0. Disetel di review greybox                                                                                                                                                                                                                                                                                                                                                                              |
| Kamera K4 → K4.1                     | Rig yaw/pitch tahap 5: dari tampak atas (yaw ±182°, pitch 90°) kamera naik sambil yaw berputar 180° dengan pitch tetap 90° (gambar berputar seperti video), lalu pitch naik ke ±15° menunduk sambil bergerak ke belakang kiri Heru. FOV di-blend. Copy binder memudar saat kamera mulai bergerak (aturan tahap 5)                                                                                                                                                                                                                                                                                                           |
| Kamera K4.1 → K4.2                   | Dolly mundur lurus lewat celah tengah dan pintu, lalu ke trotoar. FOV menyempit dari ruangan ke lensa panjang K4.2; diinterpolasi lewat tinggi frustum di bidang fasad (FOV dihitung dari jarak tiap frame), bukan FOV langsung, supaya tidak terasa zoom. Near plane dan daun pintu dicek supaya kamera tidak menembus kusen                                                                                                                                                                                                                                                                                               |
| Kamera K4.2, K5a.1 dan truck         | Diukur dari frame akhir video dengan `tools/camera-solve` (fasad COMPANY, pintu, kanopi dan panel ruko punya ukuran yang diketahui). Truck: kamera frontal sejajar fasad (tanpa pan), tinggi dan FOV tetap, x bergerak; panel di layar tidak berubah ukuran, jadi copy tetap 1:1                                                                                                                                                                                                                                                                                                                                            |
| Ritme truck                          | **Revisi 7 Nov (user):** kamera berhenti diam di K5a.2–K5a.5 (dulu hanyut pelan ±15–20%); tiap gerak antar jeda mulai dan berhenti halus. Tokoh berjalan dengan jam yang mengejar scroll maju dan mundur (paling cepat 1,5×), dipindah langsung hanya saat di luar layar                                                                                                                                                                                                                                                                                                                                                    |
| Jeda tanpa copy                      | Jeda pendek di K4.1 (anggukan) dan K5a.1 (keluar pintu); K4.2 hanya melambat lalu lanjut                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Pintu COMPANY                        | Ikut video: daun pintu menutup sendiri setelah kamera keluar (di situs sekarang tetap terbuka 83° sejak beat 1), lalu ditarik ke dalam oleh Heru di K4.2 → K5a.1 dan ditahan sampai Bu Dewi keluar, menutup lagi setelah keduanya lewat                                                                                                                                                                                                                                                                                                                                                                                     |
| Tokoh                                | K4.1: Heru berdiri di konter membelakangi kamera, Bu Dewi tersenyum dan mengangguk (kepala + kelopak). Tangan close-up K4 berganti ke tangan biasa saat pitch < 60° (mekanisme tahap 5), tangan tetap di konter. K4.2 → K5a.1: keduanya berjalan dari konter ke pintu di luar frame, keluar. Truck: berdampingan tanpa bertukar, Heru di kiri, Bu Dewi di kanan; di K5a.5 → K5a.6 (panel kosong dan CTA) Heru mempercepat langkah lewat sisi jalan, sampai di pintu Kreatekno, membukanya dan berdiri di baliknya; Bu Dewi berjalan ke pintu                                                                                |
| Langkah                              | Campuran: gait dari jarak tempuh (kaki menapak tanpa meluncur) sampai ±2,5 m/s jalan cepat (revisi review greybox 7 Nov, sebelumnya ±1,8); di atas itu irama langkah tetap di batas dan kaki sedikit meluncur (hanya saat scroll cepat). Posisi tokoh dari scroll lewat pegas kritis seperti kamera. Bu Dewi mendapat siklus jalan sendiri (`cast/walk.ts` dibuat umum), hijab dengan pegas tahap 4                                                                                                                                                                                                                         |
| Cahaya                               | Preset luar baru "pagi menjelang siang": matahari lebih tinggi dan lebih netral, tetap dari kiri, langit biru dengan awan low-poly (Master 7). Di-blend saat kamera melewati pintu di K4.1 → K4.2 (luar tidak terlihat sejak K2). Ruangan di K4.1 tetap cahaya pagi tahap 5. Bayangan matahari: kamera bayangan ikut x kamera dengan snapping per texel supaya tidak bergetar                                                                                                                                                                                                                                               |
| Set                                  | Set A diperpanjang ±80 m: 8 ruko dua lantai (pilar, lis, panel putih lantai 2, bagian depan terbuka dengan isi toko sederhana: peti buah, rak baju dan mesin cuci, rak sepatu, etalase lauk dan bangku, rak kosmetik, meja PC, gantungan dan rak jajanan, rak elektronik), kantor Kreatekno (fasad kaca ungu, pita KREATEKNO dari glyph seperti huruf COMPANY, pintu kaca yang bisa dibuka, plakat kosong untuk beat 9b, lampu kuningan, lobi terang samar di balik kaca), ruko ujung, trotoar, kerb dan jalan. Ruko buah dan laundry yang sudah ada dibangun ulang dengan detail yang sama. Lobi dalam dibangun di tahap 7 |
| Chunk dan memori                     | Deret ruko di chunk `sets/row` sendiri (≤ 120 KB gzip), dibangun saat kamera mendekati K4.1. Geometri digabung per ruko (bukan satu mesh untuk seluruh deret) supaya frustum culling tetap jalan. Maksimal dua set hidup: ruang depan COMPANY dilepas setelah K5a.2 dan dibangun ulang saat scroll mundur. AO di-bake per ruko                                                                                                                                                                                                                                                                                              |
| Copy                                 | Selalu terlihat seperti cetakan di panel, HTML asli lewat anchor `matrix3d` di tiap panel: buah = kicker "Cara kerja" + H2, laundry/sepatu/warteg/kosmetik = langkah 1–4 (nomor, judul, isi, dari `home.journey`), warnet dan warung kosong, elektronik = tombol "Konsultasi gratis" (link WhatsApp) dengan panah ke pintu Kreatekno. Elemen di luar layar disembunyikan (`visibility: hidden`) supaya tidak bisa di-tab saat tidak terlihat                                                                                                                                                                                |
| HP                                   | Satu panel per jeda: tiap jeda hanyut pc dibagi dua di HP (panel kiri, geser pendek, panel kanan), panel kosong dilewati; linimasa scroll sama dengan pc. Kamera HP dirancang sendiri: K4.1 Bu Dewi di tengah dengan kepala Heru di bawah, K4.2 pintu dan kanopi, K5a.1 pintu dengan kedua tokoh, truck dengan panel ±84% lebar layar. Kalau langkah 2 tidak muat di panel 360 px, panel di layout HP dibuat lebih tinggi (diputuskan di greybox)                                                                                                                                                                           |
| Halaman                              | `#cara-kerja` jadi penanda lompat di tengah jeda K5a.2 (section placeholder di `page.tsx` dihapus). Versi tumpuk: section Cara kerja dengan still dan langkah. Still pc K4.1, K5a.1, K5a.2–K5a.6 dan HP per panel; fallback tanpa WebGL dengan copy di still lewat `quadMatrix3d` seperti K3/K4                                                                                                                                                                                                                                                                                                                             |
| Anggaran                             | Draw call < 120 dan segitiga < 150 ribu di setiap titik. Titik terberat diperkirakan K4.1 → K4.2 saat ruangan dan jalan sama-sama terlihat lewat pintu, dan frame truck dengan ±3 ruko berisi barang + 2 tokoh                                                                                                                                                                                                                                                                                                                                                                                                              |

Catatan untuk tim: tambahkan K4.1, K4.2, K5a.1–K5a.6 ke dokumen (K5a.6 = K5), urutan keluar (kamera dulu, tokoh menyusul), anggukan pindah ke K4.1, panel CTA terbaca di K5a.5; versi 9:16 untuk beat 5a–5b belum ada; di video Heru dan Bu Dewi saling menembus di K5a.3 → K5a.4.

Langkah:

1. Ukur dan sketsa greybox:
   - solve kamera K4.2, K5a.1 dan satu frame truck (K5a.3) dari video; ukur K4.1 terhadap konter dan Bu Dewi;
   - deret ruko berupa kotak berwarna dengan panel putih dan kotak area copy, kantor Kreatekno dan ruko ujung sebagai kotak;
   - jalur kamera K4 → K5a.6 pc dan HP, posisi tokoh sementara;
   - urutan frame berdampingan dengan video (hanya di chat), K4.1–K5a.6 pc dan HP, cek teks HP di panel 360 px.

   **Berhenti untuk review di chat.**

2. Set: 8 ruko dengan isi toko, kantor Kreatekno, ruko ujung, jalan panjang, chunk `sets/row`, pelepasan set, bayangan yang ikut kamera, bake AO. **Review di chat.**
3. Gerak dan cahaya: `timing.ts`, kamera (putar, dolly lewat pintu, dolly out, truck dengan hanyut), pintu COMPANY dan Kreatekno, anggukan Bu Dewi, keluar pintu, jalan berdampingan dengan langkah campuran, Heru menyalip dan membuka pintu, preset luar. **Review di chat** (urutan frame dan video scroll).
4. Copy dan halaman: komponen panel journey ID/EN, anchor, CTA, HP satu panel per jeda, `#cara-kerja`, versi tumpuk, still dan fallback. **Review di chat.**
5. Cek:
   - jeda dan titik lewat pc (1280×720) dan HP (375×812, 360×640) berdampingan dengan frame video (hanya di chat);
   - scroll maju dan mundur, cepat dan lambat; kaki meluncur hanya di atas ±1,8 m/s;
   - copy tajam (skala 1,000), tidak tertutup benda, CTA bisa diklik dan di-tab;
   - anggaran draw call, segitiga, chunk; memori setelah set dilepas; FPS dengan CPU 4×;
   - console bersih; `build`, `typecheck`, `lint`, `format:check`;
   - tes di HP Android sungguhan (tertunda sejak tahap 2).

**Selesai bila** urutan K4 → K5a.6 mengikuti video, copy customer journey terbaca di pc dan HP, Heru dan Bu Dewi berjalan tanpa terlihat meluncur pada scroll wajar, dalam anggaran, dan disetujui user.

#### Plan tahap 7 (disusun 11 Nov dari 4 video tim dan jawaban user, menunggu persetujuan)

Acuan: 4 video 16:9 di `refs/footage/tahap7/` (1280×720, 24 fps, 3,04 dtk, belum ada versi 9:16), Master 10a dan 10b (pagi dan sore), dokumen tim beat 6–9a. Urutan prioritas: video > Master > dokumen tim (belum ada keyframe).

**Arah video.** Dicek dengan mencocokkan frame akhir dan frame awal berikutnya (selisih piksel rata-rata 1,5–4,6) dan frame akhir `k5a.5 - k5a.6` tahap 6 (1,6). `k6 - k5a.6` bernama "akhir - awal"; tiga lainnya "awal - akhir". Keempatnya diputar maju dan kontinu:

| Gerak      | File         | Kamera                                                                                                                                | Isi                                                                                                                                                                                                                                                                                           |
| ---------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K5a.6 → K6 | `k6 - k5a.6` | ±1,2 s diam di K5a.6, lalu dolly in cepat lewat pintu kaca (±1,2–2,0 s) di sisi kiri Bu Dewi, terus maju sampai dinding gabus frontal | Heru di dalam menahan daun pintu, Bu Dewi masuk. K6: dinding gabus berbingkai ungu ±70% lebar frame, strip kertas putih di atas, 7 polaroid (4 + 3) dengan foto abu-abu, 4 kertas kecil di sudut, pin ungu. Kepala dan bahu Bu Dewi di tepi kanan. Heru tidak terlihat                        |
| K6 → K7    | `K6 -K7`     | Truck left rata, frontal                                                                                                              | K7: rak kayu dua tingkat, 6 buku terbuka (3 per tingkat, sampul ungu, navy, teal), papan kayu kosong dengan 4 paku kuningan di atas, pot tanaman di kiri. Tanpa sofa dan meja kopi                                                                                                            |
| K7 → K8    | `K7 - K8`    | Truck left rata, frontal (tanpa pan yang terlihat)                                                                                    | Tanaman lewat, lalu dinding kaca ruang rapat. K8: 8 sticky note (kuning, pink, cyan, lila) 4 kolom × 2 baris memenuhi kaca. Di balik kaca Wildan dan Andi di depan laptop di meja panjang, whiteboard, jendela ke taman dengan cahaya sore keemasan                                           |
| K8 → K9.1  | `K8 - K9.1`  | ±0,8 s diam, lalu pan/arc ke kiri ±180° sambil bergerak, berakhir maju pelan ke fasad                                                 | Bu Dewi lalu Heru masuk frame dari kanan dan berjalan menjauh ke pintu kaca. K9.1: fasad kaca dari dalam, pintu ganda di tengah, anak tangga rendah di sepanjang kaca, di luar golden hour dengan pohon low-poly, pagar tanaman dan jalan. Wildan keluar dari pintu kaca ruang rapat di kanan |

**Selisih dengan acuan lain:**

- K6: dokumen tim 3 polaroid, video 7. K7: dokumen 3 majalah berdiri + sofa dan meja kopi; video rak dua tingkat 6 buku terbuka, tanpa sofa. K8: dokumen 2 kolom × 4 baris di dua pertiga kanan kaca dengan judul di kaca kiri; video 4 × 2 memenuhi kaca. Ikut video.
- Ruang rapat: Master 10a menaruhnya di dinding kiri (tegak lurus dinding gabus); di video kacanya sebidang dengan dinding gabus dan rak (truck left tanpa pan), dan pintunya terlihat di kanan saat menghadap fasad. Ikut video; bagian yang tidak pernah masuk frame (meja resepsionis di dinding kanan, lampu plafon, plafon) dari Master 10a.
- Nama keyframe akhir di video K9.1, bukan K9a. Dipakai K9.1 (sambungan ke tahap 8).
- Dokumen tim: Heru tetap di luar frame kiri. Video: Heru menahan pintu dari dalam, hilang setelah kamera lewat, muncul lagi di K8 → K9.1. Ikut video.
- Wildan keluar dari ruang rapat di K9.1 tidak ada di dokumen. Ikut video; apa yang ia lakukan sesudahnya diputuskan di tahap 8 dari video berikutnya.
- Di luar fasad (K9.1, juga Master 10b) terlihat taman dan jalan di seberang. Aturan "sisi seberang tidak pernah masuk frame" (4.1) tidak berlaku lagi untuk lobi: dibangun taman seberang sederhana yang hanya terlihat lewat kaca.

**Riset 11 Nov:** material `transmission` (MeshPhysicalMaterial) menambah satu render pass per objek, target 1024² tetap, dan dilaporkan gagal di sebagian GPU Android, jadi kaca memakai material transparan biasa + gradasi pantulan palsu. Berkas cahaya sore dari jendela memakai bidang additive bergradasi (tanpa post-processing; GodRaysShader dan pass serupa terlalu berat untuk HP). three 0.186.1 tetap (keputusan tahap 2).

Keputusan (jawaban user 11 Nov dan aturan prioritas):

| Topik      | Keputusan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyframe   | `KeyName` mendapat `K6`, `K7`, `K8`, `K9.1`. Semua dari frame akhir video (pc); HP dirancang sendiri                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Durasi     | Linimasa terpisah per format (user, 11 Nov). PC: K5a.6 → K6 0,9; jeda K6 0,6; K6 → K7 0,5; jeda K7 0,5; K7 → K8 0,6; jeda K8 0,8; K8 → K9.1 0,9; jeda K9.1 0,3 (ujung take sampai tahap 8), total 5,1 layar, take 15,3 → 20,4. HP: gerak sama, jeda K6 2,3, K7 1,4, K8 0,75, total 7,65, take 22,95. Disetel di review greybox. Langkah 6 (13 Nov): K5a.6 → K6 0,9 → 2,0, take PC 21,5, HP 24,05                                                                                                                                                                                                                                                                                                                                                                           |
| Kamera     | Rig yaw/pitch tahap 5. Lewat pintu: jalur seperti K4.1 → K4.2 dibalik (near plane dan kusen dicek, daun pintu harus terbuka penuh saat kamera lewat, aturan issue #10). Truck left frontal dengan mulai dan berhenti halus seperti truck tahap 6. K8 → K9.1: arc 180° ke kiri lalu maju, tinggi dan FOV dari frame video. Kamera diukur dari frame akhir dengan `tools/camera-solve` (bingkai gabus, rak, kaca dan fasad punya ukuran yang dipilih)                                                                                                                                                                                                                                                      |
| Set        | Chunk baru `sets/lobby` (≤ 120 KB gzip): lantai kayu terang, dinding lavender dengan plint ungu, plafon dengan panel lampu, fasad kaca dari dalam (pintu ganda, anak tangga rendah), dinding gabus, rak dua tingkat dengan papan kayu, tanaman pot, ruang rapat (kaca berbingkai ungu, pintu kaca, meja panjang, kursi lila, laptop, whiteboard, jendela ke taman), meja resepsionis dari Master 10a. Latar lobi palsu di `row.ts` diganti lobi asli. Taman seberang (rumput, pagar tanaman, pohon low-poly) dan taman di balik jendela ruang rapat sebagai latar ringan. Maksimal dua set hidup: deret ruko dilepas setelah K6 kecuali fasad Kreatekno, dibangun ulang saat scroll mundur. Bake AO lobi |
| Kaca       | Transparan biasa (tanpa `transmission`), gradasi pantulan dan garis kilau tipis seperti video; sticky note menempel di depan kaca, jadi HTML tidak pernah tertutup tokoh di balik kaca                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Cahaya     | Lobi: siang netral dari fasad + panel plafon, sama di K6–K9.1. Ruang rapat: cahaya sore keemasan dari jendelanya (berkas cahaya additive di lantai dan meja). Luar: preset "pagi menjelang siang" berganti ke golden hour selama kamera menghadap dinding belakang (K6–K8), jadi tidak ada lompatan yang terlihat; di K9.1 fasad memperlihatkan golden hour dengan berkas cahaya di lantai lobi. Preset golden hour ini dipakai lagi di beat 9b (tahap 8)                                                                                                                                                                                                                                                |
| Tokoh baru | Wildan (kemeja ungu, celana putih, lanyard) dan Andi dari `refs/KARKATER/wildan.png` dan `andi.png`, pembangun vinyl tahap 3, dibandingkan dengan turnaround (hanya di chat). Di K8 duduk di depan laptop dengan loop kecil (mengetik, menoleh); Wildan berdiri dan keluar pintu ruang rapat di K8 → K9.1                                                                                                                                                                                                                                                                                                                                                                                                |
| Tokoh lama | K5a.6 → K6: Heru menahan daun pintu dari dalam, Bu Dewi masuk dan berhenti di kanan depan dinding gabus (tersenyum), Heru dipindah di luar frame. K8 → K9.1: Bu Dewi lalu Heru masuk dari kanan, berjalan berdampingan ke pintu (langkah campuran tahap 6). Jam tokoh mengejar scroll maju dan mundur; tokoh hanya dipindah langsung saat di luar frame (temuan issue #8 soal tokoh hilang saat scroll mundur dicek di sini)                                                                                                                                                                                                                                                                             |
| Copy K6    | Strip kertas = judul `home.testimonials.title`. **7 polaroid berisi kartu testimoni placeholder** dengan cap CONTOH (foto, kutipan, nama, usaha), diganti satu per satu saat kutipan nyata masuk. Data testimoni jadi array 7 item di `messages` (ID/EN)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Copy K7    | Papan kayu = judul `home.articles.title`. **Tingkat atas 3 artikel** (kategori, judul, "Baca artikel") di halaman buku terbuka, tingkat bawah buku polos. "Lihat semua artikel" di bawah rak (atau di papan, diputuskan di greybox). Link artikel ke `/artikel` sampai tahap 14                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Copy K8    | 8 sticky note = 8 pertanyaan `home.faq.items`; klik, Enter atau sentuh membuka jawabannya (port `reference/site-nextjs/components/story/FaqNotes.tsx`, satu terbuka sekaligus, tombol Tutup). Judul dan baris bantuan + CTA "Konsultasi gratis" di kaca atau bingkai di sekitar note, posisinya diputuskan di greybox karena note memenuhi kaca                                                                                                                                                                                                                                                                                                                                                          |
| HP         | **Copy tetap di props, tanpa kartu pita bawah.** Kamera HP lebih dekat dan berhenti per kelompok item (misalnya 2 polaroid, 1 artikel, 2 sticky note per jeda, jumlahnya dari tes muat teks 360 px di greybox), lalu bergeser ke kelompok berikutnya seperti panel Cara kerja. Linimasa HP memakai segmen sendiri; panjang total HP dilaporkan di greybox                                                                                                                                                                                                                                                                                                                                                |
| Halaman    | Penanda lompat `#testimoni`, `#artikel`, `#faq` di jeda K6, K7, K8 (menu header kalau ada). Versi tumpuk: section Testimoni, Artikel, FAQ dengan still. Still pc K6, K7, K8, K9.1 dan HP per jeda; fallback tanpa WebGL dengan copy di still lewat `quadMatrix3d`. FAQ JSON-LD (`FAQPage`) dari 8 item                                                                                                                                                                                                                                                                                                                                                                                                   |
| Anggaran   | Draw call < 120, segitiga < 150 ribu di setiap titik. Titik terberat: lewat pintu K5a.6 → K6 (deret ruko + lobi) dan K8 → K9.1 (lobi, ruang rapat, taman, 4 tokoh)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

Langkah (berhenti untuk review di chat di akhir tiap langkah; screenshot dan frame video hanya di chat):

1. **Ukur dan greybox.** Solve kamera K6, K7, K8, K9.1 dari frame akhir video; denah lobi dari video + Master 10a (ukuran gabus, rak, kaca, fasad, posisi pintu ruang rapat); lobi berupa kotak dan bidang berwarna dengan kotak area copy; jalur kamera pc dan HP, posisi tokoh sementara; urutan frame berdampingan dengan video; tes muat teks HP 360 px untuk menentukan kelompok item per jeda; posisi judul FAQ dan tombol artikel.
2. **Set lobi.** Chunk `sets/lobby`, ruang rapat, fasad kaca dari dalam, taman seberang dan taman belakang, pelepasan set, bake AO.
3. **Wildan dan Andi.** Dua tokoh baru dibandingkan dengan turnaround dari depan, samping, belakang, lalu di K8.
4. **Gerak dan cahaya.** `timing.ts` (segmen pc dan HP), kamera lewat pintu, truck left, arc ke fasad; Heru menahan pintu, Bu Dewi masuk, keduanya berjalan ke pintu, Wildan keluar ruang rapat, loop Andi; preset lobi, ruang rapat, pergantian luar ke golden hour, berkas cahaya.
5. **Copy dan halaman.** Komponen Corkboard (7 polaroid), MagazineRack (3 artikel), StickyNotes (8 FAQ, interaktif) ID/EN; anchor; HP per kelompok; penanda lompat; versi tumpuk; still dan fallback; JSON-LD FAQ.
6. **Cek.** Jeda dan titik lewat pc (1280×720) dan HP (375×812, 360×640) berdampingan dengan frame video; scroll maju dan mundur, cepat dan lambat (kamera tidak menembus pintu tertutup, tokoh tidak hilang di dalam frame); copy tajam, FAQ bisa dibuka dengan mouse, keyboard dan sentuhan; anggaran draw call, segitiga, chunk, memori setelah set dilepas; `issue4.mjs` dan `issue4-loading.mjs` tetap lulus; console bersih; `build`, `typecheck`, `lint`, `format:check`; tes HP sungguhan.

**Selesai bila** urutan K5a.6 → K9.1 mengikuti video, testimoni, artikel dan FAQ terbaca dan bisa dipakai di pc dan HP, Wildan dan Andi mirip turnaround, dalam anggaran, dan disetujui user.

Catatan untuk tim: tambahkan K9.1 ke dokumen (pengganti K9a), 7 polaroid, rak dua tingkat 6 buku, note 4 × 2, ruang rapat sebidang dinding gabus, Heru menahan pintu dari dalam, Wildan keluar ruang rapat di K9.1; versi 9:16 beat 6–9a belum ada.

#### Plan tahap 8–10 (disusun 13 Nov dari video lanjutan dan jawaban user, menunggu persetujuan)

Satu plan untuk tiga tahap karena acuannya satu video kontinu (keputusan user 13 Nov). Dibangun dan direview per tahap: tahap 8 (K9.1 → K11), tahap 9 (K11 → K13), tahap 10 (K13 → K16). Acuan: `refs/footage/lanjutan/VID_20261113_185210.mp4` (852×480, 25 fps, 38,7 dtk, 16:9, tanpa versi 9:16) dan set yang sudah ada di kode. Master Lokasi dan dokumen tim tidak ada di container cloud; acuannya video saja (user). Urutan prioritas: video > dokumen tim.

**Isi video dan keyframe baru** (nama dipilih di sini; video tidak berlabel):

| Gerak | Detik | Kamera | Isi |
|---|---|---|---|
| K9.1 → K9b | 0–8,5 | Ikut tokoh ke fasad, keluar menembus pilar fasad (2,4–3 s), arc di trotoar, mundur ke kiri sambil tokoh lewat dekat kamera (wajah Heru dan Bu Dewi close-up ±6,5 s), dolly in ke plakat | Wildan keluar ruang rapat dan ikut Heru dan Bu Dewi. Ketiganya keluar pintu Kreatekno dan berjalan ke kiri. K9b: plakat kayu kosong berbingkai tua dengan lampu kuningan menyala, memenuhi frame, dinding ungu. Golden hour |
| K9b → K10 | 8,5–15 | Mundur dan crane up (tampak atas serong fasad Kreatekno dan ruko elektronik), lewat atap ruko, sampai langit saja. K10 titik lewat | Ketiganya tetap berjalan ke kiri di trotoar. Langit ungu ke jingga dengan awan low-poly, tanpa matahari terlihat |
| K10 → K11 | 15–21 | Crane down di COMPANY (sudah ±60 m ke kiri): billboard kosong di rangkanya, atap, jendela lantai 2, papan COMPANY, kanopi | Sore jingga, jendela depan bercahaya hangat. Ketiganya datang dari kanan dan berjalan ke pintu (membelakangi kamera) |
| K11 → K12 | 21–31 | Ikut Bu Dewi lewat pintu kaca, maju melewati meja staf ke pintu kayu di kanan konter, masuk kelas | Heru (daun kiri) dan Wildan (daun kanan) membuka pintu, Bu Dewi masuk di tengah. Ruang depan: lampu gantung menyala, meja staf kosong, hologram kubus ungu berorbit di atas tiap meja. K12: Wildan berdiri menunjuk TV beroda, Bayu, Sinta, Nadia, Fajar duduk di 4 meja (2 × 2), jendela sore di kiri, rak binder warna-warni di kanan |
| K12 → K13 | 31–33,5 | Dolly mundur keluar kelas lewat pintu kayu, terus mundur di ruang depan. K13 titik lewat (konter frontal) | Time-lapse: cahaya berganti dari sore jingga ke biru senja; lampu gantung dan hologram makin menonjol. Ruangan tanpa tokoh |
| K13 → K15 | 33,5–36 | Dolly mundur lewat pintu kaca yang terbuka sampai frontal fasad COMPANY | Malam. Jendela depan dan ambang pintu bercahaya ungu-putih |
| K15 → K16 | 36–38,7 | Crane up sambil mundur, makin lebar | K16: jalan malam dua lajur di sepertiga bawah, deret ruko dengan rolling door tertutup, lampu kecil di atap, langit berbintang, billboard menyala putih |

**Selisih dengan dokumen tim (ikut video):** Wildan ikut ke COMPANY dan membuka pintu; matahari tidak terlihat saat hyperlapse; K13 tanpa papan kapur, ORB, pelanggan, Heru dan Bu Dewi di konter (diganti hologram kubus di ruang kosong); tanpa dolly in ke map ungu K14; keluar lewat pintu, bukan jendela. K14 tidak dipakai sebagai keyframe.

Keputusan (jawaban user 13 Nov):

| Topik | Keputusan |
|---|---|
| Keyframe | `KeyName` mendapat `K9b`, `K10`, `K11`, `K12`, `K13`, `K15`, `K16`. K10, K13 dan K15 titik lewat. PC dari frame video; HP dirancang sendiri |
| Durasi (usulan, disetel di greybox) | K9.1 → K9b 1,3; jeda K9b PC 0,8 / HP 2 perhentian; K9b → K10 0,9; K10 → K11 0,9; jeda K11 0,2; K11 → K12 1,3; jeda K12 PC 0,8; K12 → K13 0,8; K13 → K15 0,7; K15 → K16 0,9; jeda K16 PC 1,0. ±9,6 layar, take PC 21,5 → ±31 |
| Kamera | Rig yaw/pitch tahap 5, waktu dari titik kendali `monotone`. Lewat pintu dan pilar: near plane, kusen dan daun pintu dicek (aturan issue #10: pintu terbuka penuh saat kamera lewat, kamera menunggu tokoh). Crane di langit memakai FOV dari frame video; perpindahan ±60 m ke kiri terjadi saat hanya langit yang terlihat |
| Tokoh | Wildan berjalan bersama Heru dan Bu Dewi dari lobi ke COMPANY (langkah campuran tahap 6, jam mengejar scroll maju dan mundur, dipindah hanya di luar frame). Di pintu COMPANY Heru dan Wildan menarik daun pintu, Bu Dewi masuk. Di kelas Wildan berdiri menunjuk TV; Bayu, Sinta, Nadia, Fajar duduk (pose duduk tokoh yang sudah ada). Ketiga pejalan dan staf disembunyikan di luar frame sesudahnya; ruang depan K13 kosong |
| Hologram | Logo Kreatekno 3D mengikuti render referensi user (14 Nov): kubus membulat mengilap (sisi cyan, magenta, violet), tiga koin tebal dengan alur C terukir (cyan besar kiri belakang, magenta kecil kanan belakang, violet terbesar kanan depan) beredar di orbit tipis bercahaya cyan → violet → magenta dengan percikan kecil, glow additive tanpa bloom, di atas 4 meja staf. Menghadap kamera, berayun ±14°, melayang; koin beredar pelan (loop ambient) |
| Cahaya | Golden (`GOLDEN`, tahap 7) di K9.1–K9b; langit berganti ke sore jingga selama crane (tanpa matahari terlihat, awan hanyut); preset sore jingga untuk COMPANY luar dan ruang depan (lampu gantung menyala); time-lapse K12 → K13 ke senja biru; preset malam K15–K16 (bintang dalam shader kubah langit, cek `mediump` Android, billboard dan jendela menyala dengan bidang additive). Tanpa post-processing |
| Set | Plakat kayu dan lampu kuningan di kiri pintu Kreatekno (sudah ada sebagai plakat kosong, detail dan lampu menyala ditambah); atap deret ruko (dak, parapet, tangga atap sederhana) untuk crane; COMPANY malam (rolling door ruko tertutup, lampu atap). Chunk baru `sets/classroom` (≤ 120 KB gzip): ruang kelas 4 meja kecil 2 × 2 dengan kursi oranye, TV beroda, jendela lebar di kiri, rak binder di kanan, lampu gantung; pintu kayu ruang depan bisa dibuka. Maksimal dua set hidup; lobi dilepas setelah K9b, kelas dibangun saat kamera mendekati pintu kayu. Bake AO set baru |
| Copy 9b | Plakat = `home.about` (judul, paragraf, 4 fakta, link "Kenali kami lebih jauh" ke `/tentang`), HTML lewat anchor `matrix3d`. HP: copy tetap di plakat, kamera berhenti 2 kali (judul + paragraf, lalu 4 fakta + link), dicek dengan tes muat teks 360 px di greybox |
| Copy 13 | Layar TV kelas = `home.practice` (label "Praktik naik kelas" + body) saat jeda K12 |
| CTA dan footer K16 | CTA `home.cta` (judul, body, Konsultasi gratis, Ketemu langsung) di wajah billboard yang menyala, menyambung hero K0; menyimpang dari "billboard tanpa tulisan" dokumen tim (user). Footer situs (`Footer` yang sudah dirender setelah panggung) dan kalimat epilog `home.footer.epilogue` di jalan gelap |
| HP | Copy tetap di props seperti lobi: perhentian per kelompok copy (plakat 2, TV 1, billboard dan footer ditentukan di greybox) |
| Halaman | Penanda lompat `#tentang` (K9b), `#praktik` (K12), `#kontak` (K16). Versi tumpuk: section Tentang, Praktik, CTA dengan still. Still PC K9b, K11, K12, K13, K16 dan HP per perhentian; fallback tanpa WebGL lewat `quadMatrix3d` |
| Anggaran | Draw call < 120, segitiga < 150 ribu di setiap titik. Titik terberat: pintu COMPANY (jalan, ruang depan, 3 tokoh) dan K12 (kelas, 5 tokoh) |

Langkah (berhenti untuk review di chat di akhir tiap langkah; screenshot dan frame video hanya di chat):

1. **Tahap 8, ukur dan greybox:** kamera K9b, K10, K11 dari frame video; jalur keluar lobi lewat pilar, crane ke langit dan turun di COMPANY; plakat, atap dan area copy berupa kotak; posisi tokoh sementara; tes muat teks plakat HP 360 px; urutan frame berdampingan dengan video.
2. **Tahap 8, set, gerak, cahaya:** plakat dan lampu, atap ruko, langit sore dan pergantian golden → jingga, Wildan berjalan, ketiganya tiba di pintu COMPANY.
3. **Tahap 8, copy dan halaman:** plakat Tentang (ID/EN), `#tentang`, versi tumpuk, still, fallback. Cek akhir tahap 8 (seperti langkah 6 tahap 7), review user.
4. **Tahap 9:** greybox K11 → K13, pintu COMPANY dibuka Heru dan Wildan, set kelas (chunk), hologram, pose duduk staf dan Wildan mengajar, time-lapse senja, copy TV, `#praktik`, still. Cek akhir, review user.
5. **Tahap 10:** greybox K13 → K16, keluar pintu, preset malam, bintang, billboard menyala, rolling door, CTA di billboard, footer dan epilog di jalan, `#kontak`, still. Cek akhir seluruh take (scroll maju dan mundur, anggaran, memori, `issue4*.mjs`, console, `build`, `typecheck`, `lint`, `format:check`, tes HP fisik), review user.

**Selesai bila** urutan K9.1 → K16 mengikuti video, copy Tentang, Praktik, CTA dan footer terbaca dan bisa dipakai di PC dan HP, hologram dan malam terlihat tanpa bloom, dalam anggaran, dan disetujui user.

Catatan untuk tim: tambahkan K9b–K16 sesuai video; Wildan ikut ke COMPANY; hologram menggantikan ORB dan pelanggan; CTA pindah ke billboard K16; keluar lewat pintu; versi 9:16 beat 9b–16 belum ada.

### Tahap 5 sampai 10: Home beat demi beat

Langkah yang sama di tiap tahap:

1. Baca bagian beat itu di dokumen tim (`refs/team/`), master terkait dan `docs/STORY-STAGE.md`.
2. Riset teknik khusus beat itu (misalnya hyperlapse langit, time-lapse cahaya, kaca ruang rapat).
3. Rancang kamera pc dan hp untuk tiap keyframe baru. Kirim sketsa komposisi (render greybox) di chat untuk disetujui sebelum set dibangun detail.
4. Bangun atau perluas set, props 3D dan anchor copy.
5. Cahaya per keyframe dan transisi waktu.
6. Tokoh dan aksi di beat itu.
7. Layout HP: kartu pita bawah, atau anchor di panel.
8. Still pc dan hp untuk keyframe baru.
9. Cek: hold tiap keyframe di 1280×720 dan 375×812, scroll maju dan mundur, anggaran, error console.

Catatan per tahap:

- **5 (beat 3–4):** dolly, orbit ke bahu kanan Bu Dewi, lalu tilt down ke tampak atas leaflet (blockout K2.2 → K3), truck kanan ke binder. Tab binder adalah tab industri; copy HP di kertas. Keyframe K3/K4, Master 11b.
- **6 (beat 5a–5b):** set jalan ruko diperluas dengan 8 ruko (Master 3–7, denah Master 8). Panel 1–5 dan 8 membawa copy; panel terakhir menunjuk pintu Kreatekno. Di HP satu panel per layar. Acuan gerak: 8 video tim di `refs/footage/tahap6/` (K4 → K4.1 → K4.2 → K5a.1 → … → K5a.6); plan di "Plan tahap 6" di atas. ±8 layar.
- **7 (beat 6–9a):** set lobi baru (Master 10a, 10b). Ruang rapat berkaca dengan Wildan dan Andi di balik kaca. Cahaya sore hanya lewat jendela ruang rapat. Tokoh Wildan dan Andi dibuat di sini.
- **8 (beat 9b–11):** plakat Tentang kami (Master 2 golden hour), kamera naik ke atas deret ruko (Master 9 sore), matahari turun, turun lagi ke pintu COMPANY yang terbuka (Master 1 jingga). Beat tanpa copy (10, 11) harus tetap menarik saat di-scroll.
- **9 (beat 12–14):** set kelas baru (Master 12), Wildan mengajar. Mundur keluar kelas saat senja (Master 11a senja), ORB merapikan slip menjadi centang, papan kapur kecil di ujung kiri konter, lalu CTA map ungu di stand dokumen.
- **10 (beat 15–16):** mundur lewat jendela depan, hyperlapse ke malam (Master 1 malam), naik ke langit berbintang (Master 9 malam), billboard disorot lampu tanpa tulisan, footer 4 kolom di jalan gelap.

### Tahap 11: Pengerasan HP dan fallback

- Still semua keyframe, pc dan hp; fallback scroll dengan crossfade.
- Tingkat kualitas dari FPS terukur, mode hemat, tombol "Mode ringan" untuk pengunjung (diputuskan di tahap ini).
- Memori: lepas set yang jauh, tangani context lost, cek panas setelah 60 detik scroll.
- Versi tumpuk (reduced motion, tanpa JavaScript).
- Aksesibilitas: urutan fokus, kontras teks di kartu, tombol header yang melompat ke beat (Layanan, Cara kerja).
- Tes seluruh take di HP murah user dan HP menengah; catat model, FPS rata-rata dan terendah.

### Tahap 12 dan 13: Solusi

Detail di **[PLAN-SOLUSI.md](PLAN-SOLUSI.md)**: sumber v1, arsitektur etalase, data, kasir Heru, tahapan S0–S7 dan indeks 12 subplan. S6 didelegasikan ke [fondasi detail](docs/plans/solusi/PLAN-DETAIL.md), [pilot Order Grup](docs/plans/solusi/PLAN-ORDER-GRUP.md), dan subplan slug lain pada indeks induk. Keputusan D0/OG0 8 Nov memilih cerita inline sebagai pengalaman utama pilot; overlay Tonton lama tetap pengembangan terpisah. **Instruksi user 7 Nov memajukan halaman depan Solusi, dan instruksi “lanjutkan” 8 Nov memulai S6 setelah S5 disetujui.** Pekerjaan Home tidak diubah.

### Tahap 14: Halaman lain

- Artikel: layout editorial (referensi Maglr), 5 artikel awal dari rak Home K7.
- Tentang: cerita, tim (Founder + 2 Co-founder), cara kerja, nilai, kantor, CTA.
- Kebijakan Privasi: draf Claude, direview sebelum tayang.

#### Plan tahap 14 (disusun 22 Nov setelah riset dan jawaban user, disetujui 22 Nov)

Kondisi sekarang: `/artikel`, `/tentang`, `/kebijakan-privasi` (dan `/en/articles`, `/en/about`, `/en/privacy-policy`) masih `PagePlaceholder`; meta title/description ID dan EN sudah ada di `messages`. Rak Home K7 menautkan 5 artikel ke `/artikel`, plakat K9b menautkan "Kenali kami lebih jauh" ke `/tentang`, footer menautkan Kebijakan Privasi. Situs tidak memasang cookie dan tidak memakai `localStorage`/`sessionStorage`; satu-satunya pelacakan adalah `@vercel/analytics` (event `whatsapp_click`, `solutions_contact_click`).

Temuan riset (22 Nov):

- **UU PDP:** UU 27/2022 berlaku penuh sejak 17 Okt 2024. Aturan pelaksananya, PP 33/2026, dilaporkan ditetapkan 16 Jul 2026 dengan masa transisi 6 bulan (berlaku ±16 Jan 2027); lembaga pengawas PDP belum terbentuk per Okt 2026. Isi PP dicek ke salinan resmi JDIH di awal 14A sebelum dikutip ([Kompas](https://www.kompas.id/artikel/peraturan-pelaksana-uu-pdp-akhirnya-terbit-lembaga-pengawas-masih-dinanti), [Bisnis](https://teknologi.bisnis.com/read/20260913/84/2003698/pembentukan-badan-pdp-dipercepat-implementasi-uu-pdp-dinilai-belum-efektif), [SIP Law](https://siplawfirm.id/id/publikasi/pp-33-2026-pelindungan-data-pribadi)).
- **Vercel Web Analytics** tidak memakai cookie; pengunjung dikenali lewat hash dari request yang berlaku satu hari, data agregat ([Vercel docs](https://vercel.com/docs/analytics/privacy-policy)). Jadi tidak perlu banner cookie selama tidak ada embed pihak ketiga.
- **MDX:** `@next/mdx` resmi dari Next hanya mengompilasi `.mdx` dan tidak membaca frontmatter YAML; metadata ditulis sebagai `export const meta = {…}` di file MDX dan divalidasi zod, tanpa `gray-matter` atau `remark-frontmatter` ([Next.js MDX guide](https://nextjs.org/docs/app/guides/mdx)). Versi terbaru `@next/mdx` 16.4.6, tapi dipasang **16.4.3** supaya sama dengan `next`.
- **Article structured data:** tidak ada properti wajib; `author` (Person atau Organization), `headline`, `datePublished`, `dateModified`, `image` direkomendasikan ([Google](https://developers.google.com/search/docs/data-types/article)).
- **kreatekno.com/about** (situs lama): "Kami yang di Balik Layar" (manusia, bukan robot; "Lho, kok bisa sih?"), tim Heru, Wildan, Andi dengan peran dan deskripsi, berdiri 2025, visi "lingkungan kerja yang lebih cerdas dan produktif", CTA penutup. Tidak ada alamat, peta, statistik, logo klien atau kebijakan privasi. Produk #KaryawanAI tidak dipakai lagi.

Keputusan dari jawaban user (22 Nov):

| Topik | Keputusan |
| --- | --- |
| Format konten | MDX resmi Next: `@next/mdx` 16.4.3, `@mdx-js/loader` 3.1.1, `@mdx-js/react` 3.1.1 (disetujui 22 Nov, dicatat di aturan 8 `CLAUDE.md` saat dipasang). Artikel dan teks Kebijakan Privasi di MDX; label UI tetap di `messages` |
| Artikel awal | 5 judul rak Home: Admin, Melayani pembeli, Staf, Promosi, Keuangan. Draf ID dan EN oleh Claude, direview tim |
| Penulis | "Tim Kreatekno" (`author` = Organization) |
| Visual artikel | Editorial Maglr: judul besar, drop cap, pull quote, pita warna penuh, progress baca. Sampul tiap artikel memakai ilustrasi SVG `RackArt` dari rak Home |
| Tim di Tentang | Heru "Founder", Wildan dan Andi "Co-founder" (label brief), bio singkat dari situs lama |
| Foto tim | Potret tokoh vinyl Heru, Wildan, Andi dirender dari scene sendiri (WebP), bukan foto asli |
| Kantor | Tanpa embed Google Maps. Alamat teks + tombol "Buka di Maps" + still fasad Kreatekno dari world (K5a.6). Alamat masih placeholder lewat env |
| Kebijakan Privasi | Situs + kanal konsultasi (WhatsApp, Instagram, email) dibahas lengkap, plus bagian singkat data pelanggan klien (Kreatekno sebagai prosesor sesuai perjanjian). Acuan UU 27/2022 dan PP 33/2026 |
| Sapaan | "kamu" di ketiga halaman, termasuk Kebijakan Privasi (isi tetap jelas dan formal) |
| #KaryawanAI | Tidak disebut; sejarah cukup "berdiri 2025" |
| Kontak | Alamat lengkap dan email privasi belum ada: `NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_MAPS_URL`, `NEXT_PUBLIC_PRIVACY_EMAIL` (fallback `CONTACT_EMAIL`). Halaman menulis "menyusul" sampai terisi; Kebijakan Privasi tidak tayang di production sebelum terisi |
| Urutan | 14A Kebijakan Privasi → 14B Tentang → 14C Artikel, berhenti untuk review di akhir tiap bagian |

Bersama (dikerjakan di awal 14A):

1. Pasang tiga paket MDX versi persis, `npm audit`, `next.config.ts` dengan `createMDX` (`pageExtensions` tidak diubah karena MDX diimpor sebagai modul, bukan route), `mdx-components.tsx` di root `site/`.
2. `lib/content.ts`: muat MDX per bahasa, skema zod untuk `meta`, build gagal kalau `meta` salah atau pasangan ID/EN tidak lengkap.
3. Komponen MDX bersama di `components/mdx/`: `PullQuote`, `Callout`, `Band` (pita warna penuh), `Figure`, `Steps`, `Cta` (tombol "Konsultasi gratis" dengan `data-src` per halaman). Tipografi prosa di CSS sendiri (tanpa `@tailwindcss/typography`).

**14A Kebijakan Privasi** (`content/legal/{id,en}/kebijakan-privasi.mdx`)

1. Riset ulang singkat: salinan resmi PP 33/2026 di JDIH (pasal hak subjek data, kewajiban pengendali/prosesor, transfer ke luar negeri, pemberitahuan kegagalan), status lembaga PDP.
2. Draf ID dan EN: siapa kami (PT Kreatekno Kreatif Teknologi sebagai pengendali, alamat, kontak); data yang dikumpulkan (kunjungan situs lewat Vercel Analytics tanpa cookie dan log hosting; chat WhatsApp, Instagram, email: nama, nomor, isi pesan, lampiran); tujuan dan dasar pemrosesan; pihak lain yang terlibat (Meta, Vercel, penyedia email) dan transfer ke luar negeri; lama simpan; keamanan; hak kamu (akses, perbaikan, hapus, tarik persetujuan, keberatan, salinan data) dan cara memintanya; data pelanggan klien (Kreatekno memproses atas instruksi klien, diatur perjanjian kerja); anak; tanpa cookie; perubahan kebijakan; tanggal berlaku. Teks yang terlihat tidak menyebut nama platform kecuali di bagian pihak ketiga, karena di sana nama perusahaan wajib disebut untuk transparansi (dikonfirmasi user saat review draf).
3. Halaman: daftar isi samping di desktop (sticky), akordeon tidak dipakai supaya bisa dicari dan dicetak; tanggal "Berlaku sejak"; JSON-LD `WebPage` + `BreadcrumbList`.
4. Catatan di halaman dan di log: draf Claude bukan nasihat hukum, direview tim (dan sebaiknya konsultan hukum) sebelum tayang.

**14B Tentang** (copy di `messages`, karena pendek dan banyak dipakai komponen)

1. Potret vinyl: `tools/render/team.mjs` merender Heru, Wildan, Andi (pose berdiri ¾, latar polos sesuai palet halaman) ke `public/team/{heru,wildan,andi}.webp` (±40–60 KB). Dikirim di chat untuk dicek sebelum dipakai.
2. Section: hero (H1 + lead dari `home.about.body`); cerita (berdiri 2025, badan usaha resmi, Pekanbaru, nada "Kami yang di balik layar"); visi; tim (3 kartu: potret, nama, Founder/Co-founder, bio dua kalimat); cara kerja 5 langkah (pakai ulang copy Cara kerja Home); nilai (3–4 butir, draf dari `SITE-BRIEF` 3: disesuaikan per usaha, mitra, ketemu langsung, didampingi setelah tayang, AI tidak menggantikan staf); Trusted By (13 logo yang sudah ada) + Official Partner Odoo; kantor (still K5a.6, alamat, "Buka di Maps", "Ketemu langsung"); CTA "Konsultasi gratis".
3. JSON-LD `AboutPage` + `Organization` (`foundingDate` 2025, `founder`, `address`), `BreadcrumbList`.
4. Gerak ringan sesuai `SITE-BRIEF` 8 (muncul saat masuk layar, tanpa scroll-jacking), `prefers-reduced-motion` dihormati.

**14C Artikel**

1. Route: `/artikel/[slug]` ↔ `/en/articles/[slug]` di `i18n/routing.ts`, slug per bahasa dengan kunci artikel bersama supaya pindah bahasa tetap di artikel yang sama; `generateStaticParams` untuk semua slug; `lib/seo.ts` untuk URL artikel; sitemap (TODO tahap 14 dihapus).
2. Konten: 5 artikel `content/articles/{id,en}/*.mdx`, ±900–1.300 kata (ID), `meta`: kunci, slug, judul, ringkasan, kategori (Admin, Melayani pembeli, Staf, Promosi, Keuangan), tanggal terbit/ubah, ilustrasi `RackArt`, Solusi terkait. Copy mengikuti `SITE-BRIEF` 2 (tanpa em dash, tanpa kalimat ambigu, tanpa janji waktu, tanpa nama platform di teks).
3. Daftar `/artikel`: hero, filter kategori (tautan biasa, tanpa JS wajib), kartu dengan sampul `RackArt`, kategori, judul, ringkasan, waktu baca.
4. Detail: progress baca (bar tipis, JS kecil, mati di reduced motion), judul besar, kategori, tanggal, waktu baca, sampul, drop cap, pull quote, pita warna, CTA di tengah dan akhir artikel, 2 artikel terkait, tautan ke Solusi terkait. JSON-LD `BlogPosting` (author Organization) + `BreadcrumbList`; gambar OG per artikel lewat `opengraph-image`.
5. Rak Home K7: tiap buku menautkan artikelnya sendiri (ID dan EN), "Lihat semua artikel" tetap ke `/artikel`. Kamera dan anchor K7 tidak berubah.

Cek di tiap bagian:

- Playwright di 360×740, 375×812, 768×1024, 1280×720, 1440×900, ID dan EN: tanpa scroll samping, satu H1, urutan heading, fokus keyboard, tautan dan tombol bekerja, axe tanpa pelanggaran serius, console bersih (selain 404 analytics lokal).
- HTML server memuat seluruh teks, canonical dan hreflang benar, JSON-LD valid, sitemap; tanpa em dash di copy terlihat.
- `typecheck`, ESLint, Prettier, `next build` (semua route statis); Home K7 dan K9b tidak regresi (jalur kamera dan tautan).
- Screenshot hanya di chat. Tes HP lewat `site-prod-3300`.

**Selesai bila** ketiga halaman lengkap di ID dan EN, statis, lolos cek di atas, dan disetujui user; Kebijakan Privasi juga direview tim sebelum tayang.

### Tahap 15: QA dan tayang

- Playwright: screenshot tiap hold keyframe di 375, 768 dan 1440 px, navigasi, pindah bahasa; axe per halaman.
- Lighthouse, audit Impeccable, review gerak.
- Analytics klik Konsultasi gratis per bagian.
- Vercel production, domain kreatekno.com, Google Business Profile.

## 6. Risiko

| Risiko                                             | Akibat                              | Mitigasi                                                                          |
| -------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------- |
| Lingkup besar: 5 set, 6 waktu, ±10 tokoh dari kode | Waktu lama                          | Tahap per kelompok beat dengan review; kit dan pembangun karakter dipakai ulang   |
| Beat 3–16 tanpa keyframe tim                       | Komposisi tidak sesuai bayangan tim | Sketsa greybox per keyframe disetujui sebelum detail                              |
| Kemiripan tokoh dari kode terbatas                 | Tokoh terasa beda dari turnaround   | Bandingkan berdampingan di tiap review; versi sederhana untuk mode hemat          |
| HTML tidak bisa tertutup objek 3D                  | Copy tampak melayang di depan benda | Komposisi kamera dijaga; kalau perlu mask per props                               |
| Take ±30 layar di HP murah                         | Panas, FPS turun, tab crash         | Render hanya saat berubah, maksimal 2 set hidup, tingkat kualitas, fallback still |
| Bundle membesar per set                            | Loading lambat                      | Chunk per set, dimuat menjelang dipakai, anggaran per chunk                       |
| Bake AO makin lama dengan banyak set               | Jeda saat masuk set                 | Bake per set saat dimuat, atau bake saat build (diputuskan di tahap 2)            |
| Turnaround Heru, Wildan, Andi belum lengkap        | Tahap karakter tertunda             | Minta di awal tahap 3 dan 7                                                       |

## 7. Pertanyaan terbuka dan input dari tim

- [ ] Keyframe K0, K1, K2, K2.1, K2.2 (pc dan hp) dari Drive ke `refs/keyframes/` untuk solver dan perbandingan.
- [x] Turnaround Heru, Wildan dan Andi ada di `refs/KARKATER/` (`heru.png`, `wildan.png`, `andi.png`).
- [x] ARYA, DIMAS dan RAKA (`ALL KARAKTER.png` posisi 3, 4, 10) adalah desain lama tim Kreatekno, tidak dibangun (1 Nov). Tiga file `cmvnn*.png` di repo lama belum dicek.
- [ ] Dokumen tim "Kreatekno · Prompt Master Lokasi", terutama bagian "Versi HP 9:16", untuk komposisi HP beat 3–16.
- [ ] Model HP dan angka FPS dari tes yang sudah dilakukan, untuk patokan tahap 2 dan 11.
- [x] URL EN untuk Solusi: `/en/solutions` (31 Okt).
- [x] Repo GitHub: `iwilwildan/kreatekno-website-3d` (2 Nov).
- [ ] Akun Vercel Kreatekno.
- [ ] Dari `docs/SITE-BRIEF.md` 11: nomor WhatsApp bisnis, alamat kantor lengkap, nama dan bio tim, logo klien dan izinnya, link media sosial, analytics, akses domain.
- [ ] Tahap 14: email untuk urusan privasi, link Google Maps kantor, lama simpan chat konsultasi yang tidak berlanjut jadi kerja sama, dan apakah Instagram pribadi Heru, Wildan, Andi boleh ditautkan di Tentang.

## 8. Log

### 2026-10-31 (tahap 0)

- Folder `D:\Danslab\Kreatekno Website 3D` dibuat sebagai repo git baru. Repo lama `D:\Danslab\Kreatekno Website` dibekukan.
- Interview user: lingkup 3D, framework, karakter, peran footage, repo, file besar, tes HP, fallback, urutan, keyframe beat 3–16, repo lama, target (hasilnya di bagian 2).
- Disalin dari repo lama:
  - dokumen ke `docs/` (`PLAN.md` lama jadi `docs/legacy/PLAN-v1.md`, `PORTFOLIO.md` ke `docs/legacy/`);
  - `prototype/k0-k2/` dan `prototype/solusi/` tanpa `node_modules`, hasil build k0-k2 dan Solusi, `beat2-3d.html`;
  - app Next.js lama ke `reference/site-nextjs/` tanpa `node_modules`, `.next` dan frame footage;
  - `Assets/brand/` ke `assets/brand/`; `.claude/skills/` dan `skills-lock.json`;
  - ke `refs/` (di luar git): KARKATER, Master Lokasi, Properti, footage, dan PDF dokumen tim dari Downloads.
- Tidak disalin: `archive/` (rencana video dan aset AI lama), prototype Home dan Portofolio versi 16 beat, `.playwright-mcp/`.
- Jumlah file di tiap folder salinan sama dengan sumbernya.
- Master per keyframe dan susunan set dipetakan dari dokumen tim (bagian 4).

### 2026-10-31 (tahap 1, riset)

- Riset versi di npm dan docs: Next.js 16.4 (Cache Components dianjurkan, `ensureStatic` baru), advisory keamanan Next.js 2026 (16.4.3 aman), TypeScript 7 belum didukung default oleh Next.js, ESLint 10 baru dan belum dipakai, cara pasang Tailwind v4, next-intl dengan root params.
- User memutuskan: Lenis ditunda ke tahap 2, slug EN Solusi `/en/solutions`, Home tahap 1 berisi hero HTML + panggung kosong, draf copy SEO Solusi dibuat Claude.
- Plan tahap 1 ditulis (bagian 5). Implementasi belum dimulai, menunggu persetujuan.
- Catatan untuk tahap 2: three 0.187.0 rilis 30 Okt; versi yang disetujui masih 0.186.1.
- Pertanyaan terbuka "URL EN untuk Solusi" terjawab.

### 2026-10-31 (tahap 1, implementasi)

- `site/` dibuat dari `reference/site-nextjs/`: config, i18n, `proxy.ts`, `lib/`, layout (Header, MobileMenu, LangSwitch, Footer, WhatsAppButton), JsonLd, PagePlaceholder, globals.css, brand, ikon, sitemap, robots, OG, not-found, catch-all. Versi sesuai plan; `npm audit --omit=dev` bersih.
- Portofolio → Solusi: route `/solusi` ↔ `/en/solutions`, menu, sitemap, kunci messages `solutions` (meta, nav, cta, pages). Draf title dan description Solusi ID/EN menunggu review.
- Home: `components/home/HomeStage.tsx` (langit placeholder pagi, hero kicker + headline + body + 2 tombol; di HP body dan tombol jadi kartu di bawah), lalu target `#layanan` dan `#cara-kerja` sementara, lalu Footer. JSON-LD FAQPage dilepas sampai beat FAQ terlihat di halaman.
- Lenis, GSAP dan `components/story/` tidak di-port; CSS Lenis dan `data-lenis-prevent` dihapus.
- `ensureStatic = "navigation"` dipasang di layout `(pages)` dan Home, tidak di layout `[locale]`, karena catch-all 404 tidak bisa mendaftar semua path.
- `opengraph-image` sekarang dirender saat build (`generateStaticParams` + `use cache`); di reference masih dinamis per request.
- Halaman 404 mendapat title sendiri ("Halaman tidak ditemukan" / "Page not found"); sebelumnya memakai title Home.
- Dicek: `build` (semua halaman ○ statis di ID dan EN, OG ●), `typecheck`, `lint`, `format:check`; preview 1280×720 dan 375×812 tanpa error console; menu HP buka/tutup dan link Solusi; canonical dan hreflang `/solusi` ↔ `/en/solutions`; semua route EN 200; 404 untuk path asing; link `wa.me` dengan pesan per bahasa; `#layanan` dan `#cara-kerja` ada.
- Catatan:
  - ESLint 9.39.5 ditandai npm "no longer supported", dan `npm audit` dev menemukan 16 temuan moderate (ReDoS minimatch di rantai ESLint, tidak ikut ke situs). Usulan: coba ESLint 10 di awal tahap 2.
  - URL `og:image` versi ID mengarah ke `/id/opengraph-image` lalu di-redirect 307 ke `/opengraph-image`; gambarnya tetap terkirim.
  - `/portofolio` sekarang 404; redirect ke `/solusi` hanya perlu kalau URL lama pernah tayang.
- Belum: review user, deploy preview (menunggu repo GitHub dan akun Vercel), commit.

### 2026-10-31 (tahap 1 disetujui, tahap 2 riset)

- User menyetujui tahap 1.
- Riset tahap 2: three r187 (PMREM berbasis cube render target, material bisa sedikit berubah), WebGPU vs WebGL di HP, CSS3DRenderer vs `matrix3d` sendiri, AO dengan three-mesh-bvh (worker, serialize), peer ESLint 10 (plugin react/import/jsx-a11y baru sampai ESLint 9), versi three-mesh-bvh 0.9.17 dan Playwright 1.64.1. OpenCV belum terpasang di laptop; PIL dan numpy ada.
- User memutuskan: three tetap 0.186.1, AO di-bake saat build, Playwright 1.64.1 boleh di `tools/`, tes HP lewat Wi-Fi lokal.
- Plan tahap 2 ditulis (bagian 5). Implementasi belum dimulai, menunggu persetujuan.

### 2026-10-31 (tahap 2, implementasi)

- `site/world/` (TypeScript strict, three 0.186.1, three-mesh-bvh 0.9.16, @types/three 0.186.0): `core/` kit, ao, bake (chunk terpisah), light, anchors (homografi `matrix3d`), segments (tanpa three), take; `sets/` street, companyFront, sky; `cast/standIn`; `takes/home/` data (hasil solver), timing, kamera. API `mount(host, opts)`.
- Interior di-blend pc/hp dalam 5 langkah layout (0, ¼, ½, ¾, 1), masing-masing dengan AO-nya sendiri. Prototype membangun ulang interior tiap selisih 0,08; di 16:9 dan 9:16 hasilnya sama persis.
- `components/home/`: `HomeStage` (server: copy, still `<picture>`, skrip inline `placeHero`), `HomeTake` (client: panggung sticky, scroll, `import()` world saat idle, crossfade 500 ms dengan quad copy ikut di-blend, fallback still, HUD, `window.__world` untuk alat), `stage.css` (versi tumpuk sebagai dasar, film di media `scripting` + `prefers-reduced-motion`). Teks alt still ID/EN ditambah di `home.stage`.
- Copy di billboard: pc kicker + headline di bagian atas wajah, paragraf + tombol di bagian bawah; HP kicker + headline di seluruh wajah, paragraf + tombol kartu di pita bawah yang memudar setelah hold K0.
- `tools/` (Playwright 1.64.1 dengan Edge lokal dan SwiftShader): `render/` bake-ao, stills, shots, diff.py, perf; `camera-solve/` disalin dari `prototype/k0-k2/tools/` (prototype tetap utuh sebagai arsip).
- Hasil bake: 27 peta AO (±125 KB total, ±33 KB per kunjungan). Still WebP: pc 28–48 KB, hp 20–31 KB. Quad billboard di still K0 pc (x 11,6%, y 28,5%, w 45%) cocok dengan tabel `docs/STORY-STAGE.md` (12; 29,6; 43,2).
- `.claude/launch.json`: konfigurasi `site-prod` (build produksi, port 3100, terbuka di jaringan lokal untuk tes HP).
- Dicek:
  - Render situs vs `prototype/k0-k2-3d.html` (SwiftShader): K0 dan K1 pc/hp selisih 0,00–0,02% piksel; K2 1–2% karena kepala figur pengganti staf dan Bu Dewi di prototype tertanam di lantai (bug `g.add(...).position.set` di prototype), di situs sudah di tempatnya.
  - Anggaran: draw call maks 107 (< 120), segitiga maks 118 ribu (< 150 ribu); seluruh JS halaman 333 KB gzip (world + three ±162 KB; tracer AO 15 KB hanya dimuat bila peta hilang).
  - Profil HP lambat (CPU 4×, 150 ms RTT, 1,6 Mbps), 3 kali: LCP 0,8–1,9 s; 3D masuk 7–12 s, selama itu still K0 dengan copy tampil.
  - Versi tumpuk (reduced motion) pc dan HP, fallback tanpa WebGL (still berganti saat scroll), screenshot halaman K0–K2 di 1280×720 dan 375×812, tanpa error console selain skrip Vercel Analytics yang 404 di luar Vercel.
  - `build` (semua halaman statis), `typecheck`, `lint`, `format:check`.
- Belum: tes FPS di HP user lewat Wi-Fi lokal (`http://192.168.1.10:3100`, perlu izin firewall Windows untuk port 3100), review user, commit.

### 2026-10-31 (tahap 2, burung K0 bergerak)

- Permintaan user: burung di K0 bergerak sendiri saat diam (cara 1 dari tiga opsi; gerak terbang keluar frame saat crane down tetap di tahap 4).
- Acuan: video tim `k0 - k1` (pc): burung terbang beriringan ke kanan atas, sekitar 3 kepakan per detik, sayap naik membentuk V lalu turun di bawah badan.
- `world/sets/sky.ts`: sayap jadi mesh terpisah dengan sendi di bahu, lebih panjang, meruncing dan sedikit menyapu ke belakang. Animasi berbasis waktu: kepakan 3,2 Hz dengan jeda melayang (siklus 4,6 s), badan naik saat kepakan turun, geser pelan bolak-balik di sekitar posisi keyframe supaya tidak keluar frame K0. Tiap burung punya fase sendiri.
- `world/index.ts`: loop render ambient dibatasi 30 fps (20 fps di mode hemat), hanya selama kawanan burung terlihat kamera dan panggung terlihat; mati di `?shot` (still dan shot review tetap diam, pose istirahat sayap terlipat). FPS di HUD sekarang menghitung frame yang dirender per detik (30 saat diam di K0).
- Still dirender ulang (pose istirahat sayap berubah). Draw call K0 naik 8 (pc 42, hp 95; maksimal take 107).
- Dicek: urutan frame kepakan (Edge, GPU), render vs prototype (K0 selisih 0,2% piksel, hanya sayap; K1 dan K2 sama seperti sebelumnya), profil HP lambat (LCP 0,9–1,7 s), `build`, `typecheck`, `lint`, `format:check`.
- Belum: tes FPS dan panas di HP user saat diam di K0 dan saat scroll; review user.

### 2026-11-01 (tahap 2, burung K0 terbang melintas)

- Permintaan user: burung di K0 terbang keluar dari tepi kanan frame lalu masuk lagi dari tepi kiri, berulang.
- `world/sets/sky.ts`: geser bolak-balik diganti terbang lurus ke kanan dan sedikit menanjak (arah kawanan di video `k0 - k1`), melintasi frame K0 dalam ±11 s. Titik keluar kanan dan titik masuk kiri tiap burung diukur dari kamera K0 dengan aspect layar saat itu (`setFlight`, dipanggil di resize), dengan jarak lewat tepi supaya lompatan tidak terlihat. Satu kecepatan untuk seluruh kawanan, jadi formasi tetap. Kepakan, jeda melayang dan naik-turun badan tetap. Pada waktu 0 burung ada di posisi keyframe; still dan `?shot` tidak berubah.
- Dicek: rekaman 14 s di 1280×720 dan 375×812 (burung keluar kanan, masuk dari kiri, lewat di belakang billboard), render 30 fps saat diam di K0, tanpa error console; `build`, `typecheck`, `lint`, `format:check`. Build produksi baru berjalan di `site-prod` untuk tes HP.
- Belum: tes FPS dan panas di HP user; review user.

### 2026-11-01 (tahap 2, tes HP user)

- POCO X6, Chrome Android, lewat Wi-Fi lokal (`site-prod`): diam di K0 30 fps (batas ambient tercapai), 85 draw call, 114,1 ribu segitiga, pixel ratio 1,5, AO dari file bake. Layout HP sesuai: headline di billboard, kartu paragraf + tombol di pita bawah, burung terbang.
- Belum diterima: FPS terendah saat scroll K0 → K2, panas setelah ±1 menit. POCO X6 termasuk kelas menengah (Snapdragon 7s Gen 2); tes di HP murah tetap diperlukan untuk patokan tahap 11.

### 2026-11-01 (tahap 2 disetujui, tahap 3 riset)

- User menyetujui tahap 2 (POCO X6, 30 fps diam di K0). FPS saat scroll dan kondisi panas tidak dilaporkan.
- `HANDOFF.md` di root: serah-terima dari sesi tahap 1–2 untuk sesi berikutnya. Tabel tokoh (4.3) dan pertanyaan terbuka (7) diperbarui: turnaround Heru, Wildan dan Andi sudah ada.
- Riset tahap 3:
  - `SDFGeometryGenerator` (surface nets) sudah dihapus dari addon three (PR #29281); `MarchingCubes` masih ada. Kelas itu mengisi grid `field` sendiri di kubus [-1, 1], normal dari gradien field, keluaran tanpa indeks dengan buffer `maxPolyCount`. Bisa diisi dari SDF kita lalu disalin ke geometri statis. Segitiga naik kuadratik terhadap resolusi; bagian seukuran kepala di resolusi 48 sudah ±10 ribu.
  - `MeshPhysicalMaterial` hanya mahal kalau fitur Physical dinyalakan; clearcoat relatif murah, transmission mahal. Biaya per piksel, jadi terasa di close-up K2.2. Wrap lighting lewat `onBeforeCompile` adalah cara murah untuk kesan clay/SSS.
  - `@pixiv/three-vrm-springbone` 3.5.5 (MIT, dependensinya hanya paket tipe, peer three ≥ 0.137) bisa dipakai tanpa file VRM: joint dan collider dibuat manual (contoh `single`, `multiple`, `collider`).
  - IK dua tulang: three hanya punya `CCDIKSolver` (iteratif, untuk SkinnedMesh). Solusi analitik (hukum cosinus + pole) ditulis sendiri.
  - Anggaran HP: batas uniform tulang di GPU murah (±60 tulang aman), skinned mesh per tokoh sebaiknya satu.
- Dicek di repo:
  - Bagian tokoh yang terpisah per material akan menembus batas 120 draw call di K2 (6 tokoh). Perlu satu mesh per tokoh dengan atlas warna/motif.
  - `heruAt` sekarang mengecilkan kepala Heru dari 1,6 m ke 1,06 m selama berjalan K1 → K2; opsi (c) belum diterapkan di kamera. Bu Dewi: pusat kepala 2,01 m, konter 1,0 m. Staf duduk: pusat kepala 1,20–1,43 m.
  - Frame akhir footage K2 dan K2.2: ekspresi staf cemas atau bingung (beda dari turnaround yang tersenyum), wajah Nadia dan Fajar sebesar ±¼ tinggi layar di K2.2.
  - `shadowMap.autoUpdate` mati; tokoh yang bergerak di tahap 4 butuh update bayangan per frame.
  - SciPy 1.15.3 sudah ada, OpenCV belum (terbaru 5.0.0.93, cabang 4 terakhir 4.14.0.94).
  - **Keyframe K2 hp dan master 7 (`prototype/k0-k2/refs-upload/*.webp`) ikut ter-commit di `2cf393c`**, melanggar aturan 3. Belum di-push (belum ada remote).
- Jawaban user: Bu Dewi 1,60 m + lantai kasir ±25 cm; kamera K2 dihitung ulang dengan solver (OpenCV 4.14); satu SkinnedMesh per tokoh; SDF hanya untuk rambut, hijab dan tutup kepala; mata geometri + tekstur wajah dengan ekspresi; ARYA, DIMAS, RAKA desain lama dan diabaikan; merpati cukup dirapikan; tangan 4 jari + jempol sederhana; Heru dibuat dan direview dulu; keyframe di git dipindah ke `refs/` dan commit awal diubah saat commit berikutnya.
- Plan tahap 3 ditulis (bagian 5). Implementasi belum dimulai, menunggu persetujuan.

### 2026-11-01 (tahap 3, plan disetujui, langkah 1–4: Heru)

- User menyetujui plan tahap 3.
- Persiapan: `prototype/k0-k2/refs-upload/` dipindah ke `refs/keyframes/hp/K2_hp_upload.webp` dan `refs/Master Lokasi/master7_kolase_upload.webp` (masih ada di riwayat `2cf393c`, dihapus saat commit berikutnya). Keyframe dari Drive belum diunduh: sesi ini tidak punya alat Drive. Sebagai gantinya frame akhir footage `k0 - k1` dan `k1 - k2` (pc dan hp) dipakai; titik solver K2 pc jatuh tepat di frame itu.
- **OpenCV ternyata tidak diperlukan:** solver hanya memakai SciPy (1.15.3, sudah ada). Solver lama dijalankan ulang dan hasilnya sama persis dengan `data.json`. OpenCV tidak dipasang.
- Kamera K2 (opsi c): `tools/camera-solve/solve_cast.py` menambah kepala Heru 1,8 m (puncak rambut 1,80 m, baris terlebar 1,59 m, lebar 0,40 m) yang diukur di frame akhir footage sebagai batasan, dengan bobot 3 terhadap titik ruangan. `prep.py` menerima hasilnya sebagai argumen ke-4.
  - K2 pc: kamera 1,69 → 2,25 m, FOV 45,9°; error ruangan rata-rata 1,24% (maks 2,86%, sebelumnya 0,18%), kepala Heru 1,6%; Heru 1,49 m di depan kamera.
  - K2 hp: kamera 1,82 → 2,32 m; error ruangan 1,27% (maks 3,67%), kepala Heru 1,67%.
  - `heruAt` tidak lagi mengecilkan Heru.
- Lantai kasir 25 cm × 0,8 m di balik konter, dengan satu anak tangga di ujung kanan (`CASHIER_FLOOR` di `companyFront.ts`). Dengan kamera baru, posisi kepala Bu Dewi di keyframe setara pusat kepala 1,88 m; Bu Dewi 1,60 m di lantai kasir memberi ±1,65 m (±23 cm lebih rendah, ±5% tinggi layar).
- `site/world/cast/`: `sdf.ts` (bentuk SDF + `MarchingCubes`, grid simetris, normal dari gradien), `loft.ts`, `atlas.ts` (warna rgb + kekasaran alpha, satu DataTexture per tokoh, pola serat dari satu ubin), `face.ts` (alis, mulut, pipi, kumis dan janggut di kanvas, parameter ekspresi), `vinyl.ts` (wrap lighting dan kekasaran dari atlas lewat `onBeforeCompile`), `rig.ts` (tulang `Bone`, pose, IK dua tulang analitik), `figure.ts` (satu `SkinnedMesh` per tokoh, bobot kaku atau rantai), `body.ts` (rencana badan bersama: sendi, kepala, telinga, mata, tangan 4 jari + jempol, sepatu, tali), `heru.ts`, `lab.ts` (panggung turnaround khusus dev di `/?lab=heru`, `&view=face`, `&flat`, `&hemat`).
- Heru: ukuran diambil dari `heru.png` (tinggi 1,80 m, kepala 0,42 m dengan rambut). Profil lebar siluet tampak depan dibandingkan per 2,5% tinggi dengan `tools/render/castprofile.py`; kepala dan rambut sekarang selisih ≤ 0,03 tinggi.
  - 13,7 ribu segitiga (hemat 9,2 ribu), 1 draw call + bayangan. Waktu bangun di browser GPU laptop 186 ms pertama kali, ±60 ms berikutnya (Edge SwiftShader jauh lebih lambat untuk kanvas, jadi angka tool tidak dipakai).
  - Dimuat sebagai chunk `cast/heru` setelah set dibangun; crossfade menunggunya. Bayangan diperbarui hanya saat Heru berpindah.
- Alat baru di `tools/render/`: `cast.mjs` (sheet, close-up, versi tanpa bayangan lantai), `castvs.py` (turnaround di atas render), `castprofile.py`, `keys.mjs` (render keyframe). Semua keluaran di scratchpad.
- Dicek: render K0–K2 pc/hp tanpa error (K1 104/106 draw call, K2 93/92; segitiga maks 132 ribu), `typecheck`, `lint`, `format`.
- Belum: review Heru oleh user (dikirim di chat), tokoh lain, merpati, bake AO ulang (lantai kasir) dan still K1/K2 (masih kamera dan figur lama), ukuran chunk, tes HP.

### 2026-11-01 (tahap 3, revisi rambut belakang Heru)

- Permintaan user: revisi rambut belakang Heru.
- Bercak abu di belakang kepala ternyata bukan pantulan: cangkang/helai rambut berporos 1,5 cm di belakang kubah kepala sehingga menonjol sebagai bidang tegak (dicek dengan peta dan lampu dimatikan, lalu dari normal mesh). Porosnya sekarang sama dengan kubah.
- Rambut di belakang telinga sekarang satu cangkang SDF: penuh di pelipis, sedikit masuk di tengkuk, melebar seperti lonceng ke ujung, lekuk helai yang sedikit berpilin ke bawah, dan ujung pipih bergerigi (ujung helai lebih rendah dari celahnya). Bagian bawah terbuka sehingga leher di dalamnya. Lebar dari belakang dijaga ±0,40 m seperti turnaround dan solver K2. Helai kapsul lama dihapus.
- Tekstur rambut 256 px: di bawah pelipis garis lekuk helai mengikuti alur yang sama dengan geometri; di atas pelipis garis menyapu dari belahan samping (poni dari depan, pusaran ubun-ubun dari belakang). Warna rambut sedikit lebih terang (#3b3842), kekasaran 0,56 supaya ada kilau.
- 14,9 ribu segitiga (rambut res 36). K2 93/92 draw call.
- Belum: review user. Kepala Heru di K2 masih ±1,3× lebih lebar dari footage karena kompromi solver (bobot 3); bisa dikurangi dengan bobot lebih tinggi (kamera naik ±6 cm, error ruangan ±1,4%).

### 2026-11-01 (tahap 3, langkah 5–8: Bu Dewi, staf, merpati, integrasi)

- User menyetujui Heru (setelah revisi rambut) dan meminta lanjut.
- **Pembangun bersama `cast/member.ts`:** rig, atlas, wajah, mata, hidung, telinga, leher, tangan, material dan alat bantu pakaian (`torso`, `arms`, `legs`, `shoes`, `soft`). Semua tokoh dimodelkan di ruang badan acuan 1,8 m (ukuran Heru) lalu di-warp ke tinggi tokoh: badan ikut tinggi, kepala ikut akar tinggi (× `head`), seperti lineup tim yang ukuran kepalanya hampir sama. `Figure` menerapkan warp setelah bobot dan uv dihitung.
- Heru dipindah ke `buildMember`: render lab sebelum dan sesudah identik (selisih 0,001% piksel, segitiga sama).
- **Tokoh baru:** `dewi.ts` (1,60 m), `sinta.ts` (1,58 m), `bayu.ts` (1,68 m), `nadia.ts` (1,57 m), `fajar.ts` (1,70 m sampai puncak ikat kepala). `headwear.ts` (hijab: tudung dengan oval wajah yang dipotong lurus ke belakang, jubah dengan kelim depan, samping dan belakang, runcing di belakang), `wardrobe.ts` (potongan baju perempuan, cincin baju dan lengan, pola kotak, sarung, zigzag), `roster.ts`. Warna diambil dari turnaround (median piksel).
- **Pose K2 (`poses.ts`)** dari footage: staf duduk (pinggul diturunkan ke dudukan kursi 0,505 m, kaki dengan IK dan telapak diratakan), Sinta mengetik di HP sambil menunduk, Bayu di keyboard menghadap monitor, Nadia menopang dagu dengan siku di meja, Fajar menggaruk kepala, Bu Dewi kedua tangan di konter. Ekspresi: staf cemas atau bingung, Bu Dewi tersenyum. `Rig` mendapat `point` (arah jari) dan `level` (kaki rata).
- **Set:** figur pengganti dihapus (`cast/standIn.ts`). `companyFront` mengembalikan `spots` (posisi dan arah tiap tokoh per layout); staf duduk 0,25 m di belakang tepi meja (sebelumnya 0,5 m, lengan tidak sampai ke meja), Sinta digeser 16 cm ke kanan monitornya seperti di footage. Tokoh hidup di luar grup ruangan dan dipose ulang setiap layout berganti.
- **Dunia:** chunk `cast/roster` dimuat setelah set; tokoh dibangun satu per satu dengan jeda `setTimeout`. HUD menampilkan waktu bangun tokoh (total dan slice terpanjang).
- **Anggaran:** dengan keenam tokoh K2 sempat 187 ribu segitiga. Resolusi MarchingCubes staf diturunkan ke 24–26 (Heru 30), segmen jari, mata dan kepala dikurangi, dan `G.rbox` di `core/kit.ts` sekarang 2 segmen sudut (300 lawan 588 segitiga per kotak; ratusan kotak di set). Hasil: K0 50/115 ribu, K1 129/132 ribu, K2 126 ribu (pc/hp); draw call maks 97.
- **Merpati:** footage K0 menunjukkan merpati **putih** dengan mata hitam dan paruh kuning, bukan abu. Mengikuti urutan referensi (video di atas usulan), warnanya tetap putih; bentuk dirapikan: kepala lebih bulat, ekor kipas, mata hitam, paruh lebih kuning.
- **Waktu bangun tokoh** (Edge dengan GPU, dev server): awalnya 0,9–1,2 s untuk keenamnya (4,4–4,7 s pada CPU 4×, potongan terpanjang ±1,2 s). Penyebab terbesar adalah pembacaan balik kanvas atlas. Atlas sekarang dua `CanvasTexture` (warna, dan kekasaran separuh resolusi sebagai `roughnessMap`) tanpa `getImageData`; tokoh dibangun bertahap (`buildMemberSliced`, satu slice per bagian SDF). Hasil: 31–47 ms per tokoh hangat; total 0,6–0,7 s (2,0–2,5 s pada CPU 4×), slice terpanjang 92–147 ms (318–447 ms pada CPU 4×). Crossfade 3D tidak lagi menunggu tokoh (kecuali `?shot` dan bake). Web Worker belum dipakai; diputuskan setelah tes HP.
- Bake AO ulang (27 peta, 160 KB) dan still K0–K2 pc/hp (21–59 KB, K2 sekarang dengan tokoh).
- Build produksi: chunk tokoh 16 KB gzip; JS halaman 359 KB gzip (sebelumnya 333). Profil HP lambat (port 3200, build baru): LCP 0,73–1,58 s, 3D masuk 5,5–7 s.
- Server `site-prod` di port 3100 (dijalankan sesi lain) masih menyajikan build lama; `.claude/launch.json` mendapat `site-prod-3200` untuk build baru. Untuk tes HP, `site-prod` perlu dijalankan ulang.
- Dicek: `typecheck`, `lint`, `format:check`, `build`.
- Belum: review user, tes HP (FPS di K2 dengan enam tokoh, waktu bangun tokoh), tahap 4 (gerak).

### 2026-11-01 (tahap 3 disetujui)

- User menyetujui tahap 3 (keenam tokoh, merpati putih, pose K2, anggaran, bake AO dan still).
- Masih terbuka untuk tahap berikutnya: tes HP (FPS di K2 dengan enam tokoh, waktu bangun tokoh; `site-prod` di port 3100 perlu dijalankan ulang dengan build baru), Web Worker untuk meshing SDF kalau HP tersendat, kepala Heru di K2 ±1,3× lebih lebar dari footage (bobot solver), keyframe asli dari Drive untuk mengecek ulang error K2, commit (termasuk menghapus `refs-upload` dari riwayat `2cf393c`).

### 2026-11-01 (tahap 4 riset dan plan)

- Riset: sampling gerak dari scroll (fungsi murni dari `p`, bukan `AnimationMixer.setTime`), gait prosedural (fase dari jarak tempuh, kaki dikunci dengan IK dua tulang), `@pixiv/three-vrm-springbone` 3.5.5 (masih terbaru, MIT, peer three ≥ 0.137, bisa tanpa VRM; redaman per frame sehingga perlu langkah tetap; delta besar membuat simulasi meledak; radius collider tidak ikut skala), shadow map (three 0.186 punya `autoUpdate`/`needsUpdate` per lampu; layer kamera bayangan tidak bisa memisahkan objek statis dan dinamis), motion blur murah untuk whip (blur searah dari kecepatan putar kamera, tanpa buffer kecepatan), pegas teredam kritis untuk inersia.
- Dicek di repo dan referensi:
  - Tulang ujung untuk pegas ternyata belum ada (`extraJoints` tidak dipakai); rambut, kuncir dan hijab masih kaku ke `head`.
  - Heru di K1 masih pose istirahat; dokumen tim dan footage: badan menyerong, tangan kiri di gagang daun kanan, pintu didorong ke dalam, tangan tetap di daun pintu saat masuk (footage hp). Jarak K1 → K2 ±2,7 m (±4 langkah).
  - Footage `k2 - k2.1` dan `k2.1 - k2.2` (3 s, 24 fps): Sinta dengan gelembung chat hijau dari HP dan kedip, Bayu di keyboard, Nadia menopang dagu, Fajar menggaruk berulang; Bu Dewi hilang selama whip pan di pc dan hp (sudah dicatat di `docs/STORY-STAGE.md`). Footage `k0 - k1`: burung keluar ke kanan atas di ±30% awal crane down.
  - Dokumen tim bertentangan soal K2: aturan umum (sambungan tanpa copy terus bergerak) lawan prompt beat 2 (kamera berhenti di K2).
  - Fajar tidak punya ujung kain menjuntai, jadi tanpa pegas.
- Jawaban user: whip pan dipicu dengan durasi tetap, blur searah hanya saat whip, aksi staf loop sendiri saat terlihat, K2 jeda pendek dan K2.1 terus; pegas, library, Heru di K2.x dan wajah mengikuti rekomendasi (semua bagian yang direncanakan, springbone 3.5.5, Heru berdiri dengan kepala menoleh, kedip saja).
- Plan tahap 4 ditulis (bagian 5). Implementasi belum dimulai, menunggu persetujuan.

### 2026-11-01 (tahap 4, implementasi)

- User menyetujui plan tahap 4. `@pixiv/three-vrm-springbone` 3.5.5 dipasang dengan versi pas (`npm audit --omit=dev` bersih).
- **Kamera K2.1 dan K2.2:** `tools/camera-solve/solve_k2x.py`. Solve kamera saja di frame akhir footage, dengan titik: puncak kepala staf (diukur dari tokoh situs di pose K2), sudut depan atas meja, satu sudut konter.
  - Ruangan di footage tidak menjaga proporsi, jadi solve bebas memberi kamera yang aneh (menembus kepala Heru, FOV 0,05°). Prior dipakai: x dekat garis tengah ruangan, tinggi ±1,5 m, FOV dekat K2, K2.2 dekat K2.1, jarak ≥ 0,5 m dari kepala Heru.
  - Hasil:

    | Kamera  | Error rata-rata | Error maks | Tinggi | FOV vertikal |
    | ------- | --------------- | ---------- | ------ | ------------ |
    | K2.1 pc | 2,08%           | 3,26%      | 1,34 m | 38°          |
    | K2.2 pc | 1,54%           | 2,79%      | 1,11 m | 34°          |
    | K2.1 hp | 2,12%           | 3,72%      | 1,19 m | 72°          |
    | K2.2 hp | 4,21%           | 5,82%      | 1,03 m | 74°          |

  - Masuk `data.json` (`cams.{pc,hp}["K2.1"|"K2.2"]`).
- **Take** (`takes/home/timing.ts`): 5,8 layar dengan segmen K2 jeda 0,3, K2 → K2.1 0,8, K2.1 → K2.2 0,7, K2.2 jeda 0,6. `holdP` memberi posisi sambungan untuk keyframe tanpa jeda (K2.1).
- **Kamera** (`takes/home/index.ts`):
  - K2 → K2.1 melewati 0,2 m di atas kepala Heru (kurva diukur menurut panjang) dan tiba di K2.1 masih bergerak.
  - Setelah K2.1 kamera hanyut dengan kecepatan yang menyambung.
  - Whip pan (`WHIP_AT` 30% segmen) dipicu dan berjalan 0,45 s berbasis waktu di `world/index.ts`, mundur bila scroll kembali melewati ambang. Pose whip adalah campuran "hanyut" dan "masuk ke K2.2", keduanya disampel dari scroll.
- **Inersia:** `motion/damp.ts`, pegas teredam kritis solusi tertutup (ω 8, waktu redam ±0,25 s) pada posisi scroll, menggantikan redaman eksponensial.
- **Heru** (`cast/walk.ts`, `takes/home/heru.ts`):
  - Langkah dihitung dari jarak tempuh, ±7 langkah 0,42 m. Langkah 0,68 m tidak terjangkau kaki vinyl sepanjang 0,64 m, jadi panggul turun 4 cm saat kedua kaki menapak.
  - Kaki menapak dikunci IK; lengan berayun, panggul dan dada memutar.
  - K1: badan menyerong 0,32 rad, tangan kiri di gagang batang daun kanan (IK). Pintu didorong ke dalam, tangan lepas di ±20% gerak, daun terus terbuka sampai 83°.
  - Selama K2.x kepala menoleh kiri lalu kanan mengikuti kamera.
  - Kaki bergeser 0,9 cm (pc) dan 1,2 cm (hp) saat menapak, maju dan mundur, diukur di 400 posisi scroll.
- **Staf** (`cast/acts.ts`, loop berbasis waktu 30 fps (20 di hemat) selama ruangan terlihat, mati di `?shot`):
  - Sinta mengetik dengan jempol dan mengangguk. Ponselnya kini di tangan, dengan layar menyala dan tiga gelembung chat hijau polos yang naik dan memudar; ponsel di meja D1 dihapus.
  - Bayu mengetik dan melirik tumpukan slip.
  - Nadia bergoyang kecil.
  - Fajar menggaruk kepala dalam ledakan pendek.
  - Bu Dewi menoleh ke Heru.
  - Semua bernapas dan berkedip (tulang `eyeL`/`eyeR` di `body.ts`, kedip acak tiap 4,5 s, tidak di 0,5 s pertama). `applyPose` tidak lagi menggambar ulang wajah tiap frame.
- **Pegas** (`motion/springs.ts`, langkah tetap 60 Hz, `reset` + settle 1 s untuk `?shot`):
  - Heru: 3 tulang rambut belakang, lanyard + kartu, tas.
  - Nadia: kuncir 2 ruas.
  - Bu Dewi dan Sinta: 4 tulang ujung hijab (kaku).
  - Collider bola kepala, kapsul bahu dan dada. `Figure` kini menerima bobot 3 tulang (`Figure.hem` membagi kain di antara dua pegas terdekat menurut sudut).
- **Burung K0:** `sky.animate(time, crane)`, kawanan keluar ke kanan atas di 35% awal crane down, disampel dari scroll.
- **Bayangan:** shadow map diperbarui hanya saat badan Heru atau pintu bergerak, maks 30 Hz (HP 20 Hz). Tolehan kepala, napas, aksi staf dan pegas tidak memicunya.
- **Motion blur whip:** `core/whipBlur.ts`, render target HalfFloat tanpa MSAA, satu pass blur 12 sampel searah pan plus tone mapping dan sRGB. Aktif hanya selama whip, mati di mode hemat.
- **Halaman:** still K2.1 dan K2.2 (pc/hp) untuk fallback, crossfade 3,9–4,5 dan 4,62–4,82 layar, alt teks ID/EN (`home.stage.k2_1`, `k2_2`). HUD menampilkan frame dengan bayangan terpisah.
- **Alat:**
  - `tools/render/motion.mjs`: urutan frame dari scroll, whip per 60 ms, cek kaki meluncur, FPS saat scroll dengan `CPU=4`.
  - `tools/render/walk.mjs` + lab `/?lab=heru&walk`: tampak samping berjalan.
  - `keys.mjs` kini menghitung draw call dari frame tanpa pass bayangan.
  - `.claude/launch.json` mendapat `site-prod-3300` (build baru, terbuka di Wi-Fi lokal).
- Bake AO ulang (ponsel meja hilang) dan still K0–K2.2 pc/hp (hp 21–40 KB).
- **Dicek:**
  - Pass utama (frame tanpa update bayangan): pc K0 46, K1 99, K2 88, K2.1 65, K2.2 65 draw call; hp 96/101/87/60/60. Segitiga maks 131,6 ribu.
  - Frame yang juga menggambar ulang shadow map (hanya saat Heru berjalan) ±185 draw call dan ±265 ribu segitiga di desktop: pass bayangan menggambar seluruh set dan keenam tokoh.
  - Chunk tokoh 25,6 KB gzip (sebelumnya 16; springbone ±6 KB).
  - JS halaman 370 KB gzip (sebelumnya 359).
  - Profil HP lambat di build produksi port 3300: LCP 0,75–1,29 s, 3D masuk 7,4–7,8 s.
  - Scroll K1 → K2.2 dalam 6 s dengan CPU 4× (GPU laptop): rata-rata 93 fps rAF, p95 22 ms, terburuk 45 ms.
  - Tanpa error console selain skrip Vercel Analytics (404 di luar Vercel).
  - `typecheck`, `lint`, `format:check`, `build`.
- **Belum:**
  - review user;
  - tes HP: FPS saat scroll K1 → K2.2 dan diam di K2.2, panas. Build baru ada di `site-prod-3300`; server `site-prod` 3100 dan 3200 dari sesi lain masih memakai build lama di memori dan perlu dijalankan ulang.
  - Bila HP berat saat Heru berjalan: turunkan update bayangan ke 15 Hz, atau keluarkan set jalan dari pass bayangan saat kamera di dalam.
  - Kamera K2.1 (pc dan hp) memperlihatkan lampu gantung dan sudut langit-langit yang di footage hampir tidak ada (ruangan footage lebih tinggi).

### 2026-11-01 (tahap 4 disetujui)

- User menyetujui tahap 4 dan meminta lanjut ke tahap 5. FPS di HP belum dilaporkan (build baru di `site-prod-3300`).

### 2026-11-01 (tahap 5 riset dan plan)

- Dibaca: dokumen tim beat 3 dan 4 (K3, K4), `docs/STORY-STAGE.md` 3–5, `docs/COPY.md`, Master 11b, properti `Binder tebal.png` dan `ketas lebar.png`, `reference/site-nextjs/components/story/Binder.tsx` dan CSS leaflet/binder lama, messages `home.services` dan `home.useCase`.
- Dicek di repo: set ruang depan belum punya printer dan tiga bingkai di dinding kanan; stand akrilik, leaflet dan binder belum ada; `#layanan` masih placeholder di bawah take.
- Riset:
  - teks HTML di `matrix3d` buram bila diperbesar (perilaku berbeda per engine; saran yang ada belum konsisten), jadi kotak diberi ukuran sebesar tampilannya saat jeda;
  - carousel horizontal di halaman yang di-scroll vertikal: `touch-action: pan-x` memblokir scroll halaman, `overflow-x` + scroll-snap native lebih aman, dengan tombol, keyboard dan semantik ARIA;
  - kamera arc dengan rig yaw/pitch/radius + lookAt, bukan OrbitControls.
- Jawaban user: leaflet, stand dan binder sudah ada di konter sejak K2; kartu use case HP berupa chip industri + 1 contoh per swipe.
- Plan tahap 5 ditulis (bagian 5). Implementasi belum dimulai, menunggu persetujuan.

### 2026-11-01 (revisi beat 1: Heru menghadap kamera, gerak masuk tanpa getar)

- Masukan user: Heru menghadap depan dulu sebelum masuk; gerak masuk pintu masih bergetar dan patah-patah.
- Diukur (pose disampel tiap langkah scroll, dan scroll mouse wheel sungguhan di Edge):
  - Heru berjalan ±3,4 m dalam 1,2 layar, jadi dengan mouse wheel ia bergerak sampai 5–6 m/s (±14 langkah per detik), satu sentakan per putaran wheel;
  - lutut meloncat 2–6 cm per sampel saat kaki tumpu sampai batas jangkauan IK (kaki lurus penuh);
  - pegas rambut, tas, lanyard dan hijab maju per 60 Hz tanpa interpolasi, jadi di layar 120/144 Hz sebagian frame tidak bergerak;
  - bayangan diperbarui 30 Hz, tertinggal dari badan saat berjalan.
- Jawaban user: Heru menghadap kamera di jeda K1 (wajah terlihat, tangan belum di gagang; berbeda dari keyframe tim atas keputusan user), lalu berbalik saat scroll lanjut; kecepatan jalan alami ditambah jalur lebih panjang.
- Diubah:
  - `takes/home/heru.ts`: Heru punya jam sendiri (detik pada laju alami): berbalik ke kanan dengan tiga langkah kecil 0–1,0 s, tangan ke gagang 0,7–1,2 s, dorong pintu 1,1–2,1 s, lepas 1,5–1,9 s, jalan mulai 1,3 s dengan 1,0 m/s (naik dan turun halus 0,6 s). Scroll menentukan posisi jam tujuan; dunia mengejarnya dengan pegas kritis (ω 3,5) dan paling cepat 1,5 × laju alami. Semua tetap fungsi murni dari jam, jadi scroll ke atas memutar balik. Kamera K1 → K2 dan dolly K2 → K2.1 memakai posisi Heru menurut scroll, jadi jalurnya tidak goyang saat Heru tertinggal;
  - `cast/walk.ts`: panggul turun secukupnya agar kaki paling panjang 98,5% (lutut selalu sedikit menekuk; menggantikan dip tetap −4 cm), `turnStride` (berbalik di tempat dengan tiga langkah), telapak kaki menghadap arah jalurnya sendiri; `rig.level` menerima yaw;
  - `motion/springs.ts`: frame di antara langkah 60 Hz menampilkan campuran dua langkah terakhir;
  - `index.ts`: jam Heru diperbarui tiap frame; bayangan diperbarui tiap frame saat Heru bergerak di desktop, 30 Hz di HP;
  - `timing.ts`: K1 → K2 1,2 → 2,0 layar, take 5,8 → 6,6 layar; `STILL_FADES` di `HomeTake.tsx` digeser.
- Dicek:
  - lonjakan lutut per sampel turun dari 49–59 mm ke ≤5 mm; panggul bergerak rata (langkah maks ±2 × median, sebelumnya ±15 ×);
  - kaki yang menapak bergeser 0,0 mm (tool `motion.mjs` melaporkan 2,4 cm karena ambang 1,5 cm di atas lantai ikut menghitung awal ayunan);
  - scroll mouse wheel: kecepatan panggul naik 0,1 → 1,5 m/s, tertahan 1,5 m/s, turun ke 0, tanpa sentakan;
  - frame K1 → K2 pc dan video wheel pc/HP dikirim di chat; typecheck dan lint lulus; still K0–K2.2 dirender ulang.
- Belum: build produksi dan tes HP.
- User menyetujui revisi ini ("Sudah pas"). Plan tahap 5 masih menunggu persetujuan.

### 2026-11-02 (commit dan push ke GitHub)

- Permintaan user: push ke `https://github.com/iwilwildan/kreatekno-website-3d` (repo kosong).
- Commit awal `2cf393c` di-amend menjadi `4e00b4a` tanpa `prototype/k0-k2/refs-upload/*.webp` (keyframe K2 hp dan master 7), sesuai keputusan "Keyframe di git" dan persetujuan user di chat. Filenya sudah ada di `refs/`.
- Satu commit baru berisi pekerjaan tahap 1 sampai revisi beat 1: `site/`, `tools/`, `HANDOFF.md`, `PLAN.md`, `CLAUDE.md`, `.claude/launch.json`. `__pycache__/` dan `*.pyc` ditambahkan ke `.gitignore`.
- Remote `origin` ditambahkan, `main` di-push.
- Dicek: tidak ada file `refs/` (selain README) atau keyframe tim di commit; `site/public/stills/` adalah render scene sendiri.
- Belum: akun Vercel dan deploy preview; plan tahap 5 masih menunggu persetujuan.

### 2026-11-02 (revisi tahap 4: staf kewalahan oleh kerja manual)

- Masukan user (lewat sesi induk): staf di meja harus terlihat kesulitan karena kerja manual yang menumpuk; pilihan floating emoji, ekspresi wajah, atau bayangan hitam ala anime, kami yang menentukan.
- Dicek: dokumen tim K2 (Sinta alis naik kewalahan dengan ponsel penuh notifikasi, Bayu di antara monitor dan tumpukan tinggi slip dengan alis turun lesu, Nadia bertopang dagu tanpa ide, Fajar menggaruk kepala di samping baki daftar harga; Bu Dewi sedih prihatin) dan keyframe K2 HP. Temuan: Bu Dewi di situs tersenyum, bertentangan dengan dokumen tim dan keyframe. Riset singkat: tetes keringat kecil di pelipis yang diam dibaca sebagai tegang atau lelah; tetes yang menetes dibaca panik.
- Jawaban user: ekspresi + bahasa tubuh + tetes keringat 3D vinyl (tanpa emoji dan tanpa bayangan anime); Bu Dewi prihatin seperti dokumen tim.
- Diubah:
  - `cast/poses.ts`: alis staf lebih miring, mulut lebih turun, Sinta mulut sedikit terbuka; badan lebih membungkuk; field baru `lids` (kelopak berat: Bayu 0,32, Nadia 0,28, Fajar 0,15, Sinta 0,05) yang juga tampil di still; Bu Dewi alis naik di tengah, mulut turun, kepala sedikit miring;
  - `cast/acts.ts`: helaan napas berat tiap 7–8 s, bergantian per staf (dada naik, lalu membungkuk melewati pose dan kembali); kelopak berat digabung dengan kedipan; gelembung notifikasi Sinta 3 → 5 (satu tiap setengah detik), naik menyamping supaya wajahnya tetap terlihat; `createSweat`: tetes keringat lathe biru muda mengkilap ±10 cm di pelipis tiap staf, menempel di tulang kepala, bergoyang kecil tanpa menetes;
  - `sets/companyFront.ts`: tumpukan slip Bayu 11 → 17 dan makin berantakan ke atas, tumpukan kedua di depan dan tiga slip tercecer; empat gumpalan kertas di meja Nadia; baki Fajar penuh kertas dan empat map menunggu di sampingnya. AO di-bake ulang;
  - `index.ts`: tetes keringat ikut diperbarui bersama aksi ruangan.
- Dicek: render K2, K2.1, K2.2 pc dan HP (dikirim di chat). Draw call pass utama pc K2 88 → 95, K2.1 65 → 68, K2.2 65 → 70; HP K2 87 → 93, K2.1 60 → 63, K2.2 60 → 65; segitiga maks 128,4 rb. Typecheck dan lint lulus; still K0–K2.2 dirender ulang.
- Dicek di browser (14 s di K2.2): helaan napas bergantian Sinta ±2 s, Bayu ±4 s, Nadia ±6 s, Fajar ±8 s (dada ±0,07 rad), tetes bergoyang 0,93–1,07, tanpa error.
- Belum: review user; tes HP.

### 2026-11-02 (revisi tahap 4: awan mendung di atas staf)

- Masukan user: masih kurang suram, dan orang yang pertama kali scroll tidak akan sadar staf sedang kesulitan.
- Analisis: di shot lebar K2 (jeda 0,3 layar) wajah dan tetes keringat hanya beberapa piksel; yang terbaca sekilas hanya bentuk besar dan warna.
- Jawaban user: tambah awan mendung di atas kepala; jeda K2 tetap 0,3 layar (bayangan anime, pencahayaan suram dan pose dramatis tidak dipilih).
- Diubah: `cast/acts.ts` `createGloom`: awan low-poly abu gelap (bentuk awan langit K0, `cloudGeo` diekspor dari `sets/sky.ts`) ±0,55 m di atas puncak kepala tiap staf, mengikuti kepala dan bergoyang pelan, dengan 10 rintik hujan biru per awan (satu InstancedMesh) yang jatuh ke rambut; tanpa bayangan. Diperbarui bersama aksi ruangan (`index.ts`).
- Dicek: render K2, K2.1, K2.2 pc dan HP (dikirim di chat): awan terbaca di shot lebar pc dan HP, hujan jatuh ke kepala. Draw call pass utama pc K2 95 → 100, K2.1 68 → 71, K2.2 70 → 73; HP 93 → 98, 63 → 66, 65 → 68; segitiga maks 131,7 rb. Typecheck dan lint lulus; still dirender ulang.
- Belum: tes HP.
- User menyetujui revisi staf kewalahan ("Sudah pas"). Plan tahap 5 masih menunggu persetujuan.

### 2026-11-02 (tahap 5, plan direvisi dari keyframe K3/K4 dan blockout)

- Acuan baru dari user: keyframe K3 dan K4 pc/hp (`refs/keyframes/`) dan blockout kamera `refs/footage/blockout/K2.2 - K3 blockout v3.mp4`, dicatat di `refs/README.md`.
- Dibaca: dokumen tim beat 3–4 dan tabel beat (hlm. 5, 8–9, 15–17, 26), Master 11b, `refs/Properti/` (binder tebal, kertas lebar, map ungu), plan tahap 5 versi 1 Nov. Frame blockout diekstrak dengan ffmpeg ke scratchpad (label dan denah dipotong per 0,5 s).
- Temuan yang mengubah plan:
  - blockout: dolly lurus + pan kiri, orbit di belakang Bu Dewi ke bahu kanannya, berhenti 1 s di titik "K2.4" saat Heru meletakkan brosur, lalu tilt down 15° → 90° + push in di tinggi tetap 1,48 m sampai tampak atas; Heru membawa brosur dari pintu;
  - K3/K4 tampak atas: leaflet ±A4 (lanskap di pc, potret di hp) dan binder terbuka satu halaman, tangan kanan Heru (kiri atas, manset ungu-putih) dan tangan kanan Bu Dewi (kanan bawah); tanpa stand akrilik; pensil kuning dan pink di K4;
  - solver kamera tidak berguna untuk K3/K4 (bidang datar tanpa titik ruangan); tinggi kamera dihitung dari ukuran kertas di frame dan FOV (pc ±1,44 m dengan FOV 34°, dekat 1,48 m blockout).
- Riset singkat: `lookAt` tidak stabil saat menunduk 90° (pakai yaw/pitch atau quaternion langsung); `clip-path: polygon()` per frame untuk HTML yang tertutup objek WebGL (poligon kecil murah); ukuran target sentuh WCAG 2.2 (24 px AA, 44 px aman).
- Jawaban user: ikut blockout (Heru membawa brosur, stand dihapus); K3 → K4 truck kanan ke binder; copy HP di kertas; leaflet A4 lanskap di pc dan potret di hp; durasi K2.2 → K3 2,0 + jeda 1,2, K3 → K4 0,6 + jeda 1,5 (take 11,9 layar); tangan close-up; binder satu halaman; copy menghindari tangan + clip-path saat gerak.
- Plan tahap 5 versi 1 Nov diganti (bagian 5); baris tahap 5 di tabel tahapan dan catatan per tahap diperbarui. Kode `site/` tidak diubah.
- Belum: persetujuan plan oleh user; dokumen tim beat 3–4 perlu diperbarui oleh tim (catatan di plan); baris "Keyframe beat 3–16 belum ada" di bagian 2 dan risiko terkait sekarang hanya berlaku untuk beat 5a–16.

### 2026-11-02 (tahap 5, plan disetujui, langkah 1: ukur dan greybox)

- User menyetujui plan tahap 5 ("plan tahap 5 disetujui"); implementasi dimulai di sesi baru.
- Diukur di keyframe (skrip di scratchpad, ambang warna + cek mata):
  - K3 pc: kertas x 0,203–0,801, y 0,107–0,892 (rasio di layar 1,35:1, sedikit trapesium: kamera ±6° dari tegak lurus); strip ungu ±5% tinggi kertas dari tepi atas; tangan Heru x 0,15–0,34, y 0–0,22; tangan Bu Dewi x 0,69–0,94, y 0,73–1; binder tertutup x 0,94–1, y 0–0,54.
  - K3 hp: kertas x 0,053–0,949, y 0,145–0,848; tangan Heru (dengan manset) x 0,02–0,27, y 0–0,20; Bu Dewi x 0,76–1, y 0,78–1.
  - K4 pc: halaman x 0,316–0,655, y 0,07–0,916 (A4 potret); sampul x 0,306–0,701, y 0,043–0,952; tab x 0,651–0,676 (kuning y 0,08–0,24, toska 0,29–0,42, pink 0,44–0,60, lila 0,63–0,91); pensil kuning (0,17; 0,17)–(0,21; 0,74), pink (0,85; 0,13)–(0,81; 0,73).
  - K4 hp: halaman x 0,085–0,854, y 0,189–0,822; tab x 0,844–0,902.
  - Tinggi frame di kertas: K3 pc 26,8 cm, K3 hp 41,7 cm, K4 pc 35,1 cm, K4 hp 48,6 cm. Dengan FOV 34,2° (pc) dan 45° (hp): kamera 0,43 / 0,50 / 0,57 / 0,59 m di atas konter.
- Dibangun (greybox, tetap dipakai di langkah berikutnya):
  - `takes/home/timing.ts`: `K2.4`, `K3`, `K4`; K2.2 → K2.4 1,15, K2.4 → K3 0,85, jeda K3 1,2, K3 → K4 0,6, jeda K4 1,5. Take 11,9 layar.
  - `takes/home/counter.ts`: letak leaflet, binder dan pensil per langkah layout (`counterLayout`), kamera tampak atas dari ukuran keyframe (layar lebih sempit dari keyframe menjaga lebar, jadi kertas tidak terpotong di 375×812), jalur K2.2 → K3 (Catmull-Rom sentripetal melewati 8 titik dari blockout yang dipetakan ke ruangan situs, waktu dan sudut lewat kubik monoton supaya tidak overshoot, rig yaw/pitch Euler `YXZ`), truck K3 → K4. `data.ts`: `SolvedKey` untuk keyframe yang punya solve.
  - `sets/companyFront.ts`: `layoutParams` dipisah dari `build` dan `counterFrame(step)` (konter, Bu Dewi, lorong Nadia–Fajar, dinding) untuk kamera dan properti.
  - `sets/counterProps.ts`: leaflet dengan blok copy rencana, binder tertutup/terbuka dengan 4 ring dan 4 tab, pensil, tangan pengganti. `index.ts`: properti ditempatkan per layout, `cameraAt` menerima aspect layar.
- Temuan yang mengubah plan (ditanyakan di review):
  - Bu Dewi berdiri di lantai kasir (bahu ±1,55 m), jadi K2.4 di 1,48 m seperti blockout akan melihat punggungnya. K2.4 sekarang ±1,9 m di belakang kanan bahunya, lalu turun ke 1,44 m (pc) selama tilt + push (blockout: tinggi tetap).
  - Truck K3 → K4 pc 0,5 m (bukan 0,35): pensil K4 berada di antara leaflet dan binder, jadi dengan 0,35 pensil kuning terlihat di K3 padahal keyframe K3 kosong. Heru menggeser binder dari dekatnya ke tengah depan Bu Dewi.
  - Konter hp hanya 1,04 m dan mesin kasir masuk frame K3 hp; leaflet hp digeser 3 cm, truck hp 0,27 m, pensil hp di tepi depan konter di luar kedua frame.
  - Kertas putih hampir tidak terpisah dari permukaan konter (#fbf7f8 di bawah cahaya pagi hangat terlihat krem); keyframe: kertas putih di atas permukaan lila.
- Dicek: render K2.4, K3, K4 pc (1280×720) dan hp (450×800 dan 375×812) berdampingan dengan keyframe, urutan frame K2.2 → K3 pc berdampingan dengan blockout dan hp, Heru diganti posisi sementara di depan konter (gerak Heru di langkah 4); semua hanya di chat. Draw call pc K2.4 87, K3 47, K4 61; hp 67/45/56; segitiga maks 131 ribu (orbit). Tanpa error console. `typecheck`, `eslint` dan `prettier` untuk file yang diubah.
- Belum: review greybox oleh user; langkah 2–7.

### 2026-11-02 (tahap 5, langkah 2: set dan properti)

- User menyetujui greybox dengan ketiga rekomendasi ("Ya, lanjut langkah 2"): K2.4 ±1,9 m di belakang bahu kanan Bu Dewi lalu turun ke tinggi K3 selama tilt + push; truck K3 → K4 pc 0,5 m (hp 0,27 m) dengan Heru menggeser binder ke tengah; alas meja lila di bawah leaflet dan binder.
- `sets/companyFront.ts`: printer format besar (kabinet di kaki, unit cetak dengan slot dan cetakan keluar, gulungan kertas di atas) dan 3 bingkai oranye berisi cetakan putih di dinding kanan (dilihat dari pintu), dari Master 11b. Posisinya di depan meja Fajar ke arah pintu (`D4z + 3,0`): di 9:16 printer di sebelah meja Fajar sempat masuk tepi kanan K2 hp, jadi digeser sampai di luar frame K2 dan K2.2 pc/hp. Hanya material yang sudah dipakai ruangan, jadi tidak menambah draw call.
- `sets/counterProps.ts` (menggantikan greybox):
  - alas meja lila (#ddd0ea) dari batas frame K3 sampai K4, tidak sampai ke mesin kasir;
  - leaflet A4 satu material (kanvas putih + strip ungu 3 mm, 11 mm dari tepi atas), lanskap atau potret per layout;
  - binder: sampul belakang, punggung, tumpukan halaman krem dengan halaman atas yang naik 3 mm di dekat ring, 4 tab warna keyframe, batang ring dengan paku keling dan 4 ring baja, sampul depan berengsel di punggung. `setOpen` menutup atau melipat sampul ke bawah (animasi lipat di langkah 4);
  - pensil heksagonal kuning (dua ujung diraut) dan pink (penghapus + cincin logam), dibangun dari posisi ujung per layout;
  - bagian yang bergerak bersama digabung, bagian kecil berwarna lewat vertex color. Properti menambah ±6 draw call di K2 (versi pertama tanpa penggabungan menambah 32 dan K2 pc jadi 132).
  - Leaflet baru muncul di konter mulai K2.4 sampai Heru membawanya (langkah 4).
- `takes/home/counter.ts`: batas alas (`pad`) per layout.
- Bake AO ulang (printer dan bingkai mengubah dinding kanan dan lantai).
- Dicek: K2 dan K2.2 pc/hp dibanding still lama: selisih 0,05% piksel (aksi staf), printer tidak terlihat. Draw call pass utama pc K2 106 (sebelumnya 100), K2.2 76, K2.4 85, K3 44, K4 45; hp K2 104, K2.2 71, K2.4 66, K3 42, K4 45. Segitiga maks 138 ribu (K2). `typecheck`, `eslint`, `prettier` untuk file yang diubah. Render dikirim di chat.
- Belum: still K0–K2.2 belum dirender ulang (alas lila terlihat tipis di konter K2; dirender bersama still K3/K4 di langkah 6); warna kertas dan alas di tampak atas masih memakai cahaya pagi ruangan (preset close-up di langkah 4); di K4 hp keyframe kamera ±1 cm di kanan tengah halaman (ring terpotong di tepi kiri), sekarang kamera di tengah binder (disetel di langkah 4).

### 2026-11-03 (tahap 5, langkah 3: tangan close-up)

- User menyetujui langkah 2 ("Ya, lanjut langkah 3").
- `cast/closeHand.ts`: tangan kanan Heru dan Bu Dewi untuk tampak atas. Satu SDF (telapak dan pangkal telapak, 4 jari 3 ruas dengan buku jari, jempol 2 ruas, pergelangan) di-mesh `MarchingCubes` res 52 (hemat 36), sisi bawah yang menempel di meja dibuang. Kuku berupa elips pipih yang ditanam di ujung jari supaya tepinya tegas (warna per vertex di mesh MarchingCubes memberi tepi bergerigi). Lengan baju dari tabung: Heru jas ungu + manset kemeja putih, Bu Dewi tunik krem dengan pita motif oranye. Kulit, kuku dan lengan memakai vertex color, jadi satu tangan satu draw call. Pose `hold` (K3, ujung jari menekan sudut leaflet) dan `rest` (K4, bertumpu di konter). Proporsi jari disetel dari crop keyframe K3 pc: jari pendek dan gemuk (panjang ±3× lebar), rapat, kuku besar.
- `cast/vinyl.ts`: wrap lighting dipisah jadi `withWrap` (dipakai tangan); `vinylMaterial` tetap sama. `cast/sdf.ts`: `sdfGeometry(..., { merge: false })` untuk mesh yang toh dipakai tanpa indeks.
- `sets/counterProps.ts`: tangan pengganti dibuang; tangan close-up diserahkan dari chunk tokoh (`roster.buildCloseHands`, dibangun per mesh di antara jeda seperti tokoh), ujung jari tengah diletakkan di titik dari keyframe (relatif ke sudut leaflet di K3, ke binder di K4). Tampil hanya saat kamera menunduk lebih dari 60° (`HANDS_PITCH`); perubahan memicu gambar ulang bayangan. Di layout potret tangan diperkecil 0,7 karena keyframe hp menggambar tangan lebih kecil terhadap kertas daripada keyframe pc.
- Waktu bangun (Edge dengan GPU, dev): awalnya 140–170 ms per tangan (680–870 ms di CPU 4×), lebih lama dari potongan tokoh. Penyebab utama `mergeVertices` yang lalu dibatalkan `toNonIndexed`; ditambah jalan pintas SDF di atas tangan dan pemotongan per bagian. Sekarang 37–61 ms per tangan (175–252 ms di CPU 4×); total tokoh + tangan 0,66 s (2,4 s di CPU 4×), potongan terpanjang 61 ms (277 ms di CPU 4×, potongan tokoh).
- Anggaran: segitiga ±9–11 ribu per tangan (perkiraan plan 3–5 ribu); karena hanya tampil di tampak atas, K3 pc 76 ribu, K4 pc 76 ribu, hp 71–80 ribu. Draw call tidak berubah (K3 44, K4 45 pc; tangan menggantikan pengganti). Orbit tetap titik terberat (135,5 ribu).
- Dicek: K3/K4 pc dan K3 hp berdampingan dengan keyframe, crop tangan 1:1 (hanya di chat). `typecheck`, `eslint`, `prettier --check` untuk `world/`.
- Belum: tangan tokoh sendiri (IK) harus tiba di titik yang sama saat kamera melewati 60° supaya tidak meloncat (langkah 4); warna kulit masih di bawah cahaya pagi ruangan (preset close-up di langkah 4); pose transisi tangan (meletakkan, menggeser, membuka binder) di langkah 4.

### 2026-11-03 (tahap 5, langkah 4: gerak dan cahaya)

- User menyetujui langkah 3 ("Ya, lanjut langkah 4").
- `takes/home/counterCast.ts` (baru):
  - Heru punya jam beat 3 sendiri (seperti beat 1; mengejar scroll dengan pegas kritis, paling cepat 1,5× laju alami). Ia berjalan dari titik K2 lewat celah meja Bayu dan Nadia ke depan konter (`Walk`, langkah 0,42 m). Ia tiba di 1,0 layar beat 3, lalu meletakkan leaflet (1,1 s, mulai 0,25 s sebelum berhenti) sampai 1,3 layar; K2.4 jatuh di tengahnya, seperti blockout.
  - Leaflet dibawa di sisi kanan, dipegang di sudutnya dan menggantung dengan muka menghadap keluar-depan. Saat diletakkan, sudut itu berpindah melengkung ke sudut leaflet di konter dan orientasinya di-slerp ke datar; tangan kanan Heru mengikuti dengan IK (`walkPose` sekarang menerima `reachR`). Badan condong saat meletakkan, lalu sedikit tegak supaya kepalanya keluar dari tampak atas.
  - Bu Dewi: kepala naik saat Heru datang (0,55–0,85 layar), menunduk ke leaflet (1,0–1,3), tangan kanan meraih sudut terdekatnya (1,35–1,75), di beat 4 ke sebelah binder. Wajah berganti dari prihatin ke tertarik saat leaflet diletakkan (atlas dilukis ulang sekali). Tolehan ke Heru memudar selama beat 3.
- `sets/counterProps.ts`:
  - Leaflet mengikuti Heru.
  - Beat 4 dari scroll: Bu Dewi melepas (0–0,4), Heru menggeser leaflet keluar frame ke kiri (0,05–0,35), memindah tangan ke binder dan menariknya ke tengah (0,35–0,72), sampul terbuka (0,72–0,95), lalu tangan ke posisi bertumpu K4.
  - Sampul diayun 180° ke kiri di tepi atas punggung, lalu diselipkan ke bawah binder sambil turun (versi pertama memiringkan binder supaya sampul lewat di bawah, dan terlihat aneh).
  - Tangan close-up berpindah pose di tengah lintasan, dengan sedikit terangkat.
- Konflik keyframe: pensil kuning K4 berada tepat di tempat binder tertutup di K3. Binder K3 (pc) digeser sedikit ke kanan sampai bebas dari pensil, jadi strip binder di tepi kanan K3 pc sekarang di luar frame. Pensil hp dipindah 1,5 cm ke tepi depan.
- `core/light.ts`: preset close-up (langit lavender putih, tanah lila muda, matahari lebih lemah dan netral, lingkungan lebih terang), di-blend dari cahaya ruangan saat kamera menunduk 35° → 75°; lampu gantung meredup bersamanya.
- `index.ts`:
  - jam Heru beat 3;
  - pose Bu Dewi dari scroll, juga di still dan di tampak atas;
  - loop ambient ruangan berhenti di tampak atas;
  - di tampak atas lengan bawah kanan Heru dan Bu Dewi dilipat (skala tulang ±0) ke dalam lengan baju tangan close-up. Lipatan diputuskan sebelum pose; bug pertama: IK sempat dihitung dengan lengan terlipat dan tidak diulang, sehingga tangan Heru tidak memegang leaflet.
- `takes/home/heru.ts`: `walkTime`, `walked`, `heruK2Spot` diekspor. `sets/companyFront.ts`: `counterFrame` mendapat `gapX/gapZ`.
- Dicek:
  - urutan frame K2.2 → K3 pc berdampingan dengan blockout, dan hp;
  - beat 4 pc dalam 9 langkah; K3/K4 pc dan hp dengan cahaya close-up berdampingan dengan keyframe (hanya di chat);
  - kaki Heru yang menapak bergeser ≤ 1,5 mm (pc) dan 2,3 mm (hp), maju dan mundur, di 300 posisi scroll;
  - draw call pass utama pc K2.4 86, K3 42, K4 45, maks di orbit 90; hp 67/42/45; segitiga maks 137 ribu;
  - tanpa error console; `typecheck`, `lint`.
  - `format:check` gagal hanya di `components/home/stills.json` (tidak diubah sesi ini; dibuat ulang bersama still di langkah 6).
- Belum: copy HTML (langkah 5); kamera K4 hp tidak digeser (tengah halaman keyframe hp dan pc sama-sama ±1 cm dari tengah binder); tes FPS dan HP.

### 2026-11-04 (plan ulang halaman Solusi)

- Permintaan user: plan ulang halaman Solusi dari Solusi v1 (artefak `AZX3Jy8e9Bmmdnu9tLL8Jb` dan tiga dokumen terlampir); kasir memakai Heru 3D dengan baju berbeda.
- Disalin dari Downloads: `docs/SOLUSI-V1-LOGIKA.md`, `docs/SOLUSI-V1-VISUAL.md`, `docs/SOLUSI-V1-COPY.md`, `prototype/solusi-etalase-v1.html`. Isi artefak sama dengan file HTML (artefak hanya menambah pembungkus runtime).
- Temuan: dokumen v1 merujuk SOLUSI-SPEC dan kode Solusi (`components/solusi/`, `content/solusi/`, `world/sets/toko.ts`) yang tidak ada di repo ini; messages hanya punya `pages.solutions.title`. Raka di v1 ±2,7 m dengan kepala 0,54 m, jadi Heru 1,8 m perlu diskalakan ±1,77 di toko. Kartu masalah tanpa tombol tidak lulus WCAG 2.2 AA (2.5.7).
- Riset: satu canvas + scissor (manual three.js), biaya `getBoundingClientRect` per frame, WCAG 2.5.7/2.5.1, `<dialog>` native, JetBrains Mono lewat `next/font/google`, `node:test` dengan type stripping di Node 24.
- Ditulis `PLAN-SOLUSI.md` (draf); baris tahap 12–13, keputusan Solusi dan bagian "Tahap 12 dan 13" di plan ini sekarang merujuk ke sana. Kode `site/` tidak diubah.
- Jawaban user (dicatat di `PLAN-SOLUSI.md` 9): bangun dari nol tanpa SOLUSI-SPEC; Solusi setelah Home tahap 11; kasir Heru berkaos putih lengan pendek, celemek ungu tepi cyan, kerah cyan, papan nama polos, struk "Kasir: Heru"; nama platform boleh di halaman Solusi; pop up kontak hanya di Solusi; analytics per kanal; penanda kartu jadi tombol; hasil Cari tanpa WebGL berupa daftar HTML; JetBrains Mono; draf EN oleh Claude; selisih v1 lainnya ikut v1.
- User menyetujui plan Solusi ("Setuju").
- Belum: riset dan cek ulang plan saat Solusi dimulai (setelah tahap 11). Commit dokumen v1 dan plan menunggu permintaan user.

### 2026-11-06 (tahap 5, revisi langkah 4: leaflet muncul di konter)

- Masukan user: Heru tidak perlu terlihat menenteng leaflet; leaflet cukup dikeluarkan dari bawah saat ia sudah sampai di meja.
- `takes/home/counterCast.ts`:
  - Heru berjalan dengan tangan kosong (lengan berayun biasa);
  - begitu berhenti (1,0 layar beat 3), tangannya turun ke bawah tepi konter dan leaflet naik dari sana, berdiri di tepi dekatnya, tepat di depan konter, tersembunyi oleh daun konter dari sisi Bu Dewi;
  - leaflet lalu rebah ke depan di atas tepi konter (rotasi di tepi depan) dan digeser ke tempatnya (1,3 layar), jari Heru tetap di sudutnya;
  - lama gerak 1,3 s, mulai tepat saat ia berhenti;
  - leaflet tidak ada sebelum itu;
  - siku kanan diarahkan keluar ke samping setinggi bahu: di konter 9:16 (setinggi dada) siku yang jatuh membuat tangan terlihat seperti di dagu.
- K3 tidak berubah (posisi akhir leaflet dan tangan sama).
- Dicek: urutan frame 0,9–1,45 layar beat 3, pc dan hp (hanya di chat); `typecheck`, `lint`.

### 2026-11-06 (tahap 5, revisi langkah 4: binder tidak terbuka secepat scroll)

- Masukan user: binder terbuka sangat cepat saat di-scroll.
- Penyebab: fase buka (0,72–0,95 dari K3 → K4) hanya ±0,14 layar dan mengikuti scroll langsung; dengan scroll cepat sampul terbuka dalam ±0,15 s.
- `takes/home/counterCast.ts`:
  - beat 4 mendapat jam sendiri, seperti jalan Heru: scroll menentukan tujuan, dunia mengejar paling cepat 1,5× laju alami dan bisa diputar mundur;
  - `B4_SECONDS` 5,5 s pada laju alami, dengan fase `B4_PHASES`: lepas (Bu Dewi), geser leaflet, tangan ke binder, tarik 0,42–0,58, buka 0,58–0,92, tangan bertumpu.
- `sets/counterProps.ts`, `index.ts`: semua gerak beat 4 (leaflet, binder, sampul, tangan close-up, tangan Bu Dewi) memakai jam itu; kamera tetap mengikuti scroll.
- Dicek: scroll langsung dari jeda K3 ke jeda K4 (Edge dengan GPU), sampul terbuka ±1,4 s (sebelumnya ±0,15 s), urutan selesai ±3,8 s setelah lompatan; video dikirim di chat. `typecheck`, `lint`, `prettier --check world`.

### 2026-11-06 (tahap 5, langkah 5: copy desktop dan HP)

- User menyetujui revisi beat 4 dan meminta lanjut ke langkah 5.
- Komponen (`components/home/props/`):
  - `Leaflet.tsx` (server): H2 "Empat cara kami membantu usaha Anda" + 4 layanan (judul, isi, label "E-course segera hadir");
  - `Binder.tsx` (client): H2, intro, contoh tab aktif, tombol Konsultasi gratis + catatan, dan 4 tab industri ARIA (`tablist` vertikal, klik/ketuk, panah, Home, End, fokus ikut). Tiap tombol tab berada di atas tab 3D-nya, dengan nama industri berdiri di tab. Area sentuh diperluas ke luar tepi halaman sampai ≥ 44 px.
  - Dirender di server lewat `HomeStage` → `HomeTake` (`copy`); H2 dan tab ada di HTML prerender ID dan EN.
- World:
  - `core/anchors.ts` `rectAnchorFrom`;
  - `sets/counterProps.ts` `copyAnchors` (wajah leaflet dan halaman binder + strip tab, dari transform mesh tiap frame, jadi copy ikut leaflet yang digeser), `holdAnchors`, dan `fade`: copy leaflet masuk saat kamera tegak 72° → 86° setelah tangan diam, pergi saat leaflet digeser; copy binder masuk setelah sampul terlipat dan tangan bertumpu;
  - `sets/binderLayout.ts` (angka halaman, tab dan area copy tanpa three, dipakai world dan HTML);
  - `index.ts`: `FrameInfo.fade` dan `sizes` (ukuran kotak = ukuran di layar saat jeda, diukur dengan kamera jeda; teks digambar ±1:1 di jeda, jadi tajam).
- `placeHero.ts` `placeAnchors`: elemen `data-fade` diberi ukuran dari world, opacity, `data-shape` (lanskap/potret), dan disembunyikan (`visibility: hidden`, tidak bisa di-tab) saat tidak tampil.
- `stage.css`:
  - versi tumpuk sederhana (section biasa; dirapikan di langkah 6);
  - film: tata letak dalam unit kontainer (`cqw`/`cqh`); leaflet 4 kolom di lanskap dan bertumpuk di potret, keduanya di luar jari Heru (kiri atas) dan Bu Dewi (kanan bawah);
  - halaman binder dengan kolom tab; di halaman sempit (< 300 px, HP) contoh digeser satu per layar dengan scroll-snap.
- Bar header mengambang menutupi judul binder di K4: `counter.ts` `setSafeTop` membuat tampak atas sedikit lebih lebar dan bergeser supaya kertas berada di bawah header (`WorldOptions.safeTop`, dari `HomeTake`). K4 sekarang dibingkai pada halaman (setebal binder di atas konter), seperti keyframe.
- Tangan close-up dan lipatan lengan sekarang per tokoh: tangan Bu Dewi muncul begitu tangannya di sudut (1,75 layar), tidak menunggu leaflet Heru. Di HP sebelumnya lengan aslinya sempat terlihat dari atas.
- Clip-path di bawah jari tidak dipasang: tata letak menghindari jari saat jeda, copy leaflet memudar sebelum tangan Heru pindah ke binder, dan copy binder baru masuk setelah kedua tangan diam. Tidak ada saat ketika tangan melintas di atas teks.
- Dicek:
  - jeda K3/K4 di 1280×720, 375×812 dan 360×640, ID dan EN (hanya di chat);
  - urutan masuk/keluar copy dengan scroll sungguhan di Edge dengan GPU;
  - tab: klik mouse, ketuk di area sentuh di luar tepi halaman (HP), ArrowDown/End/Home dengan fokus ikut;
  - tanpa error console;
  - `typecheck`, `lint`, `format:check` (lulus; `stills.json` ikut dirapikan prettier), `build` (semua halaman statis).
- Belum: langkah 6 (`#layanan` ke K3, versi tumpuk, still K3/K4, fallback).

### 2026-11-06 (tahap 5, revisi langkah 5: leaflet lebih hidup)

- Masukan user: leaflet terlalu hambar (kertas putih dengan teks saja, bagian bawah kosong di pc).
- `props/Leaflet.tsx`: kicker "Layanan" di atas H2 (pesan `nav.services`), tiap layanan dapat ikon garis (SVG inline, `aria-hidden`) dan nomor 01–04.
- `stage.css`:
  - tiap layanan punya warna brand sendiri (ungu, cyan, violet, navy) sebagai aksen dan tint;
  - pc: 4 kartu bertint yang berakhir di atas jari Bu Dewi;
  - HP potret: baris dengan ikon di samping judul dan garis pemisah, tanpa isi kartu (kolomnya terlalu pendek untuk padding, dan isi kartu akan menutupi jari Bu Dewi);
  - `@container (max-height: 440px)` merapatkan baris di 360×640;
  - versi tumpuk ikut memakai kartu yang sama.
- `sets/counterProps.ts`: logo Kreatekno dicetak di tekstur kertas setelah gambarnya termuat. Di lanskap di kaki leaflet dengan garis tipis; di potret di kanan atas, sebaris dengan kicker. Jadi leaflet tidak kosong saat naik dan digeser.
- Dicek:
  - K3 pc 1440×810, HP 375×812 dan 360×640 (ID), pc dan HP (EN), dengan gambar dikirim di chat;
  - copy tetap di dalam kertas dan di luar jari;
  - versi tumpuk (reduced motion);
  - `typecheck`, `lint`, `format:check` lulus.
- Belum: langkah 6. Still K3 nanti dirender dengan cetakan baru.

### 2026-11-06 (tahap 5, langkah 6: halaman, versi tumpuk, still K3/K4, fallback)

- **`#layanan`:** penanda lompat `.take-mark`, anak `.take` di luar panggung.
  - Di film, penanda duduk di posisi scroll tengah jeda K3 (`--at` × 100lvh dari `keyP("K3")`), jadi menu "Layanan" mendarat di leaflet dengan copy sudah masuk.
  - Section placeholder "Layanan" di `page.tsx` dihapus. "Cara kerja" tetap.
- **Lompatan scroll:** `HomeTake` memotong (`world.jump`) kalau scroll berpindah lebih dari 2 layar sekaligus (tautan lompat, tombol End, scrollbar). Dengan begitu kamera tidak terbang melewati seluruh take, dan jam Heru serta beat 4 tidak mengejar beberapa detik.
- **Still:**
  - `tools/render/stills.mjs` dan `lib.mjs` sekarang merender K0–K4 pc/hp, termasuk K0–K2.2 ulang yang kini menampilkan alas lila di konter;
  - posisi leaflet di K3 dan halaman binder di K4 dicatat di `stills.json`;
  - di K0 hanya anchor billboard yang dicatat;
  - ukuran K3/K4: pc 15,0 dan 18,0 KB, hp 9,7 dan 7,1 KB;
  - teks alt `home.stage.k3` dan `k4` (ID/EN) ditambah.
- **Fallback tanpa WebGL:**
  - still berganti ke K3 di 8,2–8,6 layar dan ke K4 di 9,85–10,3 layar;
  - copy leaflet dan halaman binder ditempatkan di still dengan homografi `quadMatrix3d` (`placeHero.ts`, tanpa three.js), ukurannya dari quad di layar, memudar mengikuti scroll.
- **Versi tumpuk (reduced motion, tanpa JS):**
  - `.take` menjadi grid dan `.take-stage` `display: contents`, sehingga urutannya: K2.2, `#layanan`, still K3, kartu layanan, still K4, tab industri, halaman binder;
  - tab di atas halaman: aturan flex pindah ke `.binder-in`, karena sebelumnya ada di kotak luar dan tidak berlaku.
- **Dicek dengan Edge (GPU):**
  - menu "Layanan" di pc dan hash di HP mendarat di K3 dengan copy penuh;
  - fallback tanpa WebGL di K3/K4, pc dan HP;
  - versi tumpuk pc dan HP dengan `#layanan` di bawah header;
  - tanpa error console.
- `tools/render/shots.mjs compare` melewati K3/K4, karena prototype k0-k2 tidak punya keduanya.
- **Belum:** langkah 7 (cek akhir dan review tahap).

### 2026-11-06 (tahap 5: scroll lebih mulus)

- **Masukan user:** gerakan scroll masih patah-patah.
- **Cara ukur:** skrip sementara (Playwright, Edge dengan GPU) men-scroll seluruh take 1.500 px/detik di build produksi, sambil merekam jarak antar frame, long animation frame dan profil CPU. Playwright memakai GPU Intel UHD, bukan RTX, jadi angkanya mewakili laptop tanpa kartu grafis atau browser yang berjalan di iGPU. Skrip dihapus setelah selesai.
- **Penyebab:**
  1. Shader dikompilasi saat objek pertama kali tampil, sehingga scroll macet 0,2–1,5 detik di crane down (1,5 layar), di whip ke K2.2 (5,7 layar) dan di beat 3–4. Situs belum punya pemanasan shader.
  2. Shadow map (109 caster, 193 ribu segitiga, seluruh jalan dan ruangan) digambar ulang di setiap frame scroll. Pemicunya: kunci pose Bu Dewi di luar ruangan dan di tampak atas memakai posisi scroll, jadi ia dipose ulang tiap frame padahal pose-nya tetap.
  3. Di GPU Intel frame tertahan oleh sampling bayangan 2048: dengan bayangan 1024 median turun dari 16,7 ke 11,3 ms.
- **Perubahan:**
  - `world/index.ts` dan `core/whipBlur.ts`, pemanasan:
    - semua tekstur di-upload dan semua shader dikompilasi di latar (`compileAsync`, KHR_parallel_shader_compile) sebelum world crossfade, sementara still K0 tetap tampil;
    - termasuk properti tersembunyi dan varian render target untuk blur whip;
    - diulang setelah tokoh selesai dibangun dan saat ruangan dibangun ulang;
    - diakhiri satu frame yang menggambar semuanya sekali ke scissor 1 px (layar dan target whip, plus bayangan), karena ANGLE D3D11 baru menyusun executable-nya di draw pertama;
    - di produksi `renderer.debug.checkShaderErrors` dimatikan.
  - Kunci pose Bu Dewi memakai isi pose (JSON), bukan posisi scroll.
  - Pembaruan bayangan maksimal 30× per detik di semua perangkat (sebelumnya hanya HP), termasuk dari properti beat 3–4.
  - Tangga kualitas menggantikan penurun dpr lama. Kalau 12 dari 60 frame terakhir meleset dari refresh layar saat kamera bergerak (setelah tokoh selesai dibangun):
    - bayangan turun ke 1024;
    - lalu dpr turun 0,25 sampai 1;
    - tidak pernah naik lagi;
    - still dan shot review tetap kualitas penuh.
  - `placeHero.ts`: `placeAnchors` memakai satu objek `matchMedia`.
- **Hasil di build produksi (scroll wheel, pc 1440×810):**

  |                  | Sebelum        | Sesudah  |
  | ---------------- | -------------- | -------- |
  | Median frame     | 27,8 ms        | 16,7 ms  |
  | p99              | 100 ms         | 28–33 ms |
  | Frame terpanjang | 1.028–1.455 ms | 55–94 ms |
  | Frame > 25 ms    | 54–68%         | 2–8%     |

  Profil tidak lagi menunjukkan kompilasi saat scroll; jumlah shadow pass turun dari 305 menjadi 151 per scroll penuh, dan nol di 0–2,5 layar. HP 375×812 dengan CPU 4× lebih lambat: median 16,6 ms, frame > 25 ms 2,6%.

- **Dicek:** K2, K2.2, K3, K4 pc dan HP tampil sama, tanpa error console; `typecheck`, `lint`, `format:check`, `build` lulus.
- **Belum:**
  - tes di HP Android sungguhan;
  - wajah Bu Dewi yang dilukis ulang di awal beat 3 (atlas kanvas, ±40 ms sekali);
  - lampu gantung (3 point light) mahal per piksel di iGPU; kandidat untuk tahap 11 kalau HP murah masih berat.

### 2026-11-07 (tahap 5, langkah 7: cek akhir)

- **K3/K4 berdampingan dengan keyframe pc dan HP** (hanya di chat). Komposisinya sesuai. Selisih yang sudah diketahui:
  - tampak atas sedikit lebih lebar dan turun di bawah header (langkah 5);
  - binder tidak tampak di tepi kanan K3 pc (letaknya dipilih di langkah 2 supaya pensil kuning tidak masuk frame K3);
  - kertas dan alas sedikit lebih gelap dari keyframe;
  - K4 HP memperlihatkan binder utuh (keyframe memotong ring di kiri).
- **K2.2 → K3 dibandingkan dengan blockout v3** di 8 titik jalur (0–8 s): dolly di lorong, orbit ke bahu kanan Bu Dewi, jeda K2.4 saat Heru meletakkan leaflet, tilt dan push ke tampak atas. Gambar hanya di chat.
- **Scroll maju lalu mundur, pc dan HP:** copy leaflet tampak di K3, copy binder di K4. Saat kembali ke K3 binder tertutup lagi, dan saat kembali ke K2 leaflet hilang serta Heru dan Bu Dewi kembali ke pose K2.
- **Teks:** di jeda K3/K4 transform copy berskala 1,000 tanpa perspektif (kotak = ukuran di layar), jadi teks digambar 1:1.
- **Tab:** klik (pc), ketuk (HP), End dan ArrowDown dengan fokus ikut; area sentuh 44 px.
- **Anggaran:**
  - pass utama pc K2.4 86 draw call / 135,5 ribu segitiga, K3 45 / 77,0 ribu, K4 46 / 76,1 ribu;
  - HP 74 / 121,0 ribu, 42 / 70,8 ribu, 45 / 79,8 ribu;
  - chunk world 26,3 KB gzip, chunk tokoh 27,0 KB gzip (batas 120 KB), three 82,3 + 67,7 KB gzip.
- **Bug yang ketemu dan diperbaiki:**
  - Frame pemanasan menunggu kamera diam, padahal di mode shot kamera dikunci ke keyframe dan scroll halaman 0, jadi still dan shot tidak pernah siap. Sekarang shot dianggap diam. Ditambah batas 1,5 s supaya pengunjung yang terus men-scroll saat loading tidak menahan world.
  - Tangan close-up ditambahkan dalam keadaan terlihat dan baru disembunyikan saat kunci properti berubah. Di jeda yang diam keempatnya tetap digambar (K2.4 sempat 90 draw call / 183 ribu segitiga). Sekarang tersembunyi sampai update berikutnya menempatkannya.
- **Dicek:** console tanpa error, `format:check`, `typecheck`, `lint`, `build` lulus.
- **Belum:** tes di HP Android sungguhan.
- **Review:** user menyetujui tahap 5 ("Disetujui", 7 Nov). Belum di-commit.

### 2026-11-07 (tahap 6 riset dan plan)

- Acuan baru dari user: 8 video 16:9 di `refs/footage/tahap6/` (dipindah dari Downloads oleh sesi induk). Belum ada versi 9:16.
- Dibaca: `CLAUDE.md`, `PLAN.md`, `HANDOFF.md`, `docs/STORY-STAGE.md`, dokumen tim beat 4–5b dan copy customer journey (hlm. 9–10, 19–20, tabel beat), Master 1, 2, 3–6, 7 dan 8, `sets/street.ts`, `takes/home/timing.ts`, `data.json`, messages `home.journey`.
- Frame tiap video diekstrak dengan ffmpeg ke scratchpad (lembar 12 frame per video, frame awal dan akhir, lebih rapat di K4 → K4.1, K4.1 → K4.2 dan K5a.5 → K5a.6). Kecepatan truck diukur dengan korelasi fase antar frame.
- Temuan:
  - tujuh nama file berarti "akhir - awal", hanya `k5a.5 - k5a.6` "awal - akhir"; urutan kontinu K4 → K4.1 → K4.2 → K5a.1 → … → K5a.6 dicek dari selisih frame akhir dan awal;
  - kamera keluar sendiri dulu (K4.2), Heru dan Bu Dewi menyusul (K5a.1); anggukan Bu Dewi di K4.1;
  - truck rata ±0,3 lebar frame per detik dari K5a.2 sampai K5a.5, tiap keyframe membingkai dua panel; berhenti di K4.1, K4.2, K5a.1 dan K5a.6;
  - deret ruko sama dengan Master 7; ±60 m dari COMPANY ke pintu Kreatekno, jadi tokoh di video berjalan ±4 m/s;
  - K5a.6 setara K5 dokumen tim, tapi panel CTA elektronik sudah hampir keluar frame;
  - cahaya luar lebih terang dan netral dari K1;
  - di video K4 ada 4 alat tulis dan tanpa tangan; di K5a.3 → K5a.4 kedua tokoh saling menembus.
- Riset singkat: penggabungan geometri per klaster supaya frustum culling tetap jalan; tempo scrollytelling dikendalikan pembaca, teks yang bergerak perlu ritme baca; interpolasi dolly zoom lewat tinggi frustum, bukan FOV langsung.
- Jawaban user: hanyut pelan di K5a.2–K5a.5, ±8 layar, HP satu panel per jeda, Heru menyalip menjelang Kreatekno, cahaya pagi menjelang siang, jeda pendek di K4.1 dan K5a.1, copy panel selalu terlihat, pintu COMPANY menutup sendiri seperti video (4 alat tulis dan tangan tetap ikut tahap 5), langkah campuran (dari jarak sampai ±1,8 m/s, di atasnya kaki sedikit meluncur).
- Catatan: rincian durasi di pilihan "±8 layar" yang ditanyakan ternyata berjumlah 9,5 layar; plan memakai potongan yang lebih pendek supaya total 8,0 (take ±19,9 layar), disetel saat review greybox.
- Plan tahap 6 ditulis (bagian 5); baris tahap 6 dan catatan per tahap diperbarui; `refs/README.md` mencatat arah video. Kode `site/` tidak diubah, tidak ada commit.
- Belum: persetujuan plan oleh user; dokumen tim perlu diperbarui (catatan di plan); versi 9:16 beat 5a–5b dari tim.

### 2026-11-07 (tahap 6, plan disetujui, langkah 1: ukur dan greybox)

- User menyetujui plan tahap 6 di sesi induk sebelum plan selesai: "setelah ada hasilnya langsung jalankan sesi baru untuk implementasi". Implementasi dimulai di sesi baru.
- Diukur di frame akhir video (skrip di scratchpad; titik hilang sambungan paving, skala pintu 2,03 × 2,2 m dan ruko 7 m, kedalaman dari kerb). Bangunan di video adalah komposisi AI yang proporsinya tidak sama dengan situs (COMPANY lebih sempit, pintu lebih lebar), jadi set situs tetap dan hanya kamera yang dicari, seperti solve K2.1/K2.2:
  - K4.2: frontal, x +0,62, tinggi 1,40 m, 5,8 m dari fasad, FOV vertikal 43,6°, menengadah 1°. Bukan lensa panjang seperti dugaan plan: FOV hampir sama dengan ruangan, jadi tidak perlu interpolasi tinggi frustum;
  - K5a.1: x 3,82, tinggi 3,27, jarak 10,9, FOV 43,9°;
  - truck: tinggi 3,63, jarak 12,7, FOV 40,3°, datar; pusat frame K5a.2–K5a.5 di batas ruko buah/laundry, sepatu/warteg, kosmetik/warnet, warung/elektronik (tiap keyframe maju 2 ruko = 14,1 m), K5a.6 di 0,42 lebar Kreatekno;
  - K4.1 (tidak ada titik ruangan yang cocok): pc 1,8 m di belakang Heru dan 1,2 m di kirinya, tinggi 2,1, FOV 30°; Heru berdiri tepat di depan Bu Dewi, jadi kamera harus menyamping supaya kepalanya tidak menutupi Bu Dewi;
  - Kreatekno ±12,4 m (1,75 ruko), pintu di 0,52 lebarnya; pintu Kreatekno ±63 m dari pintu COMPANY.
- Dibangun (greybox, tetap dipakai di langkah berikutnya):
  - `takes/home/timing.ts`: `K4.1`, `K4.2`, `K5a.1`–`K5a.6` dan segmen sesuai plan (8,0 layar). Take 11,9 → 19,9 layar.
  - `sets/rowLayout.ts` (angka tanpa three, dipakai world dan halaman nanti): 8 ruko 7 m (warna dari video), panel 5,2 × 2,06 m di y 5,25, bukaan toko 4,9 × 2,75 m, Kreatekno, ruko ujung.
  - `sets/row.ts`: greybox deret ruko (satu grup per ruko, digabung per material), panel dengan rencana copy digambar di kanvas, Kreatekno (kaca ungu, pita nama, plakat, lampu, pintu), ruko ujung, trotoar, kerb dan jalan sampai x ±101. Ruko buah dan laundry dipindah dari `sets/street.ts` ke sini (K0/K1 dicek sama).
  - `takes/home/outside.ts`: kamera beat 5 (naik + putar 180° menunduk, lalu tilt ke belakang Heru; mundur lewat celah meja dan pintu, berhenti sesaat di K4.2 lalu dolly out; truck dengan Hermite: dari diam, hanyut 2,5 m di tiap jeda pc ≈ 18% laju truck, melambat ke K5a.6). HP: tiap jeda dibagi panel kiri, geser 0,16 layar, panel kanan; warnet dan warung dilewati. FOV jalan dilebarkan di layar lebih sempit dari 9:16 supaya lebar panel tetap (`fitFov`). Posisi tokoh sementara: keluar pintu setelah K4.2, lalu ikut kamera dengan offset dari frame video.
  - `world/index.ts`: deret ruko, Heru dan Bu Dewi di jalan (`walkPose` dari jarak, sementara), aksi ruangan berhenti di jalan, awan mendung staf yang dekat kamera disembunyikan saat kamera mundur di atas meja. `core/light.ts` `follow`: kotak bayangan matahari ikut x kamera (dibulatkan per meter).
- Dicek (hanya di chat): keyframe K4.1–K5a.6 pc berdampingan dengan frame akhir video; urutan 5 frame per gerak untuk 8 video, pc dan HP 375×812; K0/K1 pc dan HP sama dengan still. Teks langkah di panel HP muat: panel 303 × 120 px di 360×640 (316 × 125 di 375×812), isi terpanjang (langkah 1/2 ID) butuh 95 px dengan judul 16 px dan isi 13 px, jadi panel HP tidak perlu dibuat lebih tinggi.
- Anggaran (pass utama): K4.1 64 draw call / 64,5 rb segitiga; K4.2 121 / 143 rb; K5a.1 134 / 149 rb; K5a.2 118 / 126 rb; K5a.3–K5a.6 28–45 / 27–34 rb (HP K5a.2–K5a.6 16–49). K4.2 sampai K5a.2 melewati batas 120 karena ruangan COMPANY dan tokohnya ikut digambar di balik fasad. Rencana langkah 2: sembunyikan ruangan saat kamera di luar dan pintu tertutup, lepas set setelah K5a.2 seperti plan.
- Temuan yang perlu diputuskan di review: kecepatan jalan tokoh (±13,6 m per layar scroll, jadi di scroll wajar 1 layar per 2 detik ±7 m/s); bayangan diagonal penghalang K1 jatuh ke ruko; K4.1 HP kamera di kanan Heru (lampu gantung tepat di antara Heru dan Bu Dewi di ruangan 9:16).
- `typecheck`, `eslint world`, `prettier` untuk file yang diubah lulus; console tanpa error.
- Belum: review greybox oleh user; langkah 2–5. Pintu COMPANY masih terbuka (langkah 3), cahaya luar masih pagi K1.

### 2026-11-07 (tahap 6, langkah 2: set)

- User menyetujui greybox dengan rekomendasinya ("Ya, lanjut langkah 2"):
  - ruangan COMPANY disembunyikan saat kamera di luar (beat 5), lalu dilepas setelah K5a.2;
  - penghalang bayangan diagonal K1 dibatasi ke sekitar COMPANY bersama preset cahaya luar (langkah 3);
  - langkah tokoh: irama dan panjang langkah dari jarak tempuh sampai jalan cepat ±2,5 m/s (bukan 1,8), di atasnya kaki boleh meluncur.
- Dibangun:
  - `sets/shop.ts` (bundle utama): satu ruko detail: dinding depan berbentuk dengan bukaan (material sendiri untuk peta AO), pilar dengan alas dan kepala, lis atas, pita lantai, kap di atas bukaan, panel putih berbingkai, pintu lipat putih di kedua sisi bukaan, ruang toko sedalam 1,9 m (lantai AO, dinding belakang, plafon dengan lampu strip) dan barang dari video: peti buah bertingkat dengan pisang, rak baju lipat + gantungan + mesin cuci, rak sepatu, etalase lauk + bangku, rak kosmetik + meja, meja PC + kursi, rak jajanan + renceng, rak elektronik. Barang dan isi toko satu mesh warna per vertex (`Tint`). ±6 draw call per ruko, di-cull per ruko. Ruko buah dan laundry dibangun bersama jalan (terlihat sejak K0/K1).
  - `sets/row.ts` (chunk sendiri, 2,6 KB gzip, dimuat 1,5 layar sebelum K4.1, atau langsung untuk still/shot/bake): ruko sepatu sampai elektronik, kantor Kreatekno (fasad ungu, jendela panjang lantai 2 berbingkai dengan pilaster tengah, pita nama dengan tulisan KREATEKNO memakai font display situs, etalase kaca dengan pintu dua daun yang daun kanannya berengsel untuk langkah 3, dinding dengan plakat kayu kosong untuk beat 9b dan lampu kuningan, lobi terang samar di balik kaca), ruko ujung (balkon dengan pagar, rolling door), trotoar per ruko (bidang AO, ubin selaras dengan trotoar jalan), kerb, jalan dan marka sampai x ±101.
  - `sets/street.ts`: pola ubin trotoar diekspor (`drawPaveTiles`), latar ruang depan di balik pintu (tampil saat ruangan tidak digambar).
  - `world/index.ts`: ruangan, properti konter, staf, awan mendung dan HP Sinta tidak digambar saat kamera di luar di beat 5 (Heru dan Bu Dewi tampil lagi begitu keluar); ruangan dilepas mulai jeda K5a.2 dan dibangun ulang saat scroll kembali sebelum K5a.1.
  - `core/light.ts` `follow`: kotak bayangan matahari digeser di bidang cahaya per 28 texel (±1 m, sama untuk peta 1024 dan 2048), jadi grid texel tidak bergeser di set statis dan peta digambar ulang sekitar sekali per meter.
  - `tools/render/bake-ao.mjs`: peta `row-*` di-bake bersama langkah 0. Bake ulang langkah 0: 33 peta (26 baru untuk deret ruko, 98 KB) dalam 12,7 s; `ext-pave` ikut berubah sedikit di depan ruko buah.
- Dicek (hanya di chat): K5a.1–K5a.6 pc berdampingan dengan video dan HP 375×812 dengan AO; K1 pc dan HP sama dengan still yang ada; scroll lompat ke K5a.3 lalu kembali ke K4.1: ruangan dibangun ulang, staf tampil lagi.
- Anggaran (pass utama, pc / HP): K1 119 draw call · 146 rb segitiga / 118 · 144 rb (sebelumnya 118 · 141 rb); K4.2 35 · 62 rb; K5a.1 47 · 83 rb / 37 · 74 rb; K5a.2 42 · 98 rb; K5a.3–K5a.6 34–42 · 30–63 rb; HP K5a.2–K5a.6 19–27 · 12–53 rb. Chunk world 13,5 KB gzip, chunk tokoh 27,6 KB, chunk deret ruko 2,6 KB.
- `typecheck`, `lint`, `format:check`, `build` lulus; console tanpa error.
- Belum: pintu COMPANY menutup, pintu Kreatekno dibuka Heru, cahaya luar baru dan pembatasan penghalang bayangan K1 (diagonal masih jatuh ke ruko), gerak tokoh (langkah 3); copy panel (langkah 4).

### 2026-11-07 (tahap 6, revisi ritme beat 5b, langkah 3: gerak dan cahaya)

- Permintaan user setelah review set: kamera berhenti di setiap ruko sementara tokoh tetap berjalan dengan kecepatan normal; tokoh tidak perlu selalu di tengah frame. Jawaban user atas dua pertanyaan:
  - kamera pc berhenti diam di tiap keyframe K5a.2–K5a.5 (tetap dua ruko per frame seperti video; HP tetap satu panel per jeda, juga berhenti diam). Hanyut pelan di jeda dihapus; panjang take tetap;
  - Heru dan Bu Dewi berjalan dengan jam sendiri begitu keluar pintu (±1,3 m/s, ±48 detik sampai Kreatekno), tidak menunggu scroll. Kalau scroll lebih cepat dari mereka, mereka tertinggal lalu menyusul paling cepat 1,5×; di K5a.6 kamera menunggu sampai mereka tiba dan Heru membuka pintu. Scroll mundur sampai sebelum titik keluar memutar balik.
- Akibatnya kaki tidak pernah meluncur (laju maksimum 1,5 × 1,3 ≈ 2,0 m/s, di bawah batas jalan cepat 2,5 m/s), jadi langkah selalu dari jarak tempuh.
- Plan tahap 6 (tabel keputusan "Ritme truck", "Langkah", "Tokoh") diperbarui sesuai ini.
- **Kamera:** di `takes/home/outside.ts` hanyut pelan dihapus. Kamera pc berhenti diam di K5a.2–K5a.5. Di HP, kamera berhenti diam di panel kiri, bergeser 0,16 layar, lalu berhenti diam di panel kanan. Tiap gerak antar jeda mulai dan berhenti halus (Hermite dengan kecepatan 0 di ujung). Jalur K4 → K4.1 dirapikan supaya kamera lewat di bawah tudung lampu gantung (dari 2,2 m), tidak menembusnya.
- **Tokoh** (`takes/home/outsideCast.ts`, baru), semuanya fungsi murni dari jam keluar (detik):
  - Heru keluar duluan, mendorong daun pintu kiri COMPANY ke luar, lalu menahan tepinya dengan tangan kanan (IK) sampai Bu Dewi lewat. Daun pintu menutup sendiri, dan Bu Dewi menunggu sebentar sampai Heru di sampingnya.
  - Mereka berjalan berdampingan 1,3 m/s; Heru di sisi toko, Bu Dewi di sisi jalan. Sesekali mereka saling menoleh.
  - 11 m sebelum Kreatekno, Heru mempercepat ke 1,8 m/s dan memutar lewat sisi jalan. Ia mendorong pintu Kreatekno ke dalam, masuk, lalu berbalik menghadap Bu Dewi. Bu Dewi berjalan sampai ke pintu dan menghadapnya.
  - Langkah memakai `Walk` dari jarak tempuh dengan laju yang diintegrasikan (`TimedWalk`, akselerasi 1,6 m/s²), jadi kaki tidak pernah meluncur. Tiap ruas diakhiri kedua kaki rapat, jadi tidak ada kaki menggantung saat berhenti.
  - Jam (`stepOutClock`): mulai 0,15 layar setelah K4.2. Jam berjalan 1× menurut waktu; kalau tertinggal dari posisi scroll (`scrollClock`), menyusul paling cepat 1,5×. Kalau scroll mundur sampai sebelum titik keluar, jam diputar balik (atau langsung ke 0 kalau mereka sudah jauh). Kalau kamera kembali ke dalam, mereka langsung di konter. Still, shot dan lompatan memakai `scrollClock`, yang menaruh mereka di frame tiap jeda.
- **Pintu:**
  - daun kanan COMPANY (terbuka sejak beat 1) menutup setelah kamera mundur melewatinya;
  - daun kiri sekarang ikut bergerak (`street.leafL`);
  - daun kanan Kreatekno digerakkan dari jam keluar.
- **Bu Dewi di K4.1:** mengangguk sekali dengan mata terpejam dan senyum lebih lebar. Anggukan berjalan menurut waktu (1,4 s) begitu scroll sampai jeda K4.1, dan berbalik kalau scroll naik.
- **Cahaya** (`core/light.ts`): preset luar "pagi menjelang siang" (matahari lebih tinggi dan netral dari kiri, langit lebih biru), di-blend saat kamera keluar lewat pintu (beat 5). Arah matahari ikut berubah; kotak bayangan memakai arah yang sedang aktif. Penghalang bayangan diagonal K1 dipotong di x 5. Dicek: diagonal di COMPANY utuh, dan deret ruko tidak terkena.
- **Bug ditemukan dan diperbaiki:** bake AO di langkah 2 merusak peta ruangan `int-0` (wilayah gelap besar di dinding belakang dan lantai K2). Penyebabnya, occluder baru (dinding ruko, lantai toko, trotoar) dikirim sebagai geometri berindeks, padahal tracer AO hanya membaca posisi. Sekarang dikirim lewat `clean` dan sudah di-bake ulang. K0–K4 pc dan HP kembali sama dengan still (rata-rata selisih 1,4–2,1 dari 255; piksel berbeda > 40 paling banyak 0,34% di K1). Render street langkah 2 tidak terpengaruh, tapi wilayah gelap di K4.1 pada render sebelumnya berasal dari bug ini.
- **Dicek** (hanya di chat):
  - urutan frame pc;
  - video scroll sungguhan pc 1280×720 dan HP 375×812: dari K4, jeda baca 2–3,5 s di tiap keyframe, berhenti 10 s di K5a.6. Direkam dengan screencast CDP dan ffmpeg lokal, karena perekam video Playwright butuh unduhan ffmpeg sendiri.
  - draw call pc K4.1 63, K4.2 35, K5a.1 46, K5a.2–K5a.6 34–41;
  - `typecheck`, `eslint` lulus.
- **Belum:**
  - copy panel dan halaman (langkah 4);
  - hijab Bu Dewi saat berjalan baru mengikuti pegas tahap 4, belum dicek dari dekat;
  - siluet di balik kaca buram sebelum pintu terbuka (video) tidak dibuat; tokoh baru terlihat saat daun pintu terbuka.

### 2026-11-07 (struktur plan detail Solusi per slug)

- Permintaan user: `PLAN-SOLUSI.md` menjadi induk yang mereferensikan subplan masing-masing detail solusi, setelah mempelajari prototipe detail Order Grup dan tiga dokumen lampiran.
- Diubah hanya dokumentasi: induk sekarang punya indeks 12 slug dan batas tanggung jawab; S6 merujuk fondasi detail bersama dan tahapan per slug. `docs/plans/solusi/PLAN-DETAIL.md` memiliki kontrak template/schema/route/mesin/fallback/QA; `PLAN-ORDER-GRUP.md` menjabarkan pilot 9 adegan. Sebelas subplan lain memakai data dan langkah HTML dari COPY katalog, dengan cerita 3D belum tersedia.
- Tiga sumber `SOLUSI-DETAIL-ORDER-GRUP-V1-{LOGIKA,VISUAL,COPY}.md` disalin dari Downloads ke `docs/` tanpa perubahan; SHA-256 salinan cocok. HTML artifact belum disimpan ke repo.
- Status persetujuan dibedakan: lingkup etalase 4 Nov tetap tercatat disetujui; perluasan detail dan keputusan desain/anggaran baru adalah draf. Urutan Solusi sesudah Home tahap 11 dipertahankan. Hubungan inline vs overlay Tonton, figur/robot vs ORB, layout tablet, dan kebijakan konten ditulis sebagai keputusan terbuka, bukan diasumsikan dari lampiran.
- Riset resmi dicatat di fondasi: batas zoom CSS3DRenderer, prerender locale/slug, ukuran target sentuh beserta pengecualiannya. Klaim repo di sumber dikoreksi pada lapisan plan: three aktual `0.186.1`, helper WA di `lib/wa.ts`, script `size` dan `core/quality.ts` belum tersedia.
- Validasi dokumen: indeks mencakup 12 slug katalog tepat satu kali, semua tautan markdown lokal pada plan baru/perubahan menunjuk file yang ada, serta data identitas/langkah 11 subplan cocok dengan sumber. Kode dan aset website tidak diubah dalam pekerjaan ini; build/runtime test tidak dijalankan karena perubahan hanya markdown.
- Belum: review keputusan terbuka, ekspor HTML prototype detail, implementasi S0–S7/D0–D4/OG0–OG4, dan benchmark perangkat. Tidak ada commit/push.

### 2026-11-07 (tahap 6, revisi langkah 3: tokoh ikut scroll mundur)

- Masukan user atas video: kalau scroll ke atas, tokoh harus ikut mundur. Usul saya, jam yang mengejar scroll (pola Heru beat 1 dan 3), disetujui ("Ya, ubah begitu").
- `takes/home/outsideCast.ts` `stepOutClock`:
  - jam keluar sekarang mengejar `scrollClock` maju dan mundur dengan `followClock` dari `heru.ts` (pegas kritis, paling cepat 1,5× laju 1,3 m/s);
  - kalau scroll berhenti, tokoh berjalan sampai titik scroll lalu berhenti; kalau scroll naik, mereka berjalan mundur;
  - kalau jarak ke titik scroll lebih dari 3 detik jalan dan tokoh di luar pandangan kamera, jam dipindah langsung ke titik 1,5–12 detik sebelum tujuan yang juga di luar pandangan. Sisanya mereka jalani dalam pandangan, jadi lompatan tidak pernah terlihat;
  - `world/index.ts` mengecek pandangan dengan frustum kamera frame sebelumnya (bola 1,1 m di tubuh tiap tokoh).
- Plan tahap 6, baris "Ritme truck": tokoh kini ikut scroll, tidak lagi memakai jam bebas.

### 2026-11-07 (tahap 6, revisi K4.1: posisi tokoh)

- Masukan user (tangkapan layar K4.1 di layar 952×846, di antara 16:9 dan 9:16): posisi tokoh aneh. Ada dua penyebab:
  - kamera pc di kiri Heru dan kamera HP di kanan Heru di-blend, jadi pada rasio di antaranya kamera tepat di belakang Heru dan Bu Dewi tertutup kepalanya;
  - lengan kanan Heru dan Bu Dewi masih terjulur ke titik tangan close-up di samping binder (beat 4), padahal dari samping posisi itu terlihat janggal.
- `takes/home/outside.ts` `k41View`: kamera selalu di kiri Heru (pc 1,2 m, 9:16 1,0 m), jadi kepalanya di kanan frame dan tidak menutupi Bu Dewi di semua rasio. Di 9:16 kamera lebih rendah (1,9 m), di bawah tudung lampu gantung.
- `b5Relax`: selama kamera naik dari tampak atas ke K4.1, tangan Heru lepas dari binder dan lengannya turun; kedua tangan Bu Dewi kembali di konter seperti K2 (video K4.1), dan badannya tegak (`poseHeru3` dan `dewiPose3` mendapat parameter `relax`).
- Dicek (hanya di chat): K4.1 di 1280×720, 952×846 dan 375×812; `typecheck`, `eslint`.

### 2026-11-07 (tahap 6: kamera ditahan di copy, perbaikan pemindahan tokoh)

- **Bug pemindahan tokoh:** saat tokoh di luar layar dan jauh dari titik scroll, jamnya dipindah ulang ke titik yang sama setiap frame, jadi mereka berhenti di luar layar (misalnya tidak pernah tiba di K5a.6). Sekarang pemindahan hanya dilakukan kalau membuat mereka lebih dekat ke tujuan. Dicek: setelah scroll cepat ke K5a.6 dan kembali ke K5a.3, mereka berjalan masuk frame.
- **Masukan user:** setiap kali copy tampil, layar ditahan sebentar walaupun pengunjung terus scroll. Saat ini copy leaflet dan binder belum sempat terlihat ketika adegan sudah lanjut, begitu juga di ruko. Hanya tokoh yang terus ikut scroll, sedangkan kamera tertahan di bangunan. Jawaban user: ditahan 1,5 detik sejak copy terlihat penuh, hanya saat scroll maju.
- **`world/index.ts` dwell:**
  - saat scroll maju, kamera berhenti di awal jeda K3 (leaflet), K4 (halaman binder) dan tiap panel ruko K5a.2–K5a.5 (di 9:16 tiap panel), meskipun scroll sudah lewat;
  - kamera dilepas 1,5 s setelah copy terlihat penuh (K3/K4 menunggu fade copy = 1, jadi di K4 menunggu sampul selesai terbuka), atau paling lama 8 s;
  - scroll yang terkumpul selama ditahan dijalankan sesudahnya dengan pegas kamera biasa;
  - scroll mundur tidak ditahan, dan titik henti aktif lagi kalau kamera kembali 0,3 layar sebelumnya;
  - lompatan scroll (menu, End) tetap memotong;
  - di jalan, tokoh mengikuti posisi scroll, bukan kamera yang ditahan;
  - ini juga mengubah K3/K4 tahap 5 (sudah disetujui sebelumnya); di luar dwell perilakunya sama.
- `takes/home/outside.ts` `panelArrivals`: titik tiba kamera di tiap panel (pc dan 9:16).
- **Dicek:** scroll terus 1 layar per 0,6 s dari K2.2. Kamera tertahan di K4 3,6 s (menunggu sampul terbuka + 1,5 s), lalu di K5a.2 dan K5a.3 masing-masing ±2,4 s. `typecheck`, `eslint` lulus.

### 2026-11-07 (tahap 6, langkah 4: copy dan halaman)

- User menyetujui gerak dan dwell ("Ya, lanjut langkah 4").
- **`components/home/props/Journey.tsx`** (server): copy customer journey di panel ruko. Teksnya HTML asli yang dirender di server, jadi H2 "Cara kerja" (`#h-cara-kerja`) dan keempat langkah ada di HTML prerender ID dan EN.
  - ruko buah: kicker + H2;
  - laundry, sepatu, warteg, kosmetik: langkah 1–4 (nomor bulat berwarna brand, H3, isi);
  - elektronik: tombol "Konsultasi gratis" (WhatsApp, `section="journey"`) dengan panah ke arah pintu Kreatekno;
  - warnet dan warung kosong.
- **World** (`world/index.ts`): anchor `journey-*` di wajah panel, 8 cm ke dalam dari tepi.
  - Kotak copy berukuran sama dengan ukurannya di layar saat kamera berhenti di panel itu, jadi teks digambar 1:1 di sana. Ukuran pc sekitar 390 × 147 px, 9:16 sekitar 285 × 110 px.
  - Copy tampil selama panelnya di layar dan kamera sudah di jalan, atau tersembunyi (`visibility: hidden`, tidak bisa di-tab) di luar itu. Panel ruko 2–7 menunggu chunk deret ruko.
- **CSS** (`stage.css`): tata letak dalam unit kontainer dengan batas bawah untuk HP (judul langkah ≥ 16 px, isi ≥ 13 px). Di 360×640 dan 375×812 semua langkah muat, termasuk langkah 1 dan 2 yang terpanjang.
- **Halaman:**
  - `#cara-kerja` jadi penanda lompat di awal jeda K5a.2 (+0,06 layar), bukan di tengahnya, karena di 9:16 tengah jeda jatuh di antara dua panel. Menu "Cara kerja" mendarat di K5a.2 dengan judul tampil.
  - Section placeholder "Cara kerja" di `page.tsx` dihapus.
  - Teks alt still `home.stage.k4_1`, `k5a_1` … `k5a_6` ditambahkan (ID/EN).
- **Still** (`tools/render`):
  - pc K4.1, K5a.1–K5a.6 (25–46 KB);
  - 9:16 juga, tapi diambil saat kamera berhenti di panel, plus `K5a.2b` dan `K5a.3b` untuk panel kedua (14–32 KB);
  - posisi copy panel per still dicatat di `stills.json`;
  - K0–K4 dirender ulang bersama, tanpa perubahan isi.
- **Fallback tanpa WebGL** (`HomeTake.tsx`): still beat 5 bergantian mengikuti scroll, dan copy tiap panel ditempatkan di still-nya (homografi) sampai still berikutnya masuk. Di 16:9, still "b" sama dengan still jedanya.
- **Versi tumpuk** (reduced motion, tanpa JS): penanda `#cara-kerja`, still K5a.2, judul, empat langkah, tombol; still beat 5 lainnya tidak tampil di versi ini.
- **Dicek** (hanya di chat):
  - halaman pc 1280×720 (ID, EN) dan 9:16 375×812 serta 360×640 (ID, EN) di setiap panel;
  - fallback tanpa WebGL pc dan HP;
  - versi tumpuk;
  - tautan `#cara-kerja` pc dan HP;
  - `typecheck`, `lint`, `format:check`, `build` lulus; console tanpa error.
- **Belum:** langkah 5 (cek akhir tahap: anggaran di semua titik, FPS CPU 4×, memori setelah set dilepas, tes HP sungguhan).

### 2026-11-07 (tahap 6: ruko kosong dihapus)

- **Masukan user:** ruko yang kosong dihilangkan saja. Jawaban user atas pertanyaan K5a.5: digabung ke K5a.4.
- **Perubahan:**
  - deret ruko tinggal 6: buah, laundry, sepatu, warteg, kosmetik, elektronik, lalu Kreatekno. Warnet dan warung, yang panelnya kosong, dihapus dari `sets/rowLayout.ts` beserta barangnya di `sets/shop.ts`;
  - pintu Kreatekno kini ±49 m dari pintu COMPANY (sebelumnya ±63 m);
  - `K5a.5` dihapus dari `timing.ts`. K5a.4 membingkai kosmetik (langkah 4) dan elektronik (Konsultasi gratis) berdampingan, lalu kamera lanjut ke K5a.6. Take 19,9 → 18,8 layar (beat 5a–5b 6,9 layar);
  - di HP, K5a.4 sekarang dua panel: kosmetik, lalu elektronik;
  - still `K5a.5` dihapus; `K5a.4b` (HP, panel elektronik) ditambahkan; teks alt `k5a_4` diperbarui dan `k5a_5` dihapus;
  - AO deret ruko di-bake ulang (27 peta);
  - still dirender ulang.
- Plan tahap 6, perlu disesuaikan dengan keputusan ini:
  - tabel gerak, baris K5a.4 → K5a.5 dan K5a.5 → K5a.6 dari video, sekarang menjadi satu gerak K5a.4 → K5a.6;
  - catatan untuk tim: urutan keyframe sekarang K5a.1–K5a.4, K5a.6.

### 2026-11-07 (tahap 6, langkah 5: cek akhir)

- **Anggaran** (pass utama, setiap 0,1 layar sepanjang take, shot):
  - pc 1280×720: titik terberat tetap K1 (119 draw call / 146,7 rb segitiga, sama seperti sebelum tahap 6); beat 5 paling banyak 89 / 126 rb;
  - HP 375×812: K1 118 / 143,9 rb; beat 5 paling banyak 85 / 126 rb;
  - chunk world 13,2 KB gzip, chunk deret ruko 2,7 KB.
- **Memori:**
  - melepas ruangan (jeda K5a.2) membebaskan 61 geometri dan 5 tekstur (peta AO);
  - tiga siklus lepas–bangun ulang memberi angka yang sama (199 → 138 → 199 geometri, 62 → 57 → 62 tekstur), jadi tidak ada kebocoran.
- **Copy:** di setiap perhentian pc dan HP, transform copy panel berskala 1,000 tanpa perspektif (teks 1:1). Tombol CTA bisa difokus saat panelnya di layar dan tersembunyi (tidak bisa di-tab) saat di luar layar.
- **Diperbaiki saat profil:**
  - lampu gantung ruangan kini tinggal di world, tidak di dalam ruangan. Sebelumnya, melepas atau membangun ulang ruangan mengubah jumlah lampu dan membuat semua shader dikompilasi ulang (tersendat di K5a.2 dan saat kembali);
  - ruangan, properti dan staf yang tersembunyi tidak lagi diperbarui matriksnya;
  - panel, pintu lipat dan barang di dalam toko tidak lagi menggambar bayangan.
- **FPS** (build produksi, scroll rata 1 layar per 1,5 s, Playwright memakai GPU Intel; tangga kualitas menurunkan dpr ke 1). Angka ini lebih tinggi dari tahap 5 karena keadaan mesin dan harness berbeda, jadi yang dipakai adalah perbandingan di sesi yang sama:

  |                                   | beat 1–4 (K1 → K4) | beat 5 (K4 → K5a.6) |
  | --------------------------------- | ------------------ | ------------------- |
  | pc, CPU 1× (median / p95)         | 22,1 / 33,4 ms     | 22,0 / 27,9 ms      |
  | pc, CPU 4× (median / p95)         | 38,9 / 66,7 ms     | 38,9 / 72,3 ms      |
  | HP 375×812, CPU 4× (median / p95) | 27,7 / 44,5 ms     | 22,2 / 44,4 ms      |

  Beat 5 tidak lebih berat dari beat 1–4. Satu kali halaman crash saat dimuat di tengah rangkaian run berturut-turut, dan tidak terulang di run berikutnya.

- **Render** (hanya di chat):
  - K0–K4 pc dan HP sama dengan still (rata-rata selisih 1,4–2,0; piksel berbeda > 40 paling banyak 0,05%);
  - jeda K4.1–K5a.6 pc berdampingan dengan frame akhir video;
  - HP 375×812 di setiap perhentian.
- `typecheck`, `lint`, `format:check`, `build` lulus; console tanpa error.
- **Belum:** tes di HP Android sungguhan (tertunda sejak tahap 2, hanya bisa dilakukan user).

### 2026-11-07 (tahap 6 disetujui, push ke GitHub untuk Vercel)

- User: "tahap 6 disetujui. push ke github main pekerjaan homepage. saya mau deploy ke vercel".
- Satu commit di `main` berisi pekerjaan Home sejak commit `ebdc5af`: revisi tahap 4, tahap 5 (beat 3–4), tahap 6 (beat 5a–5b), still, peta AO, tool render, `PLAN.md` dan `refs/README.md`.
- Tidak ikut commit: pekerjaan Solusi yang masih berjalan (`PLAN-SOLUSI.md`, `docs/SOLUSI-*`, `docs/plans/`, `site/content/`, `site/lib/solusi/`, `tools/solusi/`, `prototype/solusi-etalase-v1.html`) dan screenshot debug `tools/hash_*.png`. Kode Home tidak mengimpor file Solusi.
- Dicek: tidak ada keyframe tim atau isi `refs/` (selain README) di commit; build bersih dari isi commit (salinan terpisah, `npm ci` lalu `build`) lulus.
- Belum: tes di HP Android sungguhan; deploy Vercel dilakukan user (Root Directory `site`).

### 2026-11-07 (Solusi dimajukan, audit S0 dan fondasi S1)

- Instruksi terbaru user: mulai halaman depan Solusi sekarang di sesi baru, pada checkout lokal yang sama, tanpa menunggu Home tahap 11. Prioritas aktif pada tabel/keputusan dan PLAN-SOLUSI.md diperbarui; riwayat keputusan lama tetap tersimpan. Tidak mengubah pekerjaan Home, halaman detail atau Tonton.
- Dibaca: CLAUDE.md, PLAN.md, PLAN-SOLUSI.md, ketiga spesifikasi etalase v1 dan prototipe. Audit repo/riset serta kontrak URL dicatat di docs/plans/solusi/AUDIT-S0.md. Tidak memasang atau menaikkan library.
- User memutuskan dua hal dalam sesi: Cari enam hasil per tampilan dengan tombol berikutnya; hasil Kartu berupa urutan rekomendasi tanpa persentase. Implementasi logikanya sudah dites, UI belum dimulai.
- S0: tools/solusi/measure.mjs merekam prototipe di 11 viewport, 13 keadaan per viewport dan 88 screenshot. Kamera, kepala/bahu kasir, bibir meja dan pusat tag tersimpan di scratchpad. compare.mjs membandingkan tabel VISUAL: 1.771 pemeriksaan lulus (kotak utama, font, kamera hero dan semua posisi tag), nol page error. Pengambilan 1920 px diulang setelah memperbaiki penantian font/tag. Screenshot acuan dikirim hanya di chat, bukan site/public atau git.
- S1: site/content/solusi berisi 12 item ID lengkap, ringkasan, 24 kartu, taksonomi dan schema Zod; site/lib/solusi berisi tier, cari/filter/pagination, skor/seleksi ronde/ranking, terkait, pesan dan parser URL. Ekstraksi AST literal tanpa eval, helper menolak overwrite. Link watch privat tidak diimpor; metrik contoh diberi penanda eksplisit. Draf EN lengkap dan messages tetap S2.
- Validasi: 10 tes Node lulus, termasuk pencocokan seluruh data dengan prototipe dan field COPY 19, contoh LOGIKA 11.5, akses seluruh 12 hasil dan query duplikat/asing/kontradiktif. Typecheck, lint, format:check lulus. Typecheck perlu pengulangan berizin di luar sandbox karena cache native SWC Windows; tidak mengubah dependensi. Build produksi belum diperlukan untuk data yang belum dipakai route.
- Batas: S0/S1 selesai teknis dan siap review, belum disetujui user. S2 HTML belum dimulai, /solusi dan /en/solutions masih placeholder. Belum ada kasir Heru berbaju kasir. Nomor/Instagram/email asli, draft EN, QA HTML/keyboard/browser dan tahap 3D tetap pekerjaan berikutnya. Tidak ada commit/push.

### 2026-11-07 (Solusi S2 HTML tanpa 3D)

- Atas instruksi user “lanjutkan”, S2 dikerjakan tanpa menyentuh perubahan Home: hero/toko CSS, etalase dan drag rak, Cari enam per halaman, Kartu 3×3, hasil berquery tanpa persentase, dialog kontak, route ID/EN, metadata hasil `noindex`, serta placeholder generik `noindex` untuk 12 route detail agar link tidak 404.
- Draf EN mencakup seluruh UI, 12 copy katalog depan, kata kunci pencarian, dan 24 kartu. Copy detail panjang tetap S6 karena detail dan Tonton di luar lingkup sesi.
- Verifikasi: 10 tes logika, typecheck, lint, format, dan build produksi 54 halaman lulus. QA browser `tools/solusi/s2-qa.mjs`: 51 pemeriksaan di 11 viewport, termasuk pagination, keyboard, swipe, drag, fokus dialog, Esc, URL lintas bahasa, hasil tanpa `%`, dan console bersih selain endpoint analytics lokal yang dikecualikan eksplisit. Screenshot disimpan hanya di scratchpad `solusi-s2`.
- Kontak contoh tidak diaktifkan. WhatsApp memakai konfigurasi yang ada; Instagram/email tetap terlihat nonaktif sampai nilai asli diisi. S2 siap review user. S3/S4 belum dimulai, tidak ada detail Order Grup/Tonton, tidak ada commit/push.

### 2026-11-07 (Solusi S3 Heru kasir)

- Instruksi user “lanjutkan” dipakai untuk S3, bukan untuk memperluas ke detail/Tonton. `heru.ts` direfactor menjadi helper rambut/kaki dan konstanta rig bersama; render Home sebelum/sesudah identik byte-for-byte pada sheet, face, dan flat, tetap 11.314 segitiga.
- `heruKasir.ts` menambahkan kaos putih lengan pendek, kerah cyan, celemek ungu bertepi cyan, tali, dan papan nama putih kosong; tanpa jas/lanyard/tas. `kasirPose.ts` menambahkan tujuh pose dan lab/roster mendukung review `heruKasir`.
- Bukti produksi: 11.750 segitiga; satu `SkinnedMesh`/draw call karakter; benchmark tujuh kali median 99 ms dan p95 117 ms. Typecheck, lint, format, dan build 54 route lulus. Bukti lengkap di `docs/plans/solusi/REVIEW-S3.md`; screenshot hanya di scratchpad.
- S3 selesai teknis dan menunggu persetujuan visual. S4 integrasi toko/kamera/skala belum dimulai. Localhost:3000 dinyalakan kembali dengan build terbaru. Tidak ada commit/push.

### 2026-11-07 (Solusi S4 greybox toko)

- Instruksi user “lanjut” dipakai sebagai persetujuan S3 dan untuk memulai checkpoint greybox S4. Belum memperluas pekerjaan ke detail/material final, interaksi kasir, S5, detail solusi, atau Tonton.
- `sets/toko.ts` membangun massa dasar toko/konter; `world/solusi/` memasang satu canvas/scissor, kamera hero dan fokus, crossfade fallback, Heru skala 1,77 di posisi kasir, lifecycle resize/scroll/visibility, serta dispose. Rumus kamera v1 dipertahankan; koreksi view-offset subpiksel menutup aproksimasi perspektif agar bibir meja benar-benar 8 px dari tepi stage.
- QA `tools/solusi/s4-greybox.mjs`: 88 pemeriksaan lulus pada 11 viewport. Semua tinggi stage, posisi kamera, FOV, celah bibir, 11.750 segitiga, dan console bersih. Screenshot hero desktop/tablet/HP serta fokus desktop/HP disimpan hanya di scratchpad; bukti lengkap di `docs/plans/solusi/REVIEW-S4-GREYBOX.md`.
- Build produksi 54 halaman lulus. `experimental.cpus: 2` ditambahkan karena 15 worker Next melebihi commit memory mesin; hasil build tidak berubah. Localhost:3000 menjalankan build terbaru. Tidak ada commit/push/publish.

### 2026-11-08 (Solusi S4 toko final)

- User menyetujui checkpoint greybox dengan instruksi “lanjut”. S4 dilanjutkan tanpa memulai S5: material/cahaya final, mesin kasir, rak dinding dan delapan kotak, lampu gantung, crossfade, kamera teredam, tujuh pose kasir, napas/kedip/menoleh, follow-cursor, hitbox ringan, reaksi klik, pergeseran mesin, reduced motion, dan lifecycle/dispose.
- UI mengirim state Cari/Kartu ke world: masuk Cari melambai; input berisi dan fokus memakai `ready`; hasil memakai `ready`→`lift`; kosong memakai `shrug`; Kartu memakai `offer`/`nod`. Navigasi mode mengembalikan scroll ke atas. Akses langsung `#cari` HP memiliki fallback tinggi hero sehingga kamera tidak pernah `NaN`.
- Bug yang ditemukan lewat review visual diperbaiki: copy navy di dinding navy menjadi putih/cyan; overlay reaksi tidak lagi menumpuk transform antar-frame; screenshot regresi menunggu crossfade 300 ms selesai.
- QA final: 88 pemeriksaan kamera/layout pada 11 viewport dan 26 pemeriksaan interaksi/performa lulus. Edge GPU otomatis ±26,4 fps pada loop ambient 30 fps; profil CPU 4× ±25,4 fps; 26 draw call; 12.510 segitiga total (11.750 karakter); console bersih. Build 54 halaman, TypeScript, lint, dan format lulus. Bukti lengkap di `docs/plans/solusi/REVIEW-S4.md`.
- S4 selesai teknis dan menunggu review user. Localhost:3000 menjalankan build terbaru. Tidak ada commit, push, atau publish. S5 etalase/kotak Cari/Kartu 3D belum dimulai.

### 2026-11-08 (Solusi S5 etalase, Cari, dan Kartu 3D)

- Instruksi user “lanjutkan” dipakai sebagai persetujuan S4 dan untuk memulai S5. Tidak memperluas lingkup ke detail solusi, cerita inline Order Grup, Tonton, commit, push, atau publish.
- Etalase memakai pass ortografis instanced dan scissor per track. Cari menyajikan maksimal enam kotak per tampilan, tag HTML terproyeksi, hover/tap/fokus ringkasan, pagination 7–12, recall, dan relayout resize 250 ms. Kartu dibagikan dalam 3D sebelum deck HTML; reduced motion melewatinya.
- Audit browser `tools/solusi/s5-final.mjs`: 122 pemeriksaan lulus. Posisi tag 1–6 pada 11 viewport menyimpang maksimum 0,060 px X dan 0,050 px Y dari v1; etalase 8 draw call/9.012 segitiga; sajian enam kotak 32 draw call/17.434 segitiga dan ±62,6 fps; console bersih.
- TypeScript, lint, format, dan build produksi 54 halaman lulus. Bukti lengkap di `docs/plans/solusi/REVIEW-S5.md`; screenshot dan video demo hanya di scratchpad `solusi-s5`.
- S5 selesai teknis dan menunggu review user. Localhost:3000 menjalankan build terbaru. S6 belum dimulai.

### 2026-11-08 (Solusi S6 fondasi detail dan greybox Order Grup)

- Instruksi user “lanjutkan” dipakai sebagai persetujuan S5 dan untuk memulai S6. D0–D2 serta OG0–OG2 dikerjakan; OG3 material/koreografi final belum dimulai.
- Cerita inline ditetapkan sebagai pengalaman utama pilot. Overlay Tonton lama tetap pengembangan terpisah dan tidak dibuat ganda. Figur abstrak hanya keputusan greybox, bukan gaya karakter final.
- Route detail bersama sekarang memiliki canonical/hreflang, FAQ JSON-LD, template HTML, kontak berpesan detail, solusi terkait berbasis algoritme, fallback langkah untuk 11 slug, serta copy ID/EN lengkap untuk Order Grup.
- Greybox Order Grup memiliki lima area dan sembilan framing kamera, controller scroll/rel, lazy WebGL, layout tablet tegak/HP bertumpuk, reduced motion, pause visibility/intersection, dan dispose resource.
- QA browser `tools/solusi/s6-greybox.mjs` lulus 39/39 pada desktop, tablet tegak, dan HP; tes logika 10/10, typecheck, lint, format, dan build produksi 54 halaman lulus. Bukti di `docs/plans/solusi/REVIEW-S6-OG2.md`.
- Localhost:3000 menjalankan build produksi terbaru. OG3 menunggu review user. Tidak ada commit, push, deploy, atau publish.

### 2026-11-08 (Solusi S6 Order Grup OG3)

- Instruksi user “lanjut” dipakai sebagai persetujuan greybox OG2 dan untuk memulai OG3. OG4 QA pilot belum dimulai.
- Mesin cerita sekarang memakai host DOM terpisah untuk WebGL/CSS3D, state adegan deterministik, koreografi bubble/field/tabel/konfirmasi/status/rekap/metrik, siang-malam, hover/raycast lima area, pause loop dan cleanup.
- `tools/solusi/s6-og3.mjs` lulus 21/21; regresi fondasi 39/39 dan tes logika 11/11 tetap lulus. Adegan 9 terukur 53 draw call/8.252 segitiga. Build produksi 54 halaman, TypeScript, lint, dan format lulus.
- Bukti dan batas tahap dicatat di `docs/plans/solusi/REVIEW-S6-OG3.md`. Localhost:3000 menjalankan build terbaru; OG4 menunggu review user. Tidak ada commit, push, deploy, atau publish.

### 2026-11-08 (Solusi S6 Order Grup OG4)

- Instruksi user “lanjut” dipakai sebagai persetujuan OG3 dan untuk memulai OG4. Lingkup tetap pilot Order Grup; sebelas detail lain dan D4 tidak dimulai.
- Gerbang font maksimum 1,5 detik ditambahkan sebelum mount world. Gagal chunk dan context lost kini memicu fallback React yang sama, sementara kartu HTML dan rel tetap berfungsi; listener context-loss dilepas saat dispose.
- `tools/solusi/s6-og4.mjs` lulus 47/47: slow/fail chunk, font lambat, keluar route sebelum mount, context loss, resize saat animasi, reflow setara 200%, ID/EN/kontak/Back, tiga lifecycle, bundle, dan benchmark 60 detik.
- Chunk cerita mentransfer 159.235 byte. Emulasi browser 390×844 selama 60,06 detik rata-rata 32,22 fps; frame lambat 621/1.935 dicatat. Ini bukan perangkat fisik, sehingga suhu/throttling Android/iOS tetap prarilis.
- Regresi OG3 21/21, fondasi 39/39, dan logika 11/11 lulus. Build produksi 54 halaman, TypeScript, ESLint, dan Prettier lulus. Bukti di `docs/plans/solusi/REVIEW-S6-OG4.md`.
- Localhost:3000 menjalankan build final dan preview Order Grup dibuka. Kanal WhatsApp/email/Instagram produksi masih kosong; tidak ada commit, push, deploy, atau publish.

### 2026-11-09 (perbaikan issue GitHub #1: Heru bolak-balik di HP)

- Issue #1 (dibuat user 8 Nov): di HP, saat Heru berjalan ke meja Bu Dewi (K2.2 → K2.4), ia berbalik arah lalu kembali lagi.
- Penyebab: jalur di `takes/home/counterCast.ts` melewati celah meja Bayu–Nadia lalu titik ancang-ancang 0,7 m di depan konter. Di layout HP ruangan lebih rapat, jadi celah meja sejajar dengan titik berdiri Heru (z −8,39), sedangkan titik ancang-ancang ada di z −7,68. Heru melewati celah, mundur 0,7 m ke titik ancang-ancang, lalu berbalik lagi. Di step 2 mundurnya ±5 cm, di step 3 ±38 cm. Step 0–1 (desktop) tidak terkena.
- Diubah: kalau celah tidak minimal 0,25 m di depan titik ancang-ancang, kedua titik digabung menjadi satu titik (x celah, z ancang-ancang). Titik tengah jalur memakai z yang lebih dekat ke pintu. Jalur desktop tetap sama.
- Dicek: posisi pinggul Heru disampel dengan Playwright (lompatan scroll deterministik dan scroll berjalan 3 s) di 375×812, 360×640, 700×800, 800×700 dan 960×540. Tidak ada titik balik; titik akhir di konter tidak berubah. Frame HP K2.2 → K2.4 dicek visual (hanya di scratchpad). Typecheck, ESLint, Prettier lulus.
- Komentar penyebab dan perbaikan dipasang di issue #1. Atas permintaan user, perbaikan di-commit ke `main` (hanya `counterCast.ts` dan entri log ini; pekerjaan Solusi tidak ikut) lalu di-push.
- Belum: tes di HP Android sungguhan; issue #1 masih open.

### 2026-11-09 (alur menyelesaikan issue GitHub)

- Issue #1 ditutup (completed) setelah commit `04612e6` di-push; status dicek lewat API GitHub.
- Atas permintaan user, alur resolve issue dijadikan panduan proyek di `CLAUDE.md` (bagian "Alur menyelesaikan issue GitHub"): cek issue → investigasi dan reproduksi → komentar penyebab dan perbaikan → implementasi → tes dan verifikasi → konfirmasi user → commit ke `main` dengan tag issue dan push → tutup issue.
- Atas permintaan user, `CLAUDE.md` dan entri log ini di-commit ke `main` lalu di-push (pekerjaan Solusi tidak ikut).

### 2026-11-09 (issue GitHub #2: kamera mengikuti tokoh di jalan ruko)

- Issue #2 (CR, dibuat user 8 Nov): kamera berhenti di setiap ruko untuk copy. Diminta: kamera mengikuti tokoh, tokoh selalu di tengah, dan tokoh berjalan karena scroll.
- Reproduksi (Playwright `?hud`, scroll rata 2 s per layar K5a.1 → K5a.6, posisi tengah pasangan di layar dalam NDC): pc 1280×720 kamera diam di x 11,8 / 25,9 / 40,0 / 52,3 dan tengah tokoh di −0,4 sampai −1,4 (113 dari 127 sampel lebih dari 0,25 dari tengah); HP 375×812 kamera tertahan dwell sementara tokoh sudah sampai +10 NDC, kamera menyusul ±6 s setelah scroll berhenti.
- Jawaban user: tokoh terikat langsung ke scroll (panjang take tetap, jadi ±12 m per layar), lensa truck tetap (frontal seperti video, panel utuh, copy 1:1), pusat frame di tengah pasangan.
- Diubah:
  - `takes/home/outsideCast.ts`: mulai akhir jeda K5a.1, jam keluar mengikuti `scrollClock` dengan pegas kaku (12/s) tanpa batas laju. Pegas hanya menutup sisa jeda dari jalan keluar pintu yang masih dibatasi laju. `pairX(c)`: tengah Heru dan Bu Dewi per jam, dihaluskan ±0,6 s dan tidak pernah mundur selama mereka maju.
  - `takes/home/outside.ts`: kurva Hermite dengan jeda diam di K5a.2–K5a.4 dihapus. `truckX` mengikuti `pairX` (smooth max dengan x K5a.1, smooth min dengan framing K5a.6), jadi kamera diam di K5a.1 sampai tokoh masuk ke tengah, mengikuti mereka, lalu berhenti di framing K5a.6.
  - `takes/home/index.ts` `cameraAt`: parameter jam keluar (default dari scroll, untuk still dan shot).
  - `world/index.ts`: dwell di panel ruko dihapus (dwell K3 dan K4 tetap); jam tokoh mengikuti scroll yang tampil, kamera memakai jam tokoh.
- Dicek:
  - ukur ulang: tengah pasangan 0,000 NDC di sepanjang jalan pada 1280×720, 1920×1080 (build produksi), 768×1024, 375×812 dan 360×640 (build produksi); hanya bergeser di K5a.1 (keyframe, −0,47) dan framing akhir K5a.6 (+0,15–0,18);
  - scroll maju 0,5 layar lalu berhenti: tokoh berhenti ±0,6 s kemudian (inersia kamera); scroll mundur: kembali ke titik semula, tetap di tengah (pc, HP, tablet);
  - tautan `#cara-kerja` mendarat dengan judul "Cara kerja" di tengah di pc, HP dan tablet;
  - frame pc dan HP sepanjang jalan dicek visual (hanya di scratchpad dan chat);
  - typecheck, ESLint, Prettier untuk file yang diubah lulus; `build` lulus; console hanya 404 skrip analytics Vercel lokal.
- Belum: still fallback tanpa WebGL beat 5 masih framing per panel (jadi crossfade still → live saat halaman dimuat di tengah jalan ruko berpindah framing); tes di HP Android sungguhan.
- Setelah konfirmasi user, perbaikan di-commit ke `main` sebagai `698083d` (hanya 4 file `site/world/` dan entri log ini; pekerjaan Solusi tidak ikut) lalu di-push. Issue #2 ditutup (completed) dan dicek lewat API GitHub.

### 2026-11-09 (issue GitHub #3: awan hujan diganti gelembung pikiran)

- Issue #3 (CR): awan hujan di atas kepala staf dihilangkan. Penggantinya harus tetap terbaca sekilas di shot lebar K2 (alasan awan dipasang 2 Nov).
- Riset singkat: uap dari kepala umumnya dibaca sebagai marah, jadi tidak dipilih. Opacity per instance tidak ada di InstancedMesh bawaan, jadi semua prototipe opak gaya vinyl.
- Prototipe yang dirender dan direview di chat (K2 lebar PC, sebagian K2.2): uap, pusaran kertas, baterai, jam pasir, gelembung pikiran, benang kusut. Pelajaran: yang terbaca di shot lebar adalah siluet gelap atau warna kuat di depan dinding pucat. Alternatif dan penjelasannya dikomentari di issue #3 (gambar ditambahkan user).
- Pilihan user: gelembung pikiran dengan isi berbeda per staf, mengikuti pose K2 dan empat kartu layanan di `COPY.md`: Sinta balon chat hijau bertumpuk dengan titik merah (Agen AI WhatsApp), Bayu tumpukan slip dan struk panjang (Otomasi admin), Nadia bohlam padam di antara kertas diremas (Otomasi konten), Fajar map SOP dan tanda tanya (Asisten pengetahuan). Tanpa teks dan logo platform.
- Diubah:
  - `cast/acts.ts`: `createGloom` dan konstanta `RAIN` dihapus; `createThought` baru. Gelembung: bola pipih bertepi gelap (bola sendiri sedikit lebih besar, back face) dengan dua bola kecil ke kepala, di sisi kepala yang berlawanan dengan tetes keringat; tepi dan gelembung instanced per sisi, isi per staf satu mesh (vertex colour), tanpa bayangan. Gelembung bernapas pelan, isinya bergoyang. Gelembung Nadia 6 cm lebih tinggi supaya bola kecilnya tidak menempel di pita sanggul;
  - `cast/roster.ts`: ekspor `createThought` menggantikan `createGloom`;
  - `world/index.ts`: `gloom` jadi `thoughts`, `cloudGeo` tidak diimpor lagi (tetap dipakai langit di `sets/sky.ts`). Gelembung tetap disembunyikan dekat kamera saat beat 5 mundur di atas meja dan saat ruangan tidak digambar;
  - still K2, K2.1, K2.2 pc dan HP di `site/public/stills/` dirender ulang (hanya tiga key ini, still lain tidak disentuh).
- Dicek: render K2, K2.1, K2.2, K3, K4, K5a.1 pc dan HP, dan 10 frame K4 → K5a.1 (dikirim di chat); draw call pass utama pc K2 100 → 108, K2.1 71 → 82, K2.2 73 → 81; HP K2 98 → 106; segitiga maks 159,4 rb (awan 131,7 rb). Typecheck, ESLint, Prettier untuk file yang diubah lulus; `build` lulus; console hanya 404 skrip analytics Vercel lokal.
- Belum: animasi isi gelembung (chat bertambah, tumpukan goyah); tes FPS di HP Android sungguhan.
- Setelah konfirmasi user: di-commit ke `main` sebagai `d443b2d` (hanya bagian issue #3 dari `world/index.ts`, `cast/roster.ts` dan `PLAN.md`; pekerjaan issue #2 dan Solusi tidak ikut) lalu di-push. Issue #3 ditutup (completed), dicek lewat API GitHub.

### 2026-11-09 (issue GitHub #2 dibuka lagi: jalan di ruko terlalu cepat)

- Masukan user: jalan tokoh di ruko terlihat terlalu cepat. Penyebab: sejak `698083d` tokoh terikat langsung ke scroll dengan panjang take tetap, ±52 m dalam ±3,95 layar (±13 m per layar), jadi di scroll 2 s per layar ±6,5–7,4 m/s, ±5× jalan normal. Kaki tidak meluncur, tapi ayunannya sangat rapat.
- Jawaban user: pilihan 3 (jalan ruko diperpanjang secukupnya dan laju dibatasi). Issue #2 dibuka lagi dengan komentar penyebab dan rencana.
- Diubah:
  - `takes/home/timing.ts`: gerak K5a.1 → K5a.6 0,5 → 0,8 layar dan jeda K5a.2–K5a.4 0,6 → 0,9 layar. Jalan ruko ±6,05 layar (±8,6 m per layar), take 18,8 → 20,9 layar.
  - `takes/home/outsideCast.ts`: di jalan ruko jam tokoh paling cepat 2,5/1,3× (jalan cepat ±2,5 m/s, batas tahap 6). Kamera tetap mengikuti tokoh, jadi scroll yang lebih cepat membuat kamera tertinggal dari scroll.
  - `components/home/HomeTake.tsx` `STILL_FADES` beat 5 dan `tools/render/lib.mjs` `HP_AT` digeser ke timing baru (dipetakan per segmen).
- Dicek:
  - laju pasangan (median) 2,50 m/s di 1280×720 pada scroll 1, 2 dan 3,5 s per layar, di 375×812 dan 768×1024 (2 s per layar), dan di 360×640 build produksi; saat Heru mempercepat menjelang Kreatekno ±3,1–3,3 m/s;
  - tokoh tetap di tengah (di luar keyframe K5a.1 dan framing K5a.6 hanya 2–11 sampel melewati ±0,02 NDC);
  - jalan dari COMPANY ke Kreatekno ±21 s. Pada scroll 3,5 s per layar kamera selesai bersamaan dengan scroll (21,6 vs 22,7 s); pada 2 s per layar ±10 s sesudahnya, pada 1 s per layar ±16 s sesudahnya;
  - tautan `#cara-kerja` tetap mendarat dengan judul di tengah (pc dan HP);
  - typecheck, ESLint, Prettier (file situs yang diubah), `build` lulus; console hanya 404 skrip analytics Vercel lokal.
- Keputusan user: ketinggalan kamera dikurangi jadi ±3 s. Disetel ulang:
  - `timing.ts`: tiap gerak dan jeda jalan ruko 1,1 layar. Jalan ruko ±7,85 layar (±6,6 m per layar), take 22,7 layar;
  - `outsideCast.ts`: batas laju dinaikkan ke ±3 m/s (3/1,3× jam);
  - `STILL_FADES` dan `HP_AT` dipetakan lagi dari nilai sebelum issue #2 ke timing ini.
- Dicek ulang: laju median 3,00 m/s di 1280×720 (scroll 1 dan 2 s per layar), 375×812, 768×1024 dan 360×640 build produksi; 2,41 m/s di scroll 3 s per layar. Maksimum rata-rata 3 sampel 3,79 m/s (Heru mempercepat menjelang Kreatekno). Kamera selesai 2,9–3,0 s setelah scroll pada 2 s per layar (pc, HP, tablet, produksi), ±10,8 s pada 1 s per layar, dan bersamaan dengan scroll pada 3 s per layar. Tokoh tetap di tengah. `#cara-kerja` tetap mendarat dengan judul di tengah. Typecheck, ESLint, Prettier, `build` lulus.
- Belum: still fallback beat 5 belum dirender ulang; tes di HP Android sungguhan; konfirmasi user, commit dan penutupan issue.
- Keputusan user: penyetelan ini disimpan di branch lokal `issue-2-laju-jalan-ruko` (commit `d0923aa`: `timing.ts`, `outsideCast.ts`, `HomeTake.tsx`, `tools/render/lib.mjs` dan entri log ini; belum di-push, belum di-merge). Di `main` keempat file dikembalikan ke `698083d`: tokoh terikat langsung ke scroll tanpa tambahan panjang take, walaupun jalannya cepat. Dicek di build produksi 375×812: ±7,2 m/s pada scroll 2 s per layar, tokoh berhenti bersamaan dengan scroll dan tetap di tengah. Server 3300 menjalankan versi `main`.

### 2026-11-09 (investigasi issue GitHub #4: scroll leaflet dan binder)

- Lingkup permintaan: investigasi dan usulan solusi; belum implementasi. Pemeriksaan memakai source `main` dan build produksi lokal yang sudah tersedia, bukan build ulang. Pekerjaan Solusi yang belum di-commit tetap dipertahankan.
- Penyebab: `world/index.ts` menahan kamera di K3/K4 sampai opacity copy >= 0,99, lalu 1,5 detik lagi (batas tunggu 8 detik). `timing.ts` juga mengalokasikan hold K3 1,2 layar dan K4 1,5 layar. Animasi binder memakai jam 5,5 detik dengan batas laju 1,5×; copy baru muncul di fase akhir saat tangan beristirahat. Copy leaflet dan data semua tab binder sudah disediakan dari halaman awal, bukan diambil lewat jaringan saat beat tampil.
- Reproduksi Playwright `?hud`, setelah world dan cast siap: scroll dari 8,2 ke 12,7 layar pada 2 detik/layar. Kamera diam di K3 selama 1,92–2,07 detik dan K4 selama 5,13–5,16 detik pada 375×812, 768×1024, dan 1280×720. Di HP pada 1 detik/layar, kamera K4 diam 5,75 detik; viewport berhenti scroll pada 4,5 detik, kamera baru stabil di tujuan sekitar 10,28 detik. Permintaan jaringan selama pengukuran hanya chunk ruko dan AO ruko berikutnya; tidak ada permintaan copy K3/K4. Tidak ada pageerror. Bukti JSON dan skrip hanya di scratchpad visualizations. Pembacaan opacity pada tiga run pertama tidak memperhitungkan visibility; angka opacity tersebut tidak dipakai sebagai bukti keterlihatan. Run HP cepat sudah membaca keduanya.
- Usulan: hapus forced dwell K3/K4; hilangkan 2,7 layar hold sehingga take 18,8 menjadi 16,1 layar jika durasi move dipertahankan; sinkronkan fase props/tangan/copy dengan progress scroll yang ditampilkan agar copy siap ketika kamera tiba. Sesuaikan fade fallback, anchor dan tool stills yang memakai angka layar tetap. Perlu review keterbacaan dan interaksi tab saat pengunjung menghentikan scroll.
- Loading: pertahankan still hero dan persiapan GPU yang sudah ada (`initTexture`, `compileAsync`, warm draw). Perkuat readiness K0–K4 agar menunggu cast/tangan, font, AO dan warm-up selesai sebelum transisi live, dengan fallback bila gagal. Preload aset ruko berikutnya di latar selama intro; memuat seluruh website di awal tidak diperlukan untuk bug ini. Cache jaringan tidak menggantikan konstruksi geometri dan persiapan GPU pada sesi baru.
- Belum: implementasi, pengukuran sesudah perbaikan, visual QA solusi, tes jaringan lambat dan HP fisik. Tidak ada perubahan source aplikasi, komentar GitHub, commit, push, atau deploy.

### 2026-11-10 (verifikasi ulang investigasi issue GitHub #4)

- Lingkup: memeriksa ulang temuan 9 Nov terhadap kode `HEAD` (698083d) dan build produksi `HEAD` yang dibuat terpisah dari working tree (worktree sementara di scratchpad, port 3400, sudah dihapus). Skrip ukur ditulis baru, terpisah dari `tools/render/issue4.mjs`, dan hanya ada di scratchpad: posisi dan rotasi kamera per frame, opacity dan visibility copy, request jaringan. Viewport 375×812 (mobile), 768×1024 (mobile) dan 1280×720; scroll rata 8,2 → 12,7 layar pada 2 dan 1 detik per layar.
- Terbukti dari kode `HEAD`: dwell di `world/index.ts` (`DWELL_S` 1,5, `DWELL_MAX_S` 8, titik K3 `fade.leaflet` dan K4 `fade.page` >= 0,99); hold K3 1,2 dan K4 1,5 layar di `timing.ts` (take 18,8); jam beat 4 `B4_SECONDS` 5,5 dengan batas `PACE` 1,5×, copy halaman binder baru muncul di fase `rest` (0,88–1).
- Pengukuran ulang (kamera diam selagi scroll masih jalan): K3 2,04–2,12 s dan K4 5,12–5,14 s pada 2 s/layar, sama dengan angka 9 Nov. Pada 1 s/layar K3 1,59–1,64 s dan K4 5,72–6,70 s; kamera baru diam di tujuan 5,7–6,9 s setelah scroll berhenti. Tidak ada pageerror.
- Koreksi tafsiran: angka K3 dan K4 tadi mencakup hold bawaan, bukan dwell saja. Hold K3 1,2 layar sudah membuat kamera diam ±2,4 s pada 2 s/layar. Dibanding waktu lepas tanpa dwell (akhir hold + lag pegas ±0,25 s), dwell menambah: K3 ±0 s pada 2 s/layar dan ±0,9 s pada 1 s/layar; K4 ±2,3–2,5 s pada 2 s/layar dan ±5,1–6,2 s pada 1 s/layar. Jadi penambah utama adalah dwell K4, karena menunggu sampul binder selesai terbuka.
- Klaim jaringan terbukti: teks leaflet dan keempat tab binder (termasuk isi tab Klinik) sudah ada di HTML awal. Selama scroll hanya ada request AO ruko berikutnya (`row-*.png`) dan satu chunk; tidak ada request copy. Copy terlambat karena menunggu animasi, bukan unduhan, jadi preload dan cache saja tidak memperbaiki issue ini.
- Catatan keputusan: hold K3 1,2 dan K4 1,5 berasal dari durasi tahap 5 yang disetujui user, sedangkan dwell dari masukan 7 Nov. Issue hanya membatalkan dwell. Menghapus hold juga (perbaikan di working tree) mengubah durasi yang sudah disetujui, jadi perlu persetujuan user.
- Belum: pengukuran build perbaikan di working tree, cek visual, tes HP fisik. Tidak ada perubahan source, komentar GitHub, commit atau push.

### 2026-11-10 (issue GitHub #4: verifikasi perbaikan, dwell dan hold dihapus)

- Keputusan user: dwell dan hold K3/K4 dihapus. Perbaikan yang sudah ada di working tree dipakai: `timing.ts` (hold K3 1,2 dan K4 1,5 dihapus, take 16,1 layar), `world/index.ts` (dwell dihapus; jam beat 3–4 mengikuti scroll yang tampil, tanpa batas laju; tampil live setelah cast, tangan close-up, logo leaflet, font, AO dan warm-up siap; ruko dimuat di latar 0,8 s setelah tampil; dispose dan abort), `counterCast.ts`, `counterProps.ts` (`ready` logo leaflet), `core/ao.ts` (abort), `HomeTake.tsx` (angka stills dan copy fallback ikut take baru, batas boot 20 s ke stills, mulai setelah first paint), `tools/render/lib.mjs` (`HP_AT`).
- Dicek: `npm run typecheck` dan ESLint lulus; Prettier lulus untuk file situs (`tools/render/lib.mjs` sudah tidak lolos Prettier sejak HEAD, bukan dari perbaikan ini). `npm run build` lulus; `site-prod-3300`.
- Ukur (skrip scratchpad yang sama dengan verifikasi HEAD, scroll 8,2 → 10,0 layar, setara 8,2 → 12,7 di take lama): kamera tidak pernah diam selagi scroll berjalan di 375×812, 768×1024, 1280×720; kamera berhenti di tujuan 1,05–1,15 s setelah scroll berhenti (HEAD 2,1–6,9 s). Tidak ada request jaringan selama scroll (AO ruko sudah dimuat saat intro), tidak ada pageerror.
- Temuan baru, keterbacaan: tanpa hold, copy tampil penuh hanya di rentang scroll sempit. Leaflet 8,63–8,81 layar (0,17 layar; 0,34 s pada 2 s/layar), binder 9,33–9,84 (0,5 layar; ±1 s). HEAD: leaflet tampil penuh ±3,2 s dan binder ±2 s. Frame diam di K3 dan K4 (hp dan pc) rapi; di 8,95 leaflet sudah hilang dan binder masih tertutup. Screenshot hanya di chat.
- Belum: keputusan user soal keterbacaan (tanpa hold atau hold pendek tanpa dwell), komentar GitHub, tes HP fisik, commit, push.

### 2026-11-10 (issue GitHub #4: hold pendek tanpa dwell)

- Keputusan user: hold pendek tanpa dwell. `timing.ts`: hold K3 0,4 dan K4 0,5 layar (sebelum issue 1,2 dan 1,5); take 17,0 layar. Angka layar tetap ikut digeser: `HomeTake.tsx` `STILL_FADES` (K4 9,05–9,5; K4.1 dan seterusnya +0,9 dari versi tanpa hold) dan `STILL_COPY.page` 9,4–9,6; `tools/render/lib.mjs` `HP_AT` +0,9; `tools/render/issue4.mjs` take 17,0, rentang scroll 8,2–10,9, binder fallback di 9,6. Turunan lain (`B5`, `keyHoldStart`, beat 3–4) dihitung dari segmen.
- Dicek: typecheck, ESLint, Prettier (file situs dan `issue4.mjs`), `npm run build` lulus. Ukur 8,2 → 10,9 layar di 375×812, 768×1024, 1280×720: kamera hanya diam selama hold (K3 0,82 s, K4 1,0 s pada 2 s/layar); berhenti 1,03–1,15 s setelah scroll berhenti; copy leaflet penuh 0,58 layar (1,15 s pada 2 s/layar), binder 1,0 layar (2,0 s); tanpa request jaringan dan pageerror. `issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25 lulus. Run pertama `issue4.mjs` sekali gagal di scroll mundur 1 s/layar hp-small karena satu frame macet ±2 s; tidak terulang di 6 percobaan terpisah (frame terburuk 17–44 ms) maupun di 2 run penuh berikutnya. Visual K3/K4 hp dan pc rapi; di tengah transisi K3 → K4 frame sempat kosong dan saat naik ke K4.1 copy binder terlihat terbalik, keduanya sudah ada sebelum perbaikan. Screenshot hanya di chat.
- Komentar Penyebab, Perbaikan, Dicek, Belum dikirim di issue #4 (issuecomment-6754389670).
- Belum: tes HP fisik dan konfirmasi user, commit, push, tutup issue.

### 2026-11-10 (issue GitHub #4: rencana loading screen dan kunci scroll)

- Masukan user: perlu loading screen yang mencegah scroll sebelum world siap. Sekarang selama mode `boot` halaman bisa discroll; pengunjung melewati take dengan still K0 diam, lalu world melompat ke posisi scroll saat siap.
- Ukur (build `site-prod-3300`, hold pendek): browser pane biasa di laptop (16 core): JS siap ±1,9 s, world mulai dimuat 5,3 s (menunggu idle), mount 7,0 s, AO 8,4 s, cast dan tangan 9,9 s, live 14,4 s (kompilasi shader dan warm ±4,5 s). Playwright headless GPU tanpa cache: CPU 1× live 12,4–15,7 s; CPU 4× (setara HP murah) mount 15,5 s, AO 18,8 s, cast belum selesai saat `BOOT_TIMEOUT_MS` 20 s habis, jadi jatuh ke stills. Batas 20 s ini berasal dari perbaikan issue #4 di working tree; `main` belum punya batas.
- Riset: `overflow: hidden` pada html dan body ditambah `scrollbar-gutter` untuk menghindari geser layout; iOS Safari perlu cadangan (`touchmove`/`wheel` preventDefault) karena overflow pada body tidak selalu dihormati; loader memakai `role="progressbar"`, `aria-valuenow` dan `aria-busy` pada area yang dimuat; reduced motion tanpa animasi. Sumber: webflow.com/blog/prevent-page-scroll-webflow-modal, pqina.nl/blog/how-to-prevent-scrolling-the-page-on-ios-safari, gsap.com/docs/v3/HelperFunctions/helpers/stopOverscroll, design.sis.gov.uk/components/skeleton/accessibility, modus.trimble.com/elements/progress-bars.
- Keputusan user: hero K0 dan headline tetap tampil, ditambah bar progres persentase kecil ("Memuat 60%"); scroll dikunci, paling lama 15 s sejak halaman dibuka, lalu dilepas ke stills; boot dipercepat dulu (mulai tanpa menunggu idle, shader dikompilasi paralel selama tokoh dibangun) dengan target laptop di bawah 8 s; semuanya masuk perbaikan issue #4.
- Belum: rencana implementasi disetujui user, implementasi, pengukuran.

### 2026-11-10 (issue GitHub #4: loading screen, kunci scroll, boot dipercepat)

- Disetujui user ("Ya, kerjakan"): rencana di entri sebelumnya.
- Profil boot (`performance.mark` `take:*` dan `world:*`, Playwright headless GPU, browser baru tiap run): laptop CPU 1× world tampil 5,2–5,8 s; angka 14,4 s pagi ini dari pane browser aplikasi Claude yang berbagi CPU, bukan wakil pengunjung. CPU 4×: 16–28 s; waktu habis di menunggu hydration/idle (1,7–12 s), set 3–5 s, AO 3–6 s, cast 4–5 s, shader ±3 s setelah cast.
- `world/index.ts`: `onProgress` (bobot per langkah: sets, aoExt, aoRoom, tiap tokoh, hands, props, fonts, compile, blur, draw; tiap langkah sekali, ada `performance.mark("world:<langkah>")`); shader set dikompilasi setelah AO set selesai sambil cast dibangun (`warm()` awal), `warm(true)` terakhir hanya sisa program cast. Sesudahnya kompilasi setelah cast 0,5–1,2 s di CPU 4× (sebelumnya ±3 s).
- `HomeTake.tsx`: world mulai dimuat di frame pertama setelah hydration (tanpa `requestIdleCallback`); batas `BOOT_LIMIT_MS` 15 s dihitung dari awal navigasi (menggantikan 20 s dari `start`), lalu stills; bar progres ditulis langsung ke DOM (2% mulai, 8% kode world, sisanya dari `onProgress`); `bootUnlock()` saat live, stills, atau unmount; `performance.mark` `take:start/imported/mounted/live`.
- `components/home/bootLock.ts` (baru) dan `HomeStage.tsx`: skrip inline sebelum take mengunci scroll (`html[data-booting]`, `overflow: hidden` + `scrollbar-gutter: stable` di `stage.css`; cadangan iOS: `wheel`, `touchmove`, tombol scroll dibatalkan kecuali di dialog menu dan kontrol). Tidak aktif untuk reduced motion dan `?lab/?shot/?bake`. Lepas sendiri 1 s setelah batas kalau halaman tidak pernah hydrate. `app/[locale]/layout.tsx`: `suppressHydrationWarning` pada `<html>` karena atribut ini dipasang sebelum hydration.
- Loader: `.take-loader` (`role="progressbar"`, label `home.stage.loading` "Memuat"/"Loading" + persen), pil putih di tengah bawah stage; di 9:16 di bawah header karena kartu hero mengisi bagian bawah (versi pertama menutupi tombol "Lihat layanan"). Disembunyikan tanpa JS, reduced motion, dan setelah selesai.
- Dicek: typecheck, ESLint, Prettier, build lulus. Tes kunci (skrip scratchpad, browser baru tiap profil): pc live 8,0 s, HP CPU 1× 8,9 s, HP CPU 4× 12,2 s, HP CPU 6× stills di 15,9 s; selama boot scroll roda, End/PageDown/Space dan usapan jari tertahan; bar naik monoton; setelah selesai kunci lepas, bar hilang, bisa scroll; reduced motion tidak dikunci; `?k=K3` tetap di K3 selama terkunci; tanpa pageerror. Screenshot loader hp/pc/EN hanya di chat.
- Regresi: `tools/render/issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25 lulus pada build ini.
- Belum: tes HP fisik dan konfirmasi user, komentar tambahan di issue #4 (loading screen), commit, push, tutup issue. Bobot `onProgress` diukur di laptop; di HP bar bisa melompat di tahap tokoh.
- Dikonfirmasi user setelah tes di HP. Commit `bbaf906` ke `main` (Refs #4; hanya file issue #4, `messages` hanya kunci `loading`, `PLAN.md` hanya entri log issue #4; isi index lolos typecheck, ESLint dan build sendiri), push memicu deploy Vercel. Komentar tambahan loading screen dikirim (issuecomment-6768157696) dan issue #4 ditutup completed, dicek lewat API.

### 2026-11-10 (tes UX Home di desktop dan HP)

- Permintaan user: tes UX dan cari issue di web dan HP, dengan 5 temuan awal (scroll K0 → K1, Heru berbalik dan membuka pintu, keluar COMPANY terlalu cepat, Bu Dewi menembus pintu, kamera ruko terlalu besar). Tanpa perubahan kode.
- Cara: build produksi working tree (kode Home sama dengan `main`, kecuali refactor rambut Heru untuk Solusi), `site-prod-3300` jalan di port 3301. Skrip Playwright di scratchpad: scroll rata seluruh take 2 s per layar (1280×720 dan 375×812) dengan posisi kamera, pinggul dan kepala Heru dan Bu Dewi, serta sudut kedua daun pintu COMPANY per frame; scroll cepat K1 → K2 (pc 1 s, HP 0,6 s per layar); panel Cara kerja utuh di layar per 0,02 layar (pc, 375×812, 360×640); frame di 30 titik pc dan HP (hanya di chat).
- Terukur:
  1. K0 → K1: 1,9 layar sampai hold K1 (pc ±14 notch roda, 1080p ±20).
  2. Heru: hold K1 berakhir di 2,2, pintu mulai terbuka 3,02 dan terbuka penuh 3,33, jadi ±1,1 layar untuk ±2 s aksi.
  3. K4.1 → K4.2: kamera 15,8 m/layar (pc) dan 20,3 m/layar (HP), tercepat di take (bagian lain 1–14). Kamera keluar pintu 0,77 s setelah K4.1 pada 2 s/layar, lalu fasad kosong ±1,1 layar sampai Heru keluar.
  4. Daun kanan COMPANY sudah menutup di 11,89; Bu Dewi melewati bidang pintu di 12,94 pada x 0,37–0,38 (bentang daun kanan) dengan daun kanan 0. Heru memegang daun kiri di x −0,49.
  5. Truck 12–14 m/layar, Bu Dewi median 7,1 m/s pada 2 s/layar (±5,5× jalan normal), sama dengan temuan issue #2 dibuka lagi (penyetelan masih di branch lokal `issue-2-laju-jalan-ruko`).
- Temuan tambahan: scroll cepat K1 → K2 membuat kamera menembus pintu yang masih tertutup (daun kanan 0 di HP, −0,35 di pc) dan mendahului Heru, yang masih di trotoar; di HP setiap panel Cara kerja utuh di layar hanya 0,06–0,08 layar dan tidak ada yang utuh di hold K5a.2–K5a.4 (pc 0,72–1,3 layar); frame kosong di tengah K3 → K4 dan copy binder terbalik saat naik ke K4.1 (sudah tercatat 10 Nov, belum dibuat issue); kamera 0,49 m dari kepala Heru saat masuk pintu (punggung Heru mengisi frame HP).
- Atas permintaan user ("ya buat semua"), 9 issue dibuat di GitHub lewat Chrome dengan login user, teks saja tanpa screenshot: #5 K0 → K1, #6 Heru berbalik dan pintu, #7 keluar COMPANY, #8 Bu Dewi menembus pintu, #9 kamera ruko (CR), #10 scroll cepat K1 → K2, #11 panel Cara kerja di HP, #12 frame kosong K3 → K4 dan binder terbalik, #13 kamera dekat Heru (CR). Dicek lewat API: kesembilannya open.
- Keputusan user untuk #9: branch lokal `issue-2-laju-jalan-ruko` diabaikan. Usulan user, kamera 3–4 m per layar, dicatat di #9 beserta dampaknya: jalan ruko ±49 m jadi 12,3–16,3 layar (take 17,0 → 25,2–29,3), laju jalan 1,5–2,0 m/s pada 2 detik per layar. Panjang tambahan ini belum diputuskan.
- Belum: perbaikan issue #5–#13, tes di HP fisik.

### 2026-11-10 (issue GitHub #5: K0 → K1 dipendekkan)

- Issue #5: dari hero di billboard (K0) sampai Heru di pintu COMPANY (K1) butuh 1,9 layar. Diukur ulang di build produksi (scroll rata 2 s/layar, skrip scratchpad, posisi kamera, headline dan kartu hero per frame): kamera baru mulai turun di 1,10 layar dan tiba di K1 di 1,96 layar pada 1280×720 (1.411 px, ±14 putaran roda), 1920×1080 (2.130 px), 768×1024, 375×812 (1.594 px) dan 360×640. Penyebab: hold K0 0,9 + crane 1,0 layar di `timing.ts`. Copy hero dibaca saat halaman diam di posisi 0 (scroll terkunci selama loading), jadi hold panjang hanya menunda efek scroll.
- Keputusan user: K0 → K1 1,0 layar (hold 0,3 + crane 0,7, pilihan yang direkomendasikan). Instruksi user lewat sesi induk: pertanyaan berikutnya di issue ini memakai rekomendasi; tidak ada pertanyaan lanjutan.
- Diubah:
  - `takes/home/timing.ts`: hold K0 0,9 → 0,3, crane K0 → K1 1,0 → 0,7; take 17,0 → 16,1 layar.
  - `components/home/HomeTake.tsx`: `HERO_OUT` dihitung dari segmen (akhir hold − 0,05 sampai sepertiga awal crane; sekarang 0,25–0,545, sebelumnya 0,85–1,25), jadi kartu hero HP tetap memudar di akhir hold dan tombol hero tetap disembunyikan setelahnya. `STILL_FADES` K1 dipetakan ke crane baru (0,51–0,93), lainnya −0,9; `STILL_COPY` −0,9.
  - `tools/render/lib.mjs` `HP_AT` −0,9; `tools/render/issue4.mjs` take 16,1, rentang 7,3–10,0, fallback leaflet 7,7 dan binder 8,7.
  - Tidak diubah: burung (`craneAt` relatif ke crane, keluar di 35% awal), still K0 dan crossfade (kamera hold sama), tautan `#layanan`/`#cara-kerja` (dihitung dari segmen), Heru berbalik dan pintu (#6, #10).
- Dicek:
  - ukur ulang di build produksi (port 3302): kamera mulai turun 0,48–0,49 layar dan tiba di K1 1,08–1,09 layar di kelima viewport (1280×720 784 px ±8 putaran, 1920×1080 1.177 px, 375×812 880 px). Kartu hero HP penuh sampai 0,27 layar, hilang di 0,53; headline HP lepas dari billboard 0,82–1,00. Tanpa pageerror;
  - frame PC dan HP di 0, 0,3, 0,45, 0,55, 0,7, 0,85 dan 1,15 layar (hanya di chat): hero utuh selama hold, burung keluar saat crane, Heru di K1;
  - still dirender dari build baru dan dibandingkan dengan `site/public/stills/`: K0–K5a.1 dan K5a.6 sama (selisih rata-rata 1,5–3,1 dari kompresi WebP). K5a.2–K5a.4 berbeda karena still itu masih framing per panel dari sebelum issue #2, bukan karena perbaikan ini. Still tidak dirender ulang;
  - `#layanan` mendarat di K3 (7,9) dengan copy leaflet tampil, `#cara-kerja` di 12,56 dengan judul di layar (1280×720, 768×1024, 375×812);
  - `tools/render/issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25 lulus; typecheck, ESLint, Prettier (`tools/render/lib.mjs` sudah tidak lolos Prettier sejak HEAD), `npm run build` lulus.
- Dikonfirmasi user setelah tes di HP ("Ok tested", diteruskan sesi induk). Di-commit ke `main` (Refs #5; hanya `timing.ts`, `HomeTake.tsx`, `tools/render/lib.mjs`, `tools/render/issue4.mjs` dan entri log ini; pekerjaan Solusi dan entri tes UX 10 Nov tidak ikut), lalu di-push.
- Belum: komentar Penyebab/Perbaikan/Dicek/Belum di issue #5 dan penutupan issue, karena Claude in Chrome tidak tersambung dan browser bawaan belum login GitHub (draf komentar di scratchpad sesi).

### 2026-11-11 (issue GitHub #6 dan #10: Heru berbalik dan pintu, kamera menunggu Heru)

- Issue #6: setelah K1, Heru berbalik dan membuka pintu butuh terlalu banyak scroll. Issue #10: pada scroll cepat kamera menembus pintu yang belum terbuka dan mendahului Heru. Diukur ulang setelah #5 (build produksi, skrip scratchpad, kamera, pinggul Heru dan daun pintu per frame): dari akhir hold K1 sampai pintu terbuka penuh 1,24 layar (1280×720), 1,26 (768×1024), 1,34 (375×812) pada 2 s/layar. Scroll cepat: daun kanan −0,17 rad (pc, 1 s/layar) dan 0 (HP, 0,6 s/layar) saat kamera lewat, Heru masih di trotoar.
- Penyebab: jam Heru ±4,7 s dibentang rata di gerak 2,0 layar; jam mengikuti scroll yang sudah diredam, lalu diredam lagi `FOLLOW` 3,5 (±0,57 s) dan dibatasi 1,5×; kamera maju mengikuti scroll, bukan jam Heru.
- Keputusan user: gerak K1 → K2 1,2 layar, #10 ikut diperbaiki, laju Heru di pintu sampai 2×.
- Diubah:
  - `takes/home/timing.ts`: gerak K1 → K2 2,0 → 1,2; take 16,1 → 15,3 layar.
  - `takes/home/heru.ts`: `heruClock` sedikit lebih cepat di awal (`LEAD` 0,2) dengan kebalikan `heruClockP`; `followDoorClock` (laju 2×, pegas 6) untuk pintu, `followClock` jalan ruko tetap 1,5×/3,5; `heruGate`: kamera paling jauh 0,15 layar dari posisi jam Heru sampai ia selesai (lepas 0,15 s dari ujung jam).
  - `world/index.ts`: jam Heru mengikuti `target` (scroll), kamera menuju `heruGate`; setelah menunggu, kamera mengejar scroll paling cepat 2 layar/s (`CATCH_UP`); `jump` mengatur ulang.
  - `components/home/HomeTake.tsx`: `STILL_FADES` K2 dipetakan ke gerak baru (1,72–2,38), lainnya −0,8; `STILL_COPY` −0,8. `tools/render/lib.mjs` `HP_AT` −0,8; `tools/render/issue4.mjs` take 15,3, rentang 6,5–9,2, fallback leaflet 6,9 dan binder 7,9.
- Dicek:
  - 2 s/layar: pintu penuh 0,63 layar setelah hold di pc, tablet dan HP; K2 1,2 layar setelah hold; kamera berhenti 0,6–0,7 s setelah scroll (sama dengan sebelum); saat kamera lewat pintu daun terbuka penuh dan Heru 1,1–1,2 m di dalam (sebelumnya 0,2–0,4); jarak kamera ke kepala Heru paling dekat 0,93–1,0 m (sebelumnya 0,47–0,49);
  - scroll cepat maju dan mundur (pc 1 s, HP 0,6 s/layar) dan swipe jauh sampai 5,5: tidak ada frame kamera di ambang pintu dengan daun < 1,2 rad (sebelumnya 6–7 frame); kamera tiba 1,8 s (pc) dan 2,5 s (HP) setelah scroll berhenti, karena menunggu Heru; scroll mundur mengembalikan Heru ke K1 dan pintu tertutup;
  - frame pc dan HP scroll rata dan cepat dicek visual (hanya di chat);
  - `#layanan` mendarat di 7,1 (K3), `#cara-kerja` di 11,76 dengan judul terlihat (1280×720, 768×1024, 375×812);
  - `tools/render/issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25 lulus; typecheck, ESLint, Prettier (kecuali `tools/render/lib.mjs`, sudah tidak lolos sejak HEAD), `npm run build` lulus; console hanya 404 skrip analytics Vercel lokal.
- Temuan, belum diperbaiki: swipe sangat cepat melewati K2.1 → K2.2 masih memotong whip pan saat masuk hold K2.2 (kamera melompat ±0,5 m dalam satu frame). Pola ini sudah ada sebelum perbaikan (hold K2.2 tidak menunggu whip yang berjalan dengan waktu).
- Belum: komentar di issue #6 dan #10 (Chrome tidak tersambung; draf di scratchpad sesi), tes HP fisik, konfirmasi user, commit, push, tutup issue. Still tidak dirender ulang (kamera hold sama).
- Dikonfirmasi user ("Ok, commit dan push"). Di-commit ke `main` (Refs #6, Refs #10; hanya `timing.ts`, `heru.ts`, `takes/home/index.ts`, `world/index.ts`, `HomeTake.tsx`, `tools/render/lib.mjs`, `tools/render/issue4.mjs` dan entri log ini; pekerjaan Solusi dan entri tes UX 10 Nov tidak ikut).

### 2026-11-11 (issue GitHub #14: tangan Bu Dewi di binder, komentar #5)

- Masukan user (tangkapan layar tampak atas K4, hanya di chat): tangan close-up Bu Dewi terlalu jauh dari badannya, jadi lengannya terlihat putus saat discroll. Dibuat issue #14 lewat Chrome dengan login user. Permintaan pertama: tangan kanan Bu Dewi ke sisi lain binder, tangan Heru diganti tangan kiri di sisi berlawanan. Lalu direvisi user, dan revisinya dikomentari di #14: tangan Bu Dewi tidak dipindah ke dekat binder, tangan Heru tetap seperti sekarang. Kode terkait: `HAND_AT` di `sets/counterProps.ts` (`rest` Bu Dewi `tip [-0.25, -0.075]`).
- Chrome tersambung lagi, jadi komentar Penyebab, Perbaikan, Dicek, Belum dari sesi issue #5 dikirim ke #5 (dicek lewat API: 1 komentar). Issue #5 belum ditutup karena commit `b60c561` belum di-push (ditunda user).
- Belum: perbaikan #14; push `b60c561` dan penutupan #5.

### 2026-11-11 (issue GitHub #8: Bu Dewi keluar lewat daun kanan yang terbuka)

- Issue #8: saat keluar dari COMPANY, Bu Dewi menembus daun kanan yang sudah tertutup. Direproduksi di build produksi (skrip scratchpad, Playwright `?hud`, scroll rata 2 s/layar dari 9 sampai 12,5): daun kanan menutup di 10,0–10,2 layar setelah kamera keluar; Bu Dewi melewati bidang pintu di 11,24 pada x 0,37–0,40 dengan daun kanan 0; jarak tubuhnya ke daun 0,00 m. Sama di 1280×720, 768×1024 dan 375×812. Frame PC dan HP (hanya di chat): ia muncul dari balik kaca daun kanan.
- Penyebab: `world/index.ts` menutup daun kanan saat kamera mundur keluar (video k4.2 - k4.1), dan tidak ada yang membukanya lagi. Heru hanya membuka daun kiri dan berdiri di separuh kiri, sedangkan jalur `D1` Bu Dewi lewat separuh kanan. Di video k5a.1 - k4.2 kedua daun terbuka: Heru di kiri menahan daun kiri, Bu Dewi keluar lewat kanan.
- Keputusan user: daun kanan dibuka lagi, terbuka bersama daun kiri tanpa tangan yang terlihat menariknya (pilihan yang direkomendasikan).
- Diubah:
  - `takes/home/outsideCast.ts`: `rightLeafOpen(c)` (0–1) dari jam keluar, dengan jadwal yang sama dengan daun kiri (`T.leafOpen`, `T.leafShut`);
  - `world/index.ts`: daun kanan = `h.door × max(tutup oleh kamera, rightLeafOpen)`. K4.2 tetap pintu tertutup. Jalur tokoh, timing kamera dan daun kiri tidak berubah.
- Dicek (build produksi, port 3100):
  - scroll rata 2 s/layar di 1280×720, 768×1024 dan 375×812: daun kanan terbuka lagi di 10,70 dan penuh (−1,45) di 10,92, bersama daun kiri; Bu Dewi lewat di 11,24 dengan daun kanan −1,45; jarak terdekat titik tubuhnya ke daun kanan 0,20–0,23 m (sebelumnya 0); kedua daun tertutup di 11,36;
  - scroll cepat (PC 1 s/layar, HP 0,6 s/layar): daun penuh di 11,23 / 11,29, Bu Dewi lewat di 11,31 / 11,41 dengan daun terbuka, jarak 0,22–0,23 m;
  - scroll mundur (PC dan HP 2 s/layar, HP 0,6 s/layar): daun membuka lagi lalu tokoh kembali, seperti putaran balik;
  - frame PC dan HP di 10,3 (K4.2 pintu tertutup), 10,8–11,1 (kedua daun terbuka, Bu Dewi di separuh kanan) dan 11,42 (tertutup) dicek visual, hanya di chat;
  - `tools/render/issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25; typecheck, ESLint, Prettier (file yang diubah) dan `npm run build` lulus.
- Temuan, sudah ada sebelum perbaikan: saat scroll mundur 2 s/layar, jam keluar tertinggal dari scroll, lalu di-reset ke 0 begitu scroll < `K42_PASS` (`stepOutClock`). Akibatnya di ±10,3 layar Heru dan Bu Dewi yang masih di ambang pintu hilang dalam satu frame dan pintu langsung tertutup, padahal kamera masih di depan fasad. Dulu yang ikut menutup mendadak hanya daun kiri; sekarang daun kanan juga.
- Komentar Penyebab, Perbaikan, Dicek, Belum dikirim di issue #8 lewat Chrome (issuecomment-6782596150).
- Revisi user ("pintunya terbuka keluar dua duanya"; jawaban: hanya saat keluar, beat 1 tetap): daun kanan sekarang membuka ke luar seperti daun kiri saat keduanya keluar (`rightLeaf`, sudut +1,4 rad). Di beat 1 Heru tetap mendorongnya ke dalam, dan saat kamera keluar daun tetap menutup dari dalam. Karena ujung daun kanan yang terbuka sampai z 0,83, jalur `D1` Bu Dewi lurus keluar di x ±0,36 sampai z ±1,2 baru belok ke kanan (sebelumnya belok dari z 0,45). Jalannya ±0,3 m lebih panjang, jadi jadwal jam keluar sesudahnya (`T.h2`, `leafShut`, `d2`, ...) bergeser ±0,2 s.
- Dicek ulang (build produksi, port 3100): scroll rata 2 s/layar di PC, tablet dan HP, mundur di PC dan HP, cepat di PC 1 s/layar dan HP 0,6 s/layar (maju dan mundur). Daun kanan terbuka ke luar di 10,69 dan penuh (+1,4) di 10,91, bersama daun kiri. Bu Dewi lewat di 11,23–11,39 dengan kedua daun terbuka penuh. Jarak terdekat titik tubuhnya ke daun kanan 0,16–0,19 m (versi pertama belokan ini 0,06–0,11 m, jadi belokan digeser) dan ke daun kiri ≥ 0,89 m. Jarak 3D ke Heru tetap 0,20 m, sama dengan sebelum perbaikan. Frame PC dan HP dicek visual (hanya di chat). `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25, typecheck, ESLint, Prettier dan `build` lulus. Lompatan saat scroll mundur di ±10,3 layar (temuan di atas) tetap ada.
- Komentar revisi dikirim di issue #8 (issuecomment-6783124647).
- Keputusan user: "Commit saja". Di-commit ke `main` (Refs #8; hanya `world/index.ts`, `takes/home/outsideCast.ts` dan entri log ini; pekerjaan Solusi dan entri log lain tidak ikut). Belum di-push; issue #8 tetap open sampai push.
- Belum: still K5a.1 tidak dirender ulang (daun kanan di still masih tertutup); tes di HP Android sungguhan; konfirmasi user, commit, push, tutup issue.

### 2026-11-11 (issue GitHub #11: kartu Cara kerja di 9:16, dibatalkan)

- Issue #11 diukur ulang di build produksi (take 15,3, cek tiap 0,02 layar): panel Cara kerja utuh 0,06–0,08 layar di 375×812 dan 360×640, 0,16–0,2 di 768×1024, 0,72–1,3 di 1280×720. Penyebab: kamera mengikuti tokoh ±14,4 m per layar, panel berjarak 7,05 m dan di 9:16 mengisi 85% lebar. Teks panel HP sudah di batas minimum 16/13 px; panel paling kecil 75% lebar sebelum teks meluap.
- Pilihan yang ditawarkan: A kartu di 9:16, B lensa lebih lebar + kamera menempel ke panel, C lensa lebih lebar saja, D menunggu #9. User memilih A (potret, panel 3D kosong). Dibangun dan diukur: kartu utuh 0,42–0,48 layar di HP dan tablet, PC tidak berubah. Komentar dikirim di issue #11 (issuecomment-6784027437).
- Keputusan user: perubahan dibatalkan. `world/index.ts`, `stage.css` dan `Journey.tsx` dikembalikan ke HEAD. Issue #11 tetap open; komentar di issue masih menyebut perbaikan A.

### 2026-11-11 (issue GitHub #14: tangan Bu Dewi kembali ke badannya di K3 → K4)

- Issue #14 (revisi user di komentar: tangan Bu Dewi tidak ke samping binder, tangan Heru tetap). Direproduksi di build produksi (port 3300, skrip scratchpad, Playwright `?hud`, posisi tiap 0,1 layar): di tampak atas lengan bawah kanan Bu Dewi dilipat dan diganti tangan close-up, yang ujung lengan bajunya berjarak 0,27 m (PC) / 0,17 m (HP) dari sikunya di K3, lalu 0,55 / 0,35 m setelah tangannya pindah ke samping binder di K3 → K4. Di K3 dan jeda K4 celah itu di luar frame; saat kamera naik dan berputar ke K4.1 (8,9–9,02 layar) tangan close-up masih tampil, jadi lengannya terlihat putus (lengan dari atas di kiri binder, badan di kanan atas), di PC dan HP.
- Keputusan user: pilihan A (tangan kembali ke badannya, keluar frame, lengan asli utuh lagi).
- Diubah:
  - `sets/counterProps.ts`: saat Bu Dewi melepas leaflet (`letGo`, 0–35% beat 4) tangan close-up-nya ditarik mundur 0,5 m menyusuri lengan bajunya (`DEWI_DRAW_BACK`) sampai keluar dari bawah frame, lalu dimatikan; `HAND_AT.dewi.rest` dihapus.
  - `takes/home/counterCast.ts`: `dewiCloseHand(s, k4)` (dari memegang sudut leaflet sampai `letGo` selesai); `dewiPose3` mengembalikan tangan kanan aslinya ke konter di depannya (pose K2) saat melepas, bukan ke samping binder.
  - `world/index.ts`: lengan bawah Bu Dewi dilipat hanya selama `dewiCloseHand`.
  - `site/public/stills/pc/k4.webp` dirender ulang (tanpa tangan Bu Dewi). K4 HP sama persis; K4.1 tidak dirender ulang (selisihnya gelembung pikiran issue #3, bukan dari perbaikan ini).
  - Tangan Heru, kamera, timing dan copy tidak berubah.
- Dicek (build produksi, port 3300):
  - posisi tiap 0,05 layar 7,2–9,2 di 1280×720, 768×1024 dan 375×812: tangan close-up keluar frame di 7,40 dan dimatikan di ±7,51; jeda K4 tanpa tangan Bu Dewi dan ujung jari tangan aslinya tidak masuk frame (pergelangan di 1,59 / 1,25 / 1,08 tinggi layar); naik ke K4.1 lengannya utuh;
  - scroll mulus maju lalu mundur 7,0 ↔ 9,3 (2 s/layar di ketiga viewport, 1 s/layar PC, 0,6 s/layar HP): 0 frame tangan muncul atau hilang di dalam frame; lipatan lengan selalu sejalan dengan tangan close-up; tanpa pageerror;
  - frame PC, tablet dan HP dicek visual (hanya di chat);
  - `tools/render/issue4.mjs` 73/73 dan `issue4-loading.mjs` 25/25; typecheck, ESLint, Prettier (file yang diubah) dan `npm run build` lulus.
- Komentar Penyebab, Perbaikan, Dicek, Belum dikirim di issue #14 lewat Chrome (issuecomment-6787693135).
- Keputusan user: "Ok, commit saja". Di-commit ke `main` (Refs #14; hanya `world/index.ts`, `sets/counterProps.ts`, `takes/home/counterCast.ts`, still `pc/k4.webp` dan entri log ini; pekerjaan Solusi dan entri log lain tidak ikut). Belum di-push; issue #14 tetap open sampai push.
- Belum: tes di HP Android sungguhan, push, tutup issue.

### 2026-11-11 (push perbaikan issue dan penutupan issue)

- Atas permintaan user ("push ke main issue yang sudah ada commitnya, dan close ticket di github"): 4 commit lokal di-push ke `origin main` (`bbaf906..d0b806f`): `b60c561` (#5), `a1fac38` (#6, #10), `5299060` (#8), `d0b806f` (#14). Sebelum push dicek: isinya hanya file perbaikan, entri log, dan still `site/public/stills/pc/k4.webp` yang dirender ulang dari scene sendiri; tidak ada file Solusi atau `refs/`. Push memicu deploy Vercel.
- Komentar Penyebab, Perbaikan, Dicek, Belum untuk #6 dan #10 (draf dari sesi #6) dikirim lewat Chrome bersama penutupan issue. Bagian "Belum" diperbarui: tes HP sudah dilakukan user dan commit sudah di-push.
- Ditutup sebagai completed: #5, #6, #8, #10, #14 (dicek lewat API). Masih open dengan label `ditunda`: #7, #9. #11, #12 dan #13 sudah ditutup user sebelumnya.
- Belum: issue tertunda #7 dan #9; temuan dari sesi #8 (tokoh hilang dalam satu frame saat scroll mundur di pintu COMPANY sekitar 10,3 layar) belum dibuat issue.

### 2026-11-11 (tahap 7 riset dan plan)

- Acuan baru dari user: 4 video 16:9 (`k6 - k5a.6`, `K6 -K7`, `K7 - K8`, `K8 - K9.1`; 1280×720, 24 fps, 3,04 dtk) disalin dari Downloads ke `refs/footage/tahap7/`.
- Arah dicek dengan selisih piksel frame ujung (1,5–4,6 untuk pasangan berurutan, 1,6 terhadap frame akhir `k5a.5 - k5a.6`): urutan maju K5a.6 → K6 → K7 → K8 → K9.1. Frame dibandingkan dengan Master 10a/10b dan dokumen tim beat 6–9a (hanya di chat).
- Riset: kaca tanpa `transmission`, berkas cahaya dari bidang additive, three 0.186.1 tetap.
- Jawaban user: 7 polaroid placeholder; rak atas 3 artikel, bawah dekor; HP copy di props dengan kamera per kelompok item.
- Plan tahap 7 ditulis di bagian 5; status tahap 7 🟡 menunggu persetujuan. Belum ada perubahan kode.
- Belum: persetujuan plan, langkah 1 (ukur dan greybox). Issue tertunda #7 dan #9 bisa menggeser posisi take sebelum K5a.6; segmen tahap 7 ditambahkan di ujung take, jadi tidak bergantung pada keduanya.

### 2026-11-11 (tahap 7, plan disetujui, langkah 1: ukur dan greybox)

- Disetujui user ("mulai langkah 1"), dikerjakan di sesi terpisah.
- Ukur frame akhir video (1280×720, manual: titik ruangan tidak cukup untuk `tools/camera-solve`, dan geometri video AI tidak konsisten antar-frame; misalnya titik hilang dinding kiri dan kanan K9.1 berbeda ±220 px). Ukuran set dipilih, lalu kamera dihitung dari proporsi di frame:
  - K6: gabus 2,6 × 1,75 m (83% lebar frame), kamera 2,72 m dari dinding, setinggi tengah papan, FOV vertikal 36°. Polaroid 0,41 × 0,54 m, posisi 7 polaroid, strip dan 4 kertas sudut diambil dari frame;
  - K7: rak 1,7 × 0,8 m dua tingkat, buku terbuka 0,43 × 0,26 m, papan kayu 0,95 × 0,18 m; kamera 1,63 m dari muka rak, rendah (0,5 m dari lantai, horizon video setinggi tingkat bawah), 36°;
  - K8: bagian kaca berbingkai 4,9 × 2,7 m, 8 note 0,835 m (4 × 2), kamera 4,34 m dari kaca menghadap −x, 36°;
  - K9.1: dari garis lantai dan plafon fasad serta titik hilang: mata 1,33 m di atas trotoar, 13,4 m dari kaca, menunduk 3°, 32°; x kamera digeser supaya pintu (yang sudah ada di fasad K5a.6) sedikit kiri tengah seperti video.
- Denah (`sets/lobbyLayout.ts`, x dari tepi kiri Kreatekno): lantai lobi dua anak tangga (2 × 0,15 m) di bawah trotoar, plafon 3,0 m, lobi 12,1 × 14,1 m. Ruang rapat di sisi kiri (dilihat dari pintu) seperti Master 10a, bukan sebidang dinding gabus: hanya susunan ini yang cocok dengan K9.1 (dinding kaca dan pintu ruang rapat di kanan, tegak lurus fasad) dan dengan putaran ±180° K8 → K9.1. Akibatnya K7 → K8 = truck left lalu berbelok ±90° ke kaca (dokumen tim: "Truck Left + Pan Left"). Ruang rapat x 0,3–3,6 m, z −5,5 sampai −14,4; pintu kaca di dekat depan; jendela taman di dinding jauh di z < −6 (di belakang kedalaman ruko elektronik 6 m). Gabus di tengah x 7,7, rak 5,15, tanaman di pojok 3,95, meja resepsionis di pojok kanan belakang (di luar semua keyframe). Taman di seberang jalan (z > 15) sebagai latar K9.1.
- Kode (greybox, belum final): `sets/lobbyLayout.ts`, `sets/lobby.ts` (chunk baru: kotak warna, panel area copy berlabel, figur pengganti per fase), `takes/home/lobby.ts` (kamera PC per keyframe dan jeda per item HP), `timing.ts` (`K6`, `K7`, `K8`, `K9.1`; take 15,3 → 22,95 layar), `takes/home/index.ts` (kamera lobi dari K5a.6), `world/index.ts` (memuat lobi, fase figur, Heru dan Bu Dewi asli disembunyikan setelah kamera lewat pintu), `sets/row.ts` (latar lobi palsu bisa disembunyikan, badan gedung Kreatekno hanya di atas lantai dasar).
- Tes muat teks HP (Playwright, font situs, minimum badan 13 px dan judul 15 px): testimoni 1 per jeda (288–300 px lebar muat; 2 per jeda butuh 10 px), artikel 1 per jeda (2 per jeda butuh 9 px), FAQ 4 note (2 × 2) per jeda muat (15 px). Jeda HP: K6 8 (strip lalu 7 polaroid), K7 5 (papan, 3 artikel, tombol), K8 2.
- Usulan copy: judul FAQ di pita kaca di atas note (kiri), baris bantuan + "Konsultasi gratis" di pita kanan; "Lihat semua artikel" di tempat buku kiri tingkat bawah (truck lanjut ke kiri); judul artikel di papan kayu, judul testimoni di strip.
- Durasi greybox: jeda dibuat seukuran kebutuhan HP (K6 2,3, K7 1,4, K8 0,75), jadi PC diam lama di jeda itu. PC sendiri cukup ±5,1 layar, HP ±7,65. Perlu keputusan: linimasa per format atau jeda bersama.
- Dicek: render PC 1280×720 di keempat keyframe dan 6 titik per gerak berdampingan dengan video, HP 375×812 di semua jeda dan gerak, 360×640 dua jeda (hanya di chat); console tanpa error. Draw call: K6 40, K7 38, K9.1 79, K8 165 (lobi sendiri 50; sisanya deret ruko dan jalan yang masih masuk frustum saat menghadap −x, disembunyikan di langkah 2). Typecheck, ESLint dan Prettier lulus untuk file yang diubah.
- Belum: review user. Kaca fasad dari dalam masih material luar (gelap); still, copy HTML, tokoh, cahaya mengikuti langkah 2–5. `tools/render/issue4.mjs` masih memakai take 15,3.

### 2026-11-11 (tahap 7 langkah 1: linimasa terpisah PC dan HP)

- Keputusan user: linimasa lobi terpisah per format. `Segment` mendapat `pc` (panjang scroll di lanskap); `screens` tetap linimasa HP dan satuan p di world. Jeda PC: K6 0,6, K7 0,5, K8 0,8 (gerak sama dengan HP). Take PC 20,4 layar scroll, HP 22,95.
- Halaman: `TAKE_SCROLL` per format; tinggi take memakai `--take` (lanskap) dan `--take-hp` (`max-aspect-ratio: 1/1`, sama dengan `PORTRAIT_QUERY`). Scroll dipetakan ke linimasa HP sebelum dikirim ke world (`screensAtScroll`), `?k=` memakai kebalikannya (`scrollAtScreens`). Resize memanggil ulang pemetaan scroll. Penanda menu (layanan, cara-kerja) ada sebelum lobi, jadi posisinya sama di kedua format.
- Kamera lobi: lanskap (t < 0,5) diam di keyframe selama jeda; potret menyusuri jeda per item seperti sebelumnya.
- Dicek (Playwright, `?hud`, 1280×720, 1024×768, 768×1024, 375×812, 360×640): tinggi take 20,40 / 20,40 / 22,95 / 22,95 / 22,95 layar sesuai harapan; 72 titik scroll per viewport (awal, tengah, akhir tiap segmen lobi) jatuh di posisi take yang benar (selisih ≤ 0,01 layar); kamera lanskap tidak bergerak di dalam jeda K6, K7, K8, K9.1; potret berpindah antar item; `?k=K6`, `?k=K8`, `?k=K5a.2` mendarat di keyP. Frame tablet lanskap K6 dikirim di chat. Tanpa error console. Typecheck, ESLint, Prettier lulus.
- Belum: review user untuk greybox. `tools/render/issue4.mjs` masih memakai take 15,3. Lanskap di antara 16:9 dan 1:1 memakai jeda PC dengan FOV yang dilebarkan, tanpa jeda per item.

### 2026-11-12 (tahap 7 langkah 2: set lobi)

- Dikerjakan di sesi terpisah atas permintaan sesi induk setelah user menyetujui greybox ("mulai langkah 2", ruang rapat di sisi kiri seperti Master 10a). Hanya langkah 2; tokoh, gerak, cahaya final, copy HTML dan still belum disentuh.
- `sets/lobby.ts` (greybox diganti set detail, ukuran tetap dari `sets/lobbyLayout.ts`):
  - cangkang: lantai papan kayu terang (tekstur kanvas, papan searah kedalaman seperti K9.1), dinding lavender, plint ungu yang ikut naik di dua anak tangga, plafon dengan panel lampu (3 kolom di lobi, 3 di ruang rapat dekat dinding jauh supaya terlihat lewat kaca di K8 seperti video), dua anak tangga kayu dengan nosing, sisi dalam bagian fasad yang pejal berwarna lavender;
  - K6: bingkai gabus ungu, permukaan gabus bertekstur, strip, 7 polaroid dengan foto abu-abu, 4 kertas sudut, pin ungu;
  - K7: rak kayu dua tingkat dengan panel belakang, 6 buku terbuka (sampul ungu/navy/teal sesuai urutan video, halaman krem dua belahan dengan lipatan), papan kayu dengan 4 paku kuningan, tanaman pot low-poly;
  - K8: dinding kaca berbingkai ungu dengan kolom sudut, pintu kaca pada engsel (`roomDoor`, untuk langkah 4) dengan pegangan panjang, meja panjang, 8 kursi lila, 2 laptop di kursi Wildan dan Andi, whiteboard berbingkai aluminium, jendela berbingkai ungu ke taman, 8 sticky note (4 × 2, pita lekat lebih gelap) di sisi lobi kaca;
  - meja resepsionis Master 10a (muka lila melengkung, atas putih, monitor, tanaman kecil), dinding bilah kayu dengan lampu cove hangat, tanaman besar;
  - latar: taman seberang jalan (rumput, plaza, pagar tanaman, pohon low-poly bertingkat) dan taman di balik jendela ruang rapat (pagar kayu, semak, pohon);
  - figur pengganti greybox tetap sampai langkah 3–4; panel label area copy dihapus (propsnya sendiri sekarang menandai tempat copy).
- `sets/lobbyLayout.ts`: papan kayu K7 dinaikkan 0,1 m (cy 0,72): dari kamera K7 yang rendah bagian bawahnya tertutup atap rak, di video papan bebas di atas rak. Stop HP papan ikut nilai ini.
- Kaca tanpa `transmission`: `sets/glass.ts` (baru), material transparan unlit dengan tekstur gradasi pantulan dan garis kilau diagonal. Fasad Kreatekno (`sets/row.ts`) sekarang satu sisi: gelap seperti sebelumnya dari jalan, hampir bening dari lobi (panel ganda menghadap ke luar dan ke dalam, juga di daun pintu). Kaca ruang rapat dan jendela memakai kilau penuh/sedang.
- Draw call: bagian kecil diwarnai per vertex (`Tint`), satu mesh per area (gabus, rak, meja resepsionis, ruang rapat, taman, taman seberang) supaya tetap di-cull per area; bidang besar AO plane.
- Pelepasan set (`world/index.ts`): saat kamera sudah melewati pintu Kreatekno (z < −0,6), jalan COMPANY, ruko buah dan laundry, deret ruko sisanya dan ruko ujung tidak digambar; jalan, trotoar dan kerb deret ruko hanya digambar mulai putaran K8 → K9.1 (terlihat lewat fasad). Ruko sepatu sampai elektronik dan ruko ujung (`buildFar`, grup sendiri di `row.ts`) dilepas setelah K6 → K7 mulai dan dibangun ulang (tersembunyi, peta AO dimuat lagi) saat scroll kembali ke jeda K6. Ruang rapat, taman belakang dan taman seberang hanya digambar saat kamera di dalam. Lobi dimuat lebih awal (2,5 layar sebelum K5a.6, sekitar jeda K5a.3), jadi yang terlihat lewat kaca dari jalan adalah lobi asli; latar palsu di `row.ts` hanya tersisa sebagai cadangan sebelum chunk lobi selesai dimuat, lalu disembunyikan. Stills, shot dan bake memuat lobi sejak boot.
- AO: 6 peta baru `lobby-*` (lantai, dinding belakang, kanan, kiri, depan dan jauh ruang rapat dengan lubang jendela) di-bake dengan `tools/render/bake-ao.mjs 0` (11,5 s, 33 peta; peta `ext-`, `row-`, `int-0` tidak berubah byte-nya). Bake tool memperlakukan `lobby-` seperti `ext-`/`row-`.
- Alat: `tools/render/lobby.mjs` (render K5a.6–K9.1 dan 4 titik per gerak, stop pertama HP per jeda, sapuan anggaran maju lalu mundur ke K5a.4).
- Dicek (render hanya di chat): K6, K7, K8, K9.1 PC 1280×720 dan HP 375×812 berdampingan dengan frame akhir video; gerak K5a.6 → K9.1; scroll bertahap (`setTarget`, inersia kamera) K5a.6 → K6 → K5a.6 lewat pintu: tidak ada set yang hilang di dalam frame, flag tampil/sembunyi konsisten.
- Anggaran (pass utama, sapuan tiap 0,002 p ≈ 0,05 layar dari K5a.6 ke ujung lalu mundur ke K5a.4, 362 titik per format): PC terberat 76 draw call (K8 → K9.1) dan 71,8 rb segitiga (K5a.4); HP terberat 66 draw call dan 63,1 rb segitiga. Per keyframe PC / HP: K5a.6 63 · 65,0 rb / 52 · 58,5 rb; K6 21 · 36,0 rb / 18 · 29,4 rb; K7 22 · 43,0 rb / 20 · 39,4 rb; K8 63 · 43,7 rb / 54 · 41,9 rb; K9.1 60 · 47,8 rb / 58 · 47,8 rb (greybox K8 sebelumnya 165).
- Chunk (`next build`): `sets/lobby` 7,0 KB gzip (16,9 KB mentah); deret ruko 2,6 → 3,1 KB gzip.
- Console tanpa error di semua render. `tsc --noEmit`, ESLint dan Prettier lulus untuk file yang diubah; `next build` lulus.
- Belum / catatan untuk review: cahaya lobi masih preset ruang COMPANY (lobi tampak lebih redup dan kurang pastel dari video, sticky note kusam, plafon keabuan): langkah 4. Pintu kanan Kreatekno masih terbuka dari K5a.6 (langkah 4). Tokoh langkah 3. Copy HTML, still dan fallback langkah 5. Rak di video tampak sedikit lebih tinggi dari ukuran greybox; ukuran tidak diubah. `tools/render/issue4.mjs` masih memakai take 15,3. Tidak ada commit.

### 2026-11-12 (tahap 7 langkah 3: Wildan dan Andi)

- Dikerjakan di sesi terpisah atas permintaan sesi induk. Hanya langkah 3; loop mengetik, Wildan berdiri dan keluar pintu, cahaya lobi, copy dan still belum disentuh (langkah 4–5).
- **Tinggi:** Wildan dan Andi tidak ada di `ALL KARAKTER.png`. Lembar turnaround Heru, Wildan dan Andi berbingkai sama (tinggi figur depan 1185, 1175, 1110 px), jadi dengan Heru 1,80 m: Wildan ±1,78 m, Andi ±1,69 m. Video K8 → K9.1 (Wildan di pintu ruang rapat, Heru berjalan) juga memberi Wildan setinggi Heru. Dipakai Wildan 1,77 m, Andi 1,69 m (puncak rambut).
- `cast/wildan.ts` (pembangun `member.ts` yang sama dengan tokoh lain, warna dari median piksel turnaround):
  - rambut dua bagian SDF: jambul disisir ke belakang dengan alur lebar menurut sudut di sekeliling kepala, dan fade tipis di samping dan belakang (gradasi rambut ke kulit di teksturnya) sampai tengkuk; tiap bagian punya kotak grid dan proyeksi tekstur sendiri (kotak bersama memotong fade di 1,44 m sehingga goatee wajah terlihat dari belakang);
  - goatee dilukis di `face.extra`, alis tebal lurus;
  - kemeja ungu: kerah berdiri terbuka dengan dua ujung kerah, kancing putih, saku dada kiri, yoke dan lipatan belakang, lengan digulung di 0,56 panjang lengan; ikat pinggang putih dengan gesper, celana putih dengan lipatan di mata kaki, sepatu putih bertali;
  - lanyard ungu dan kartu putih berstrip ungu dengan pegas seperti Heru (`lanyard()` diekspor, dipakai juga oleh Andi).
- `cast/andi.ts`:
  - rambut berlapis sampai tengkuk dengan ujung lancip oranye (pegas 3 rantai seperti Heru), poni sampai alis sebagai bagian SDF sendiri dengan ujung oranye ke arah pelipis (dengan satu bagian, proyeksi depan melukis pita oranye melingkar kepala), belahan sedikit ke kanan, sejumput rambut berdiri;
  - headphone hitam di leher (dua cup, engsel, bando di belakang leher), hoodie ungu dengan tudung terlipat di punggung (SDF), tali hoodie, saku kanguru, hem dan manset rib, kaus putih di V leher; lanyard; celana hitam lebar, sepatu putih tebal.
- `cast/lobbyCast.ts`: chunk sendiri yang dimuat bersama lobi (chunk `cast/roster` beat 1–5 tidak membawa keduanya), pose K8 (duduk di kursi 0,495 m, condong sedikit, kepala ke layar, kedua tangan di keyboard laptop lewat IK, senyum tenang) dan `seatK8`. Lab: `/?lab=wildan`, `/?lab=andi`, `&pose=k8`.
- **Posisi di K8 (video: kepala keduanya di celah kolom note 1–2 dan 3–4):** greybox menaruh kursi di z celah itu sendiri, padahal tokoh duduk 2,1 m di belakang kaca, jadi di render PC keduanya tertutup note. Kamera 16:9 (4,34 m dari kaca, di tengah bagian kaca) butuh z celah × 6,46/4,34, sedangkan perhentian 9:16 menghadap lurus ke tiap celah. Posisi duduk sekarang per format (`lobbyLayout` `seats.z.pc/hp`, seperti `spots` per layout di `companyFront`): Wildan −8,48 / −8,995, Andi −11,65 / −11,125. Kursi dan laptop keduanya jadi satu mesh per kursi yang ikut berpindah (`placeSeats`, +2 draw call), tidak ikut AO; kursi kosong di ujung meja digeser ke −12,35. AO lobi di-bake ulang (`bake-ao.mjs 0`): hanya `lobby-floor` dan `lobby-room-far` berubah, 31 peta lain identik byte-nya.
- `world/index.ts`: `loadPair` membangun keduanya bertahap (mode hemat ikut `saver`) di dalam `loadLobby`, lalu figur pengganti duduk dibuang (`lobby.dropSeated`). Keduanya hanya digambar saat kamera di dalam lobi; setelah putaran ke fasad (fase k91) Wildan disembunyikan dan figur pengganti di pintu ruang rapat tetap sampai langkah 4. Pegas diperbarui hanya saat terlihat, direset saat lompat. Kursi dan tokoh pindah saat format berganti.
- **Bug yang ditemukan dan diperbaiki:** tokoh yang tersembunyi (`matrixWorldAutoUpdate = false`) dipose dengan matriks dunia basi, jadi pinggulnya turun dua kali (0,3 m, setinggi beda lantai lobi). `seatK8` menyalakan pembaruan matriks selama memose. `Tint.mesh` mematikan `matrixAutoUpdate`, jadi mesh kursi butuh `updateMatrix()` setelah dipindah.
- Dicek (render hanya di chat):
  - turnaround depan, ¾, samping, belakang berdampingan dengan `wildan.png` dan `andi.png`;
  - K8 PC 1280×720 berdampingan dengan frame akhir `K7 - K8.mp4`, HP 375×812 di kedua perhentian K8; halaman normal (tanpa `?shot`) di K8 PC;
  - segitiga: Wildan 14,5 rb (hemat 9,2 rb), Andi 14,3 rb (hemat 9,3 rb); 1 draw call per tokoh di pass utama + 1 di pass bayangan;
  - anggaran (`tools/render/lobby.mjs`, tiap 0,002 p dari K5a.6 ke ujung lalu mundur ke K5a.4, 362 titik per format): K8 PC 63 draw call · 71,7 rb segitiga, HP 54 · 69,6 rb; terberat PC 79 draw call (K8 → K9.1) dan 76,5 rb segitiga, HP 66 · 73,6 rb (K8). Sebelumnya terberat 76 dan 71,8 rb;
  - chunk (`next build`): Wildan + Andi 6,0 KB gzip (15,6 KB mentah), `sets/lobby` 7,0 → 7,3 KB gzip, chunk `cast/roster` tidak berubah;
  - console tanpa error di lab, render `?shot` PC/HP dan halaman normal; `tsc --noEmit`, ESLint dan Prettier untuk file yang diubah, `next build` lulus.
- Belum / catatan untuk review: cahaya lobi masih preset ruang COMPANY (tokoh tampak kusam, langkah 4); pergantian format saat jendela di-resize hanya diuji lewat kode (render per format lewat `?fmt`); pose diam, tanpa kedip atau loop (langkah 4); di halaman normal teks HTML kecil dari beat sebelumnya tampak melayang di pojok kiri atas frame K8 PC (copy lobi dan penyembunyiannya di langkah 5). Waktu bangun di lab Playwright: Wildan 0,3–0,8 s pertama kali, Andi ±0,45 s (angka alat, bukan HP). Tidak ada commit.

### 2026-11-12 (tahap 7 langkah 3: revisi poni Andi)

- Permintaan user: rambut belakang Andi sudah oke; tampak depan diperbaiki, dengan belahan di sekitar tengah (tidak persis tengah) dan tekstur menyapu ke samping.
- `cast/andi.ts`: belahan di x −0,012 (sedikit ke kanan Andi, kiri penonton, seperti close-up turnaround); tepi bawah poni (`fringeEdge`) sekarang lengkung dari belahan sehingga dahi terlihat, sapuan kiri Andi lebih besar sampai ujung alis, sapuan kanan turun ke pelipis; dua tonjolan SDF memberi volume sapuan; alur geometri dan garis tekstur menyebar dari belahan ke samping dan ke bawah; garis belahan gelap; oranye hanya di ujung tiap sapuan di atas tepinya (lebih banyak di sapuan besar). Rambut belakang, ujung oranye di tengkuk dan pegas tidak berubah.
- Grid poni 22 → 28 (tepi dahi lebih halus), grid rambut utama 28 → 26: Andi 15,1 rb segitiga (sebelumnya 14,3 rb). K8 PC 63 draw call · 72,2 rb segitiga, HP 57 · 70,4 rb. Chunk Wildan + Andi 6,3 KB gzip.
- Dicek: close-up depan berdampingan dengan close-up turnaround, lembar 4 tampak dan K8 PC/HP (hanya di chat); console tanpa error; `tsc --noEmit`, ESLint, Prettier dan `next build` lulus. Server dev port 3000 milik sesi lain mati di tengah sesi; render memakai server `site` dari sesi ini.
- Belum: review user. Tidak ada commit.

### 2026-11-12 (tahap 7 langkah 4: gerak dan cahaya)

- Dikerjakan di sesi terpisah atas permintaan sesi induk. Hanya langkah 4; copy HTML, still, fallback dan halaman tetap langkah 5. Linimasa (`timing.ts`) tidak berubah: PC 20,4 dan HP 22,95 layar.
- **Kamera** (`takes/home/lobby.ts`):
  - K5a.6 → K6: diam 15% di K5a.6, lalu dolly lewat separuh kanan pintu Kreatekno (x pintu + 0,22 m, tinggi 1,9–1,95 m, di atas kepala Heru) ke gabus. Waktunya dari titik kendali (`monotone`), jadi mulai dan berhenti halus; lensa tidak lagi di-fit dua kali di awal dolly (lompatan FOV di layar sempit pada greybox).
  - Dua gerbang (`DOOR_GATES`, pola issue #10): kamera tidak meninggalkan K5a.6 sebelum Bu Dewi hampir masuk, dan tidak sampai di pintu sebelum ia masuk dan keluar dari jalur kamera.
  - K8 → K9.1: diam 20% dulu (video 0,8 s), lalu belok ke fasad dan maju pelan.
  - Menurut denah langkah 1 (ruang rapat di dinding kiri), belokan ±180° video terbagi dua: ±90° di K7 → K8 dan ±90° di K8 → K9.1.
- **Heru dan Bu Dewi** (`takes/home/outsideCast.ts`): jam jalan diteruskan ke dalam lobi.
  - Heru masuk, berbalik menghadap Bu Dewi dan menahan daun pintu dengan tangan kiri (IK). Bu Dewi masuk di sebelah kanannya, lalu lewat sisi kanan lobi ke kanan depan gabus dan menghadap gabus, tersenyum (wajah anggukan K4.1 dipakai terus di luar dan di lobi).
  - Heru melepas pintu setelah Bu Dewi 5 m di dalam. Kamera lewat ketika ia masih menahannya (video). Setelah itu Heru menunggu di luar setiap frame K6–K8.
  - Di frame akhir video K6 Bu Dewi sudah di luar frame. Di situs ia terlihat di tepi kanan saat dolly, lalu keluar frame di K6. Posisinya juga aman dari perhentian HP (0,5 m di belakang kamera).
  - Mulai jeda K8 (di belakang kamera) keduanya berbalik dan berjalan berdampingan ke pintu fasad, Heru di kiri. Di K9.1 mereka ±6 m di depan kamera. Mereka masuk frame dari **kiri**, mengikuti video. Tabel plan menulis "dari kanan"; video menang menurut urutan prioritas.
  - Di lobi, jam mengejar scroll maju dan mundur paling cepat 1,8× (2,3 m/s, kaki tidak meluncur), dan dipindah hanya saat di luar pandangan.
  - Lantai lobi dua anak tangga: `cast/walk.ts` `onFloor` + `lobbyFloor` (`sets/lobbyLayout.ts`). `TimedWalk` dipindah ke `cast/walk.ts`.
- **Pintu kanan Kreatekno**: terbuka −1,45 rad (sebelumnya −1,3, terbuka sejak K5a.6). Daun ini terbuka penuh selama Heru menahannya atau selama kamera melewatinya (`kreLeafFor`, `DOOR_OPEN`), lalu menutup sendiri. Di K9.1 sudah tertutup.
- **Wildan dan Andi** (`cast/lobbyCast.ts`):
  - Andi mengetik dalam loop, sesekali menoleh, dan menoleh ke Wildan saat Wildan berdiri.
  - Wildan mengetik sampai belokan K8 → K9.1. Lalu kursinya mundur 0,45 m (kursi dan laptop jadi mesh terpisah, +2 draw call), ia berdiri (tubuh diangkat, kaki tetap di lantai), berbalik, berjalan memutari ujung meja, mendorong pintu kaca ruang rapat ke lobi dengan tangan kiri dan keluar. Di K9.1 ia di ambang pintu; pintunya menutup di belakangnya.
  - Jamnya mengejar scroll seperti jam Heru. Figur pengganti greybox K6 dan K9.1 dihapus.
- **Tidak muncul atau hilang di frame**:
  - Ruang rapat dan tamannya sekarang selalu digambar, tidak hanya saat kamera di dalam. Sebelumnya ruangan dan Andi muncul di frame saat kamera lewat pintu.
  - Wildan dan Andi digambar mulai jeda K5a.6. Dari sana dinding padat kiri lobi menutupi mereka: render dengan dan tanpa mereka berbeda 0 piksel di PC dan HP.
  - **Temuan lama sesi issue #8 diperbaiki.** Saat scroll mundur melewati K4.2, kamera kini menunggu di K4.2 sampai Heru dan Bu Dewi berjalan masuk dan kedua daun pintu tertutup. Baru setelah itu mereka dipindah ke konter, di balik kaca buram (render berbeda 0 piksel di PC, 2 piksel di HP). Sebelumnya mereka hilang dalam satu frame di ambang pintu.
- **Cahaya** (`core/light.ts`, `sets/sky.ts`, `sets/lobby.ts`):
  - Preset lobi siang netral pastel: sticky note, plafon dan dinding lebih cerah.
  - Preset `GOLDEN` (matahari 18° dari kiri jalan, oranye) diekspor untuk tahap 8.
  - Luar berganti dari pagi menjelang siang ke golden hour dari jeda K6 sampai akhir jeda K7, saat kamera membelakangi fasad. Langit mendapat kubah golden yang di-crossfade.
  - Ruang rapat: lampu titik hangat dari jendela, dan berkas additive di lantai, meja dan "lempeng" cahaya dari jendela.
  - K9.1: berkas additive tiap bidang kaca fasad di lantai, masuk saat kamera berbelok ke fasad.
  - Tanpa post-processing.
- **Alat**:
  - `tools/render/issue4.mjs` ke take baru (PC 20,4 / HP 22,95; posisi scroll per format).
  - `issue4-loading.mjs`: pencarian chunk tokoh (Turbopack sekarang menulis ekspor sebagai pasangan "nama,id" karena chunk tokoh berbagi modul dengan chunk Wildan/Andi), dan cek resize K4 memakai posisi scroll per format.
- **Dicek** (skrip scratchpad, render hanya di chat):
  - Urutan 6 frame tiap gerak PC 1280×720 berdampingan dengan video, HP 375×812 tiap gerak dan tiap perhentian jeda, jeda K6/K7/K8/K9.1 berdampingan dengan frame akhir video.
  - Scroll sungguhan (Playwright GPU, `?hud`, per frame: kamera, tokoh, daun pintu, draw call) di PC dan HP: lambat 2 s/layar, sedang, cepat 0,6 s/layar maju dan mundur, K9.1 → K6 → K9.1, dan mundur di pintu COMPANY.
    - Daun Kreatekno −1,45 setiap kali kamera lewat.
    - Jarak kamera ke tubuh paling dekat 0,82 m (PC) dan 0,56 m (HP, di belakang kamera di perhentian polaroid).
    - Tidak ada tokoh yang melompat atau muncul/hilang di frame di lobi. Lompatan yang masih terdeteksi: (1) jalan ruko pada scroll cepat, laju terikat scroll dari tahap 6 / issue #9; (2) "flick" yang oleh halaman dianggap lompatan, yaitu potongan.
  - Anggaran pass utama tiap 0,002 p, K5a.6 → akhir → K5a.4 (`lobby.mjs`, 362 titik): PC paling berat 78 draw call / 103,6 rb segitiga (K5a.6), HP 67 / 97,0 rb. Scroll sungguhan: PC ≤ 71 / 79 rb, HP ≤ 59 / 73 rb.
  - Build produksi (port 3300): `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25.
  - Console tanpa error.
  - `typecheck`, ESLint, Prettier (file yang diubah) dan `next build` lulus. `format:check` situs hanya gagal di `components/home/props/Journey.tsx`, yang sudah begitu sejak commit sebelumnya.
- **Temuan, belum diperbaiki (di luar lobi):** saat scroll mundur kamera masuk lagi ke COMPANY. Di frame ketika kamera tepat di ambang pintu (x ±9,97), ruangan COMPANY ditampilkan lagi sekaligus. Frame itu 105 draw call / 159 rb segitiga, di atas batas 150 rb. Mekanisme sembunyi/tampil ruangan ini dari tahap 6.
- **Belum**: review user; copy, still dan fallback (langkah 5); tes HP fisik. Tidak ada commit.

### 2026-11-12 (tahap 7 langkah 1–4 disetujui, commit dan push)

- Langkah 4 disetujui user ("langkah 4 disetujui, commit dan push dulu ke main").
- Di-commit ke `main` dan di-push (memicu deploy Vercel): hanya file tahap 7 langkah 1–4 (set, tokoh, take lobi, linimasa PC/HP, cahaya, AO `lobby-*`, alat review dan tes `issue4*.mjs`), refactor ekspor rambut Heru di `cast/heru.ts` yang dipakai Andi, baris `refs/README.md`, dan di `PLAN.md` hanya plan tahap 7, status tahap 7 dan entri log tahap 7. Pekerjaan Solusi yang belum di-commit tidak ikut (`roster.ts`, bagian kasir di `cast/lab.ts`, messages, SEO, i18n, dll.).
- Belum: langkah 5 (copy dan halaman) dan 6 (cek akhir, tes HP).

### 2026-11-12 (tahap 7 langkah 5: copy dan halaman)

- Dikerjakan di sesi terpisah atas permintaan sesi induk. Hanya langkah 5; langkah 6 (cek akhir, tes HP fisik) belum.
- **Komponen** (`components/home/props/`, HTML asli dirender di server, ID/EN):
  - `Corkboard.tsx`: H2 `home.testimonials.title` di strip kertas (`#h-testimoni`), 7 polaroid (`<ul>` + `<figure>`): foto pengganti tepat di atas foto abu-abu kartu 3D (ikon kamera, "[Foto]", warna lembut per kartu), cap CONTOH, kutipan, nama, usaha. `messages` `home.testimonials.items` sekarang array 7 item berisi templat dokumen tim (kunci tunggal `quote`, `name`, `business` dihapus; tidak dipakai di tempat lain). Kartu diisi satu per satu saat testimoni nyata dengan izin klien masuk.
  - `MagazineRack.tsx`: H2 `home.articles.title` di papan kayu (`#h-artikel`), 3 artikel di buku terbuka tingkat atas (halaman kiri: kategori dengan label "Kategori:" untuk pembaca layar dan judul H3; halaman kanan: ikon buku dan "Baca artikel" ke `/artikel`, nama artikel ikut di teks tautan untuk pembaca layar), "Lihat semua artikel" di buku kiri tingkat bawah. Nomor 01–03 tidak dipakai karena di HP kamera membaca buku dari kanan ke kiri.
  - `StickyNotes.tsx` (client, port `FaqNotes.tsx`): 8 pertanyaan `home.faq.items` di note (tombol `aria-expanded`/`aria-controls`, jawaban `role="region"`), judul di pita kaca kiri, baris bantuan + "Konsultasi gratis" (`section="faq"`) di pita kanan, pita berupa film buram (hanya isinya transparan). Klik, sentuh atau Enter membuka; note membesar menutupi tiga tetangganya ke arah tengah dua kolom yang terlihat (di HP tetap di layar), satu terbuka sekaligus, tombol Tutup, Escape; fokus kembali ke pertanyaan. Note yang terbuka menutup sendiri saat world menyembunyikannya (dicek per frame selama terbuka). Tanpa JS semua jawaban terbuka.
  - `lobby.css` (setelah `stage.css`): versi tumpuk dan film. Satuan `cq` hanya di anak kotak anchor; di kotak itu sendiri `cq` dihitung terhadap halaman (pita FAQ sempat mengecil karena ini).
- **World:**
  - `takes/home/lobby.ts` `lobbyAnchors` (strip, `testi-0..6`, `rack-sign`, `article-0..2`, `rack-all`, `faq-title`, `faq-help`, `faq-0..7`; kaca menghadap +x), `copyStopAt` (ukuran kotak diukur di perhentian HP item itu, atau di keyframe PC, jadi teks 1:1: transform strip di K6 `matrix3d(1,0,0,0,0,1,…)`), `lobbyCopyFade` (masuk di ujung gerak ke jeda, pergi saat gerak berikutnya mulai; K8 setelah diam 20% sebelum berbelok).
  - `timing.ts` `STOP`, `stopSpan`, `LOBBY_STOPS` (angka jeda per item HP dipakai bersama kamera dan halaman).
  - `world/index.ts`: copy panel Cara kerja dan copy billboard disembunyikan setelah kamera menuju pintu Kreatekno. Temuan: headline billboard terproyeksi lewat jendela ruang rapat di K8 PC (teks kecil melayang yang dicatat di langkah 3), dan copy panel tampak terbalik dari dalam lobi.
  - **Kamera PC K7** dinaikkan 0,12 m (0,5 → 0,62 m dari lantai) dan FOV 36° → 36,4°: papan kayu (judul artikel) sebelumnya di bawah header mengambang (atas papan ±19 px, header sampai ±76 px dari 720). Lantai tetap di dalam frame. HP tidak berubah.
- **Halaman:**
  - Penanda `#testimoni`, `#artikel`, `#faq`: PC di tengah jeda, HP di perhentian pertama (strip, papan, note kiri dengan judul); posisi scroll per format (`--at`, `--at-hp`). Menu header tidak diubah.
  - JSON-LD `FAQPage` dari 8 item di `HomeStage` (komentar di `page.tsx` diperbarui).
  - Versi tumpuk: section Testimoni, Artikel, FAQ dengan still K6, K7, K8 (kartu polaroid, buku, note akordeon).
  - Still (`tools/render/stills.mjs` + `lib.mjs`: kunci lobi, argumen daftar kunci, posisi HP dihitung di linimasa 9:16 `--take-hp`; sebelumnya dibagi `--take` PC yang sejak linimasa terpisah berbeda): PC K6, K7, K8, K9.1 (15–42 KB), HP per perhentian K6–K6h, K7–K7e, K8, K8b, K9.1 (5–10 KB). Still lain tidak dirender ulang. Teks alt `home.stage.k6`, `k7`, `k8`, `k9_1` (ID/EN).
  - Fallback tanpa WebGL: still lobi bergantian mengikuti scroll (`components/home/lobbyStills.ts`), copy di still lewat `quadMatrix3d` sampai still berikutnya masuk.
- **Dicek** (render hanya di chat; build produksi port 3301):
  - render jeda K6, K7, K8 PC 1280×720 lewat penanda menu, HP 375×812 di perhentian strip, polaroid, papan, buku, tombol, dua kelompok note, FAQ terbuka;
  - FAQ di PC (16/16): `#faq` saat dimuat mendarat di K8, Enter membuka, Escape menutup dan fokus kembali, Tab ke Tutup, klik membuka satu saja, sentuhan membuka, panel di dalam layar, note menutup setelah pergi, copy FAQ dan testimoni `hidden` di K7, Tab tidak mengenai copy tersembunyi, `#artikel` di K7, `#testimoni` di K6;
  - tanpa JS (PC, HP): 8 jawaban terbuka, 7 polaroid, 4 buku, JSON-LD 8 pertanyaan; reduced motion: akordeon; tanpa WebGL PC dan HP: copy di still tiap jeda/perhentian, tanpa pageerror (14/14). Di HP 375 lebar still 9:16 terpotong di sisi, sama seperti panel beat 5;
  - console: hanya 404 `/_vercel/insights/script.js` (Vercel Analytics, hanya ada di Vercel; sudah ada sejak sebelum langkah ini);
  - `tsc --noEmit`, ESLint, Prettier (`format:check` file yang diubah; `Journey.tsx` ikut dirapikan) dan `next build` lulus.
- **Lanjutan setelah RAM dilegakan user ("Sudah, lanjut"):**
  - FAQ di HP 375×812 dan 360×640: 16/16 masing-masing (cek yang sama dengan PC, klik dan sentuhan di koordinat layar). Klik `page.click` Playwright sempat menggeser halaman 449 px; itu gulir otomatis Playwright sebelum klik, bukan halaman. `focus()` di `StickyNotes` tetap diberi `preventScroll`.
  - Diperbaiki: di note yang terbuka, baris pertama jawaban tertindih tombol Tutup kalau pertanyaannya satu baris (terlihat di 360×640). Pertanyaan yang terbuka sekarang setinggi minimal tombol itu.
  - Render 360×640 (ID) di semua perhentian dan EN di PC 1280×720 dan HP 375×812: semua copy muat. Di perhentian buku HP, papan kayu terlihat 2,2× lebih dekat dan judulnya keluar tepi layar bersama papannya (perspektif, bukan teks meluber).
  - `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25 (build produksi port 3301).
  - Anggaran (`lobby.mjs`, tiap 0,004 p, maju lalu mundur ke K5a.4): PC terberat 79 draw call (K8 → K9.1) dan 103,6 rb segitiga (K5a.6), HP 69 dan 97,0 rb, sama dengan langkah 4. Angka HUD 116 draw call di perhentian strip HP adalah sisa frame sebelumnya (HUD hanya diperbarui di frame tanpa pass bayangan).
- Langkah 5 disetujui user ("Setujui langkah 5", 12 Nov).
- Belum: langkah 6 (cek akhir, tes HP fisik). Tidak ada commit.

### 13 Nov 2026: cek UX meja, copy ruko, testimoni, copy tembus (issue #15–#17)

- Dicek di build produksi lokal (Playwright, PC 1280×720, HP 375×812; render hanya di chat):
  - Meja karyawan K2.1 dan K2.2: di PC panel depan keempat meja terpotong tepi bawah layar; di HP utuh tapi kecil (±50 px tinggi).
  - Copy Cara kerja di panel ruko: teks mengisi 22–39% kotak copy di PC dan 31–63% di HP; isi langkah di batas minimum 13 px.
  - Papan testimoni K6: 7 polaroid, 8 perhentian di HP.
  - Copy ruko tembus dari dalam lobi: ada di versi yang sudah di-push (41e7e55, aturan fade copy tanpa `pastDoor`). Di kode lokal sudah disembunyikan oleh tahap 7 langkah 5 (belum di-commit); scroll maju dan mundur K5a.6 ↔ K6 di PC dan HP tidak menemukan copy ruko di dalam lobi. User: tidak perlu issue.
- Issue dibuat setelah dikonfirmasi user: #15 kamera meja turun (PC dan HP), #16 perbesar copy panel ruko, #17 testimoni jadi 3 (satu baris, lebih besar; 4 perhentian HP).
- Belum: pengerjaan ketiga issue. Tidak ada perubahan kode.

### 2026-11-13 (tahap 7 langkah 6: cek akhir)

- Dikerjakan di sesi terpisah atas permintaan sesi induk. Hanya langkah 6. Tidak ada perubahan kode: tidak ditemukan bug kecil yang jelas; temuan yang butuh keputusan dilaporkan di bawah. Semua di build produksi lokal (`next build` lulus, port 3300), Playwright dengan GPU, satu browser sekaligus. Render, frame video dan lembar perbandingan hanya di chat.
- **Jeda dan titik lewat:** PC 1280×720 di K6, K7, K8, K9.1 dan 3 titik per gerak berdampingan dengan frame video yang sama (lembar per gerak); tablet 768×1024, HP 375×812 dan 360×640 di 16 perhentian (8 K6, 5 K7, 2 K8, K9.1) dan 3 titik per gerak; EN di PC dan HP 375. Copy muat dan tajam di semua jeda, ID dan EN.
- **Scroll per frame** (`?hud`, `window.__world`, K5a.4 → ujung → K5a.4; rata 2 s/layar, cepat PC 1 s, potret 0,6 s; 4 viewport, 20 putaran termasuk CPU 4×):
  - kamera melewati fasad Kreatekno selalu dengan daun pintu terbuka penuh (−1,45 rad) di 20/20 putaran;
  - copy lobi hanya tampil di sekitar jedanya (K6 16,09–18,56, K7 18,89–20,46, K8 20,89–21,99 layar; jeda 16,2–18,5, 19,0–20,4, 21,0–21,75 plus pudar), 0 frame di luar;
  - tidak ada tokoh muncul, hilang atau melompat di dalam frame di lobi. Wildan dan Andi mulai digambar di jeda K5a.6 (15,10) tanpa terlihat: render dengan dan tanpa mereka berbeda 0 piksel di PC dan HP;
  - laju badan di lobi: Bu Dewi ≤ 2,47 m/s, Heru ≤ 2,69 m/s (jalan H5 1,38 m/s × 1,8), Wildan ≤ 1,91 m/s.
- **Interaksi** (PC, tablet, HP 375, HP 360; ID 91/91, EN 45/45): `#testimoni`, `#artikel`, `#faq` saat dimuat dan lewat ganti hash mendarat di jedanya dengan copy penuh (PC xs 17,35 / 19,7 / 21,375; HP 16,286 / 19,087 / 21,135); FAQ dibuka dengan klik, Enter dan sentuhan, satu terbuka sekaligus, Tutup dan Escape menutup dan mengembalikan fokus, panel di dalam layar, halaman tidak bergeser, note menutup sendiri setelah pergi; Tab di jeda tidak mengenai copy tersembunyi; reduced motion dan tanpa JS menampilkan versi tumpuk (7 polaroid, 3 artikel, 8 note, still K6–K8, JSON-LD 8 pertanyaan; tanpa JS 8 jawaban terbuka). Tab di perhentian tengah HP 375 dan 360: 16/16.
- **Anggaran:** `lobby.mjs` (tiap 0,002 p, maju lalu mundur, 362 titik per format): terberat PC 78 draw call · 103,6 rb segitiga, HP 67 · 97,0 rb (keduanya di K5a.6). Scroll sungguhan per jeda (maks): PC K5a.6 70 · 79 rb, K6 15 · 21 rb, K7 15 · 17 rb, K8 55 · 49 rb, K9.1 56 · 54 rb; tablet dan HP di bawah itu. Angka per keyframe yang dicetak `lobby.mjs` kadang mengulang titik sebelumnya (statistik hanya diperbarui di frame tanpa pass bayangan); angka terberat sapuan dan scroll sungguhan saling cocok.
- **Chunk** (gzip): `sets/lobby` 8,0 KB, Wildan + Andi 11,1 KB (pembangun tokoh bersama 22,6 KB sudah dimuat bersama roster), deret ruko 3,2 KB, world 28,4 KB. Semua di bawah 120 KB.
- **Memori** (PC, 3 putaran K5a.4 → ujung → K5a.4 dengan set dilepas dan dibangun ulang, GC dipaksa): heap JS 14,9 → 15,6 MB, geometri 152 ↔ 171, tekstur 68 ↔ 70, program 54 tetap, objek 466 ↔ 500. Tidak bocor.
- **FPS** (laptop, GPU RTX 3050): tanpa throttle PC 65–80, HP 94–160 fps rata-rata. CPU 4×, rata 2 s/layar: PC 26,8 fps (p95 61 ms), HP 34,7–38,9 fps (p95 40–48 ms).
- **Regresi:** `issue4-loading.mjs` 25/25. `issue4.mjs` 73/73 di percobaan ketiga; dua percobaan pertama gagal di satu cek waktu yang berbeda (preload AO ruko tablet ≤ 2,5 s, lalu settle `hp-small` 1 s/layar mundur) saat RAM bebas 0,45–0,6 GB; dengan 1,2 GB bebas lulus semua. Console: hanya 404 `/_vercel/insights/script.js` (hanya ada di Vercel). `typecheck`, `lint`, `format:check` situs lulus.
- **Temuan, perlu keputusan (tidak diubah):**
  1. Gerbang pintu Kreatekno (`DOOR_GATES`) menahan kamera di depan pintu sampai Bu Dewi masuk, sedangkan jam Bu Dewi di lobi maksimal 1,8× langkahnya. Scroll rata di PC: scroll masuk jeda K6 di detik 4,0 dan keluar di 5,2, kamera baru tiba di K6 di detik 6,2; kamera tertinggal ≥ 0,5 layar selama 4,9 s (maks 3,1 layar). HP dan tablet tertinggal maks 1,4 layar selama 3,1 s dan menyusul di dalam jeda K6 yang panjang. Scroll cepat PC: tertinggal maks 4,75 layar.
  2. Ujung truck K5a.4 → K5a.6 (tahap 6, jam terikat scroll, issue #2): pada scroll rata Bu Dewi bergerak 6–7,6 m/s lalu Heru ±5 m/s masuk pintu sementara kamera sudah hampir diam di K5a.6 (xs 14,9–15,12). Langkah dibatasi ±2,5 m/s, jadi kaki meluncur.
  3. Tersendat saat set ruko jauh dibangun ulang di jeda K6 waktu scroll mundur (xs ±18,1–18,4): 106–260 ms tanpa throttle, 534–844 ms dengan CPU 4×. Saat dilepas maju (awal jeda K7): 248–532 ms.
  4. Tablet 768×1024: di perhentian K7c tombol "Lihat semua artikel" sepenuhnya di luar layar tetapi bisa di-Tab (kotak anchor halaman bukunya masih sebagian di layar, `quadVisible`). Di tablet copy tetangga terpotong di tepi layar pada perhentian K6, K7 dan K8.
  5. HP dan tablet: di perhentian polaroid baris atas judul strip tampil besar, terpotong dan sebagian di bawah header; di perhentian tombol K7e teks artikel kiri sebagian di bawah header. PC K8: tepi atas pita kaca ±6 px di bawah header (teks bebas).
- Uji HP 375×812 pertama sempat gagal menunggu world siap (fallback still saat RAM laptop ±0,6 GB); diulang dan lulus.
- Tes HP fisik: build produksi di `http://192.168.1.13:3300/` (Wi-Fi TP-Link) atau `http://10.124.86.149:3300/` (Wi-Fi bawaan), contoh `?k=K6`, `?k=K8`, `?k=K9.1`.
- Catatan: issue #17 (testimoni jadi 3) akan mengubah K6; cek K6 diulang setelah itu.
- Tes HP fisik (Android user, build produksi port 3300): lancar (user, 13 Nov). Model HP dan angka FPS tidak dicatat.
- Belum: keputusan temuan 1–5, persetujuan tahap 7. Tidak ada commit.

### 2026-11-13 (tahap 7 langkah 6: perbaikan temuan)

- Keputusan user ("Perbaiki temuan dulu" dan jawaban pilihan): temuan 1 dolly lebih panjang; temuan 2 tetap di issue #9 (tidak diubah); temuan 3 deret ruko jauh disembunyikan, tidak dilepas; temuan 4–5 semuanya diperbaiki (Tab tablet, judul di bawah header HP, pita K8 PC, copy tetangga tablet).
- Diubah:
  - `takes/home/timing.ts`: gerak K5a.6 → K6 0,9 → 2,0 layar. Take PC 20,4 → 21,5 layar scroll, HP 22,95 → 24,05. Gerbang pintu, jam tokoh, cahaya, penanda lompat dan fade still dihitung dari `SEG`, jadi ikut sendiri.
  - `world/index.ts`:
    - selama gerbang pintu Kreatekno menahan kamera, Heru dan Bu Dewi mengejar posisi scroll, bukan posisi kamera. Sebelumnya target jam Bu Dewi ikut tertahan tepat di depan titik gerbang, jadi ia melambat mendekatinya dan kamera menunggu lebih lama;
    - deret ruko jauh (`row.far`) tidak lagi dilepas di K6 → K7 dan dibangun ulang saat mundur; tetap disembunyikan di lobi oleh `setOutside`. Menyimpang dari aturan "maksimal dua set hidup" (3.2) atas keputusan user;
    - di potret (9:16), copy lobi yang kotaknya terpotong tepi layar atau header memudar (porsi di dalam layar di bawah header 0,95 → 0,995, `smoothstep`). Copy yang sedang dibaca di setiap perhentian 100% di dalam layar (diukur di tablet, 375 dan 360), tetangga yang terpotong ≤ 0,93. Copy yang pudar penuh `visibility: hidden`, jadi tidak bisa di-Tab.
  - `takes/home/lobby.ts`: kamera PC K8 6 cm lebih tinggi. Di 1280×720 pita kaca mulai di y 86 (header sampai 76; sebelumnya 71), note bawah berakhir di 690.
  - `sets/row.ts`: komentar. Still PC dan HP K8 dirender ulang (`stills.mjs 80 K8`, `stills.json` diperbarui). Alat tes: `issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs` ke take 21,5 / 24,05.
- Dicek (build produksi port 3300; render hanya di chat):
  - scroll rata 2 s/layar (PC, tablet, HP 375, HP 360): kamera tiba di jeda K6 0,16–0,41 s setelah scroll (sebelumnya PC 2,2 s, potret ±2,2 s); kamera tertinggal maks 0,86 layar selama 1,7 s (sebelumnya PC 3,1 layar selama 4,9 s). Scroll cepat: kamera tetap menunggu Bu Dewi (aturan issue #10), PC tiba di K6 2,4 s setelah scroll dari keadaan awal (sebelumnya 2,0 s);
  - daun pintu terbuka penuh (−1,45 rad) dan Heru masih menahannya setiap kali kamera lewat; copy lobi hanya tampil di sekitar jedanya (0 frame di luar); tidak ada tokoh muncul, hilang atau melompat di dalam frame di lobi; laju di lobi Bu Dewi ≤ 2,55 m/s, Wildan ≤ 1,99 m/s;
  - interaksi ID 87/87, EN 45/45, Tab di perhentian tengah tablet/375/360 24/24 (tablet K7c sebelumnya gagal);
  - anggaran (`lobby.mjs`, 392 titik per format): PC terberat 79 draw call / 103,6 rb segitiga, HP 67 / 97,0 rb;
  - memori 3 putaran K5a.4 ↔ ujung: geometri 180 dan tekstur 76 tetap, heap 14,9 → 15,7 MB;
  - CPU 4×: PC 33,1 fps (sebelumnya 26,8), HP 37,8–44,6 fps (sebelumnya 34,7–38,9); tersendat 0,5–0,8 s saat mundur di K6 hilang;
  - fallback tanpa WebGL di K8 PC dan HP cocok dengan still baru;
  - `issue4-loading.mjs` 25/25, `issue4.mjs` 73/73, `typecheck`, `lint`, `format:check`, `build` lulus. Console hanya 404 Vercel Insights.
- Belum / catatan:
  - frame panjang yang tersisa (0,2–0,9 s) muncul di tempat berbeda tiap putaran saat RAM laptop bebas < 1 GB. Satu yang berulang: awal jeda K7 saat scroll maju (0,53 s kemarin, 0,59 s hari ini dengan CPU 4×); dugaan copy HTML K7 yang pertama kali ditampilkan, belum dibuktikan;
  - di HP, perhentian ikhtisar K6 dan K7 sekarang hanya menampilkan copy polaroid/buku yang utuh di layar; yang terpotong tepi kosong;
  - build akhir (dan `issue4.mjs` 73/73) ikut membawa perubahan sesi lain yang belum di-commit di `takes/home/index.ts` (issue #15, kamera meja K2.1/K2.2, sebelum lobi). File itu tidak diubah di sini;
  - temuan 2 tetap di issue #9; persetujuan tahap 7. Tidak ada commit.
- Tes HP fisik setelah perbaikan (Android user, build produksi port 3300, `http://192.168.1.5:3300/`; IP Wi-Fi TP-Link berubah dari .13): lancar (user, 13 Nov).

### 2026-11-13 (tahap 7 disetujui)

- Tahap 7 disetujui user ("Setujui tahap 7"). Status di bagian 5 jadi ✅.
- Belum: commit dan push langkah 5–6 tahap 7 (copy, halaman, still, perbaikan temuan) lewat sesi induk, hanya file tahap 7 dan entri lognya. Checkout ini juga berisi pekerjaan Solusi dan issue #15 (`takes/home/index.ts`) yang belum di-commit dan tidak ikut. Issue #9 (laju jalan ruko) dan #15–#17 masih terbuka; #17 akan mengubah K6.

### 2026-11-13 (issue #15: kamera meja K2.1/K2.2)

- Penyebab:
  - PC: kamera solver K2.1 dan K2.2 sedikit mendongak (+3,5° dan +6,6°). Di 1280×720 tepi bawah panel depan ada di 721/771 (K2.1) dan 768/762 (K2.2) dari 720. Selama dolly K2 → K2.1 panel turun sampai 846.
  - HP 375×812: panel utuh tapi kecil (44–49 px). Dua panel satu shot sudah selebar layar (ujung luar −6/378 dan −28/390 px), jadi kamera tidak bisa lebih dekat tanpa memotong panel. User memilih panel utuh (pilihan A, 13 Nov); kamera HP tidak dibuat lebih dekat.
- Diubah hanya `site/world/takes/home/index.ts` (`data.json` tetap):
  - PC: `TILT` K2.1 0,07 rad dan K2.2 0,062 rad menunduk, `DIP` 0,1 rad tunduk tambahan di tengah dolly K2 → K2.1 (nol di kedua ujung). Keduanya dikali (1 − format), jadi nol di HP.
  - HP lebih ramping dari 9:16: K2.1 mundur 0,45 m, K2.2 mundur 0,6 m dan berputar 0,013 rad ke kiri, dikali `narrowness(aspect)` (0 di 9:16 dan lebih lebar, 1 di 375×812, maks 1,5). Tablet dan 9:16 tidak berubah.
  - Hanyut setelah K2.1, whip, settle dan jalur K2.2 → K3 memakai kamera keyframe yang sama.
- Dicek (Playwright, kotak layar panel depan D1–D4, kepala dan gelembung pikiran per sampel K2 → K2.1 (17 titik) → K2.2; build produksi dan dev):
  - PC 1280×720: tepi bawah panel maks 692 dari 720 di hold dan selama dolly; 1440×900: 843 dari 900. Gelembung teratas ≥168 px, header berakhir di 76.
  - HP 375×812: kedua panel utuh, sisi 11–20 px di hold, minimal 3–5 px saat hanyut dan settle, tinggi ±40 px. 412×915 sisi ≥3 px; 360×640 (9:16) 34–39 px, sisi ≥10 px. Tablet 768×1024 sama seperti sebelumnya.
  - Jalur K2.2 → K3 PC dan HP mulus (posisi, pitch, yaw per 1/12 jalur). Frame PC dan HP dicek visual (hanya di chat).
  - Komentar Penyebab/Perbaikan/Dicek/Belum di issue #15. Typecheck, ESLint dan Prettier lulus untuk file yang diubah; `next build` lulus.
  - Still PC K2.1 dan K2.2 dirender ulang (`stills.mjs 80 K2.1,K2.2`); still HP keluar identik byte per byte (9:16 tidak berubah), `stills.json` tidak berubah.
  - Build produksi port 3300: `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25. Dua putaran sebelumnya gagal di cek waktu loading (server baru menyala, RAM bebas 486 MB); putaran ketiga lulus semua.
- Di-commit ke `main` setelah dikonfirmasi user ("commit jangan di push"): hanya `takes/home/index.ts`, still PC K2.1/K2.2 dan entri log ini. Belum: push dan tutup issue #15; hasil tes HP fisik belum dilaporkan.

### 2026-11-13 (tahap 7 langkah 5–6 di-commit)

- Atas permintaan user ("commit perubahan tahap 7"): langkah 5–6 di-commit ke `main` (belum di-push). Isinya hanya file tahap 7 (props lobi, stills, `HomeStage`/`HomeTake`, `world/index.ts`, `row.ts`, `takes/home/lobby.ts`, `timing.ts`, alat `tools/render`), di `messages` hanya subtree `home`, dan di `PLAN.md` hanya status dan plan tahap 7 serta entri log tahap 7. Tidak ikut: pekerjaan Solusi, `takes/home/index.ts` dan entri log issue #15. Isi commit dicek sendiri (typecheck, ESLint, `next build`).

### 2026-11-13 (issue #16: copy Cara kerja mengisi panel ruko)

- Penyebab: kotak copy panel ruko diberi `padding: 4cqh 4.5cqw` pada dirinya sendiri. Satuan `cq` di sebuah elemen mengacu ke container di atasnya, dan kotak ini tidak punya, jadi padding dihitung dari layar (PC 1280×720 57,6 / 28,8 px, HP 375×812 16,9 / 32,5 px). Area isi kotak PC 393×148 tinggal 278×90 px, dan semua ukuran teks `cqw` di dalamnya ikut mengecil: judul 22 px, judul langkah 17 px, isi di batas minimum 13 px. Tombol memakai ukuran biasa 16 px.
- Diubah hanya blok "Copy on the panels of the row" di `site/components/home/stage.css`: padding kotak dihapus, jarak tepi pindah ke isi (`margin-inline: 6cqw`); kicker 4,4cqw, judul 10cqw, judul langkah 6,6cqw, isi 4,9cqw (line-height 1,3), tombol 5,2cqw dengan knob 10,5cqw dan panah 8cqw. Versi tumpuk (tanpa JS, reduced motion) tidak berubah; still fallback memakai CSS yang sama, still tidak dirender ulang.
- Dicek (build produksi port 3300, Playwright, di perhentian kamera tiap panel, ID dan EN):
  - HP 375×812 (kotak 310×117): judul 31 px, judul langkah 20 px, isi 15 px, tombol 16 px. 360×640 (297×112): 30 / 20 / 15 / 15,5 px. Tablet 768×1024 (492×185): 49 / 32 / 24 / 25,5 px. PC 1280×720 (393×148): 39 / 26 / 19 / 20,5 px. PC 1920×1080 (590×222): 59 / 39 / 29 / 31 px.
  - Bidang teks mengisi 77–86% lebar dan 77–83% tinggi kotak. Langkah yang isinya 2 baris (ID Luncurkan, EN Build and test) mengisi 66% tinggi; ID Bangun dan uji 65% lebar. Tombol 75–84% lebar, tingginya proporsi tombol (38%). Tidak ada teks terpotong atau meluap; jarak teks ke tepi kotak minimal 9 px (360×640), ditambah inset 0,08 m kotak dari tepi panel.
  - Still fallback (tanpa WebGL) di 375×812, 360×640, 768×1024, 1280×720 dan 1920×1080, ID dan EN: keenam blok tampil, isi sama, tidak meluap.
  - Posisi perhentian HP di jalan ruko bergeser sejak hold lobi berubah: panel di tengah layar pada 11,78 / 12,26 / 12,74 / 13,22 / 13,70 / 14,18 layar (take 9:16 24,05). `HP_AT` di `tools/render/lib.mjs` masih memakai nilai lama (11,75 / 12,13 / 12,85 / ...); still HP yang ada masih tepat di panel, tapi nilai itu perlu diperbarui sebelum still HP dirender ulang. Tidak diubah di sini.
  - Frame dicek visual (hanya di chat). Typecheck, ESLint, Prettier dan `next build` lulus; `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25.
  - Komentar Penyebab/Perbaikan/Dicek/Belum di issue #16 (issuecomment-6844191924).
- Di-commit ke `main` setelah dikonfirmasi user ("commit"): hanya `site/components/home/stage.css` dan entri log ini. Belum: push dan tutup issue #16, tes HP fisik.

### 2026-11-13 (issue #17: testimoni di papan lobi jadi tiga)

- Penyebab (CR, bukan bug): papan K6 dibangun mengikuti frame akhir video `k6 - k5a.6`, 7 polaroid 0,41 × 0,54 m (4 + 3). Di HP kamera berhenti di strip lalu tiap polaroid: `LOBBY_STOPS.K6` 8, hold K6 HP 2,3 layar. Diukur di build produksi: HP 375×812 8 perhentian (17,30–19,61 layar, take 24,05), PC 1280×720 7 polaroid 169×223 px dengan kutipan di batas minimum 11 px.
- Diubah:
  - `world/sets/lobbyLayout.ts`: 3 polaroid satu baris di tengah papan, 0,52 × 0,685 m (1,27×), x −0,66 / 0 / 0,66, y −0,13 (tepi luar 0,92 m, catatan sudut mulai 1,015). Strip dan catatan sudut tetap.
  - `world/sets/lobby.ts`: posisi foto abu-abu sebanding dengan tinggi kartu (0,08 m dari tengah pada kartu 0,54 m), supaya foto HTML (`cq`) tetap tepat di atasnya. Komentar.
  - `world/takes/home/lobby.ts`: perhentian HP K6 = strip lalu polaroid 1, 2, 3 dari kiri ke kanan; anchor `testi-0..2` stop 1–3. Perhentian strip diturunkan (y 0,42 → 0,18 dari tengah papan) karena baris polaroid lebih rendah dari baris atas lama; seluruh papan masuk frame di bawah header.
  - `world/takes/home/timing.ts`: `LOBBY_STOPS.K6` 8 → 4, hold K6 HP 2,3 → 1,1 layar (unit perhentian 1,01 → 1,03, tiap perhentian tetap 0,17 layar). Take 9:16 24,05 → 22,85 layar; PC tetap 21,5 layar scroll.
  - `messages/{id,en}.json`: `home.testimonials.items` 3 item; alt `home.stage.k6` "tiga polaroid" / "three testimonial polaroids".
  - Halaman: `lobbyStills.ts` (`LOBBY_KEYS` tanpa K6e–K6h), komentar `Corkboard.tsx`, `HomeStage.tsx`, `lobby.css`. Penanda `#testimoni` ikut sendiri dari `LOBBY_STOPS`.
  - Still: PC K6 dan HP K6–K6d dirender ulang (`BASE=http://localhost:3300 stills.mjs 80 ...`), HP K6e–K6h dihapus, `stills.json` = versi HEAD + entri K6 baru. Still K7 PC/HP keluar identik byte per byte. Still K5a.6 PC/HP, K8 PC dan K9.1 HP ikut berubah saat dirender ulang tetapi bukan karena issue ini (lihat temuan); dikembalikan ke HEAD.
  - Alat: `tools/render/lib.mjs` (`LOBBY_HP.K6` 1,1 dengan 4 kunci, `LOBBY_COPY`), komentar `stills.mjs`, take 22,85 di `issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs`.
- Dicek (build produksi port 3300, Playwright GPU, `?hud`, kamera lewat `jump` tanpa scroll; render hanya di chat):
  - HP 375×812 dan 360×640, tablet 768×1024: 4 perhentian di hold K6 (17,30–18,40 layar), masing-masing 0,17 layar seperti sebelumnya; polaroid di perhentiannya 297×391 (375), 285×375 (360), 385×507 px (tablet), kutipan 18,4 / 17,7 / 23,8 px, 100% di dalam layar di bawah header. Di perhentian strip hanya copy polaroid tengah yang tampil (yang terpotong tepi pudar, aturan langkah 6).
  - PC 1280×720: 3 polaroid 215×283 px, kutipan 13,3 px (sebelumnya 169×223, 11 px). 1920×1080: 322×424 px, kutipan 20 px. Tidak ada teks meluap, ID dan EN.
  - `#testimoni`: PC 17,85 (tengah hold), HP/tablet 17,387 (perhentian strip).
  - Dolly K5a.6 → K6 dan truck K6 → K7 di HP (sekarang dari polaroid kanan) mulus, tidak menembus apa pun. Bu Dewi tidak masuk frame selama hold K6 dan K6 → K7 di 375, 360 dan tablet (paling dekat 0,47 m dari sumbu badannya, di samping/belakang kamera di perhentian polaroid kanan).
  - Fallback tanpa WebGL (375, 360, 768, 1280, 1920; ID dan EN): still K6, K6b, K6c, K6d bergantian per perhentian dengan copy strip / polaroid 1 / 2 / 3; PC 3 polaroid di still K6. Versi tumpuk (reduced motion, tanpa JS): 3 polaroid dan still K6.
  - Console hanya 404 `/_vercel/insights/script.js`.
  - `typecheck`, `lint`, `format:check` seluruh situs dan `next build` lulus.
  - Regresi (build produksi port 3300): `issue4-loading.mjs` 25/25, `issue4.mjs` 73/73 setelah RAM dilegakan user (RAM bebas 540–1400 MB). Dua putaran sebelumnya dengan RAM bebas 62–102 MB gagal di kasus yang berbeda-beda, semuanya sebelum lobi: cek waktu scroll di layar 6,5–9,2 (tablet, lalu HP) dan timeout menunggu world siap.
- Temuan (tidak diubah): still K5a.6 PC dan HP di repo dirender sebelum lobi asli terlihat lewat kaca fasad dan sebelum posisi Heru tahap 7; render ulang sekarang menampilkan lobi dan Heru di dalam pintu. Still K9.1 HP berbeda 332 piksel (tokoh), K8 PC 3 piksel.
- Di-commit ke `main` setelah dikonfirmasi user ("Commit, jangan push"): hanya file #17 dan entri log ini; di `messages` hanya testimoni dan alt K6, di `stills.json` hanya entri K6. Belum: push dan tutup issue #17, tes HP fisik.

### 2026-11-13 (tahap 8 riset: video lanjutan K9.1 → K16)

- Branch `claude/homepage-beats-lanjutan-qoxhfx` (dari `main` 035ed68) untuk lanjutan beat Home, sesi cloud.
- Acuan baru dari user di chat: `VID_20261113_185210.mp4` (852×480, 25 fps, 38,7 dtk, 16:9, satu take kontinu tanpa potongan), disalin ke `refs/footage/lanjutan/`. Isinya K9.1 sampai akhir take (beat 9b–16, tahap 8–10):
  - 0–2,4 s: lanjutan K9.1, Heru dan Bu Dewi berjalan ke pintu fasad, Wildan keluar ruang rapat dan ikut. 2,4–3 s: kamera keluar menembus pilar fasad.
  - 3–7 s: di trotoar, ketiganya keluar pintu Kreatekno dan berjalan ke kiri melewati kamera (wajah Heru dan Bu Dewi close-up ±6,5 s). 7–8,5 s: dolly in ke plakat kayu kosong dengan lampu kuningan di kiri pintu, plakat memenuhi frame (K9b).
  - 8,5–12,5 s: mundur dan crane up, ketiganya tetap berjalan ke kiri di trotoar, lalu lewat atap ruko. 12,5–15 s: langit golden ungu-jingga dengan awan low-poly, tanpa matahari terlihat. 15–18,5 s: crane down di COMPANY (billboard kosong, atap, papan COMPANY), cahaya sore jingga.
  - 18,5–23,5 s: ketiganya tiba di pintu COMPANY; Heru (daun kiri) dan Wildan (daun kanan) membuka pintu, Bu Dewi masuk di tengah, kamera ikut masuk. 24–27 s: ruang depan saat sore, lampu gantung menyala, meja staf kosong dengan hologram kubus ungu berorbit di atas tiap meja.
  - 27–31 s: maju ke pintu kayu kanan konter, masuk ruang kelas: Wildan mengajar di depan TV beroda, Bayu, Sinta, Nadia, Fajar di 4 meja, jendela sore di kiri, rak binder di kanan (K12).
  - 31–34 s: mundur keluar kelas, cahaya berganti biru senja/malam (time-lapse), ruang depan kosong dengan hologram. 34–36 s: mundur lewat pintu kaca COMPANY. 36–38,7 s: crane up sambil mundur, jalan malam, langit berbintang, billboard menyala tanpa tulisan, rolling door ruko tertutup (K16).
- Selisih dengan dokumen tim: Wildan ikut ke COMPANY; tanpa matahari terlihat di langit; K13 tanpa papan kapur, ORB, pelanggan, Heru dan Bu Dewi di konter; tanpa dolly in ke map ungu (K14); keluar lewat pintu, bukan jendela (beat 15). Video tidak punya versi 9:16.
- Copy yang sudah ada di `messages`: `home.about` (9b), `home.practice` (13), `home.cta` (14), `home.footer.epilogue` (16).
- Riset: three.js 0.186.1 tetap (rilis baru tidak ditemukan dengan catatan migrasi yang relevan); glow hologram dan billboard malam tanpa bloom memakai quad additive bergradasi; langit malam dan bintang dalam satu shader kubah, cek presisi `mediump` di Android.
- Container cloud ini tidak berisi isi `refs/` lain (dokumen tim, Master Lokasi, turnaround, video tahap sebelumnya).
- Jawaban user: plan gabungan tahap 8–10; copy plakat HP 2 perhentian; langit ikut video tanpa matahari; acuan video saja; copy praktik di layar TV kelas; CTA bersama footer di K16, di wajah billboard yang menyala; hologram tanpa ORB dan pelanggan.
- Plan tahap 8–10 ditulis di bagian 5; status tahap 8 🟡, tahap 9 dan 10 deskripsinya direvisi.
- Belum: persetujuan plan, langkah 1 (greybox tahap 8). Tidak ada perubahan kode, tidak ada commit.

### 2026-11-13 (tahap 8, plan disetujui, langkah 1: greybox K9.1 → K11)

- Plan tahap 8–10 disetujui user ("Plan disetujui, mulai langkah 1"). Dikerjakan di sesi cloud (branch `claude/homepage-beats-lanjutan-qoxhfx`), dev server lokal di container, render dengan Chromium + SwiftShader.
- Kode (greybox, belum final):
  - `takes/home/timing.ts`: `K9b`, `K10`, `K11`, `PLAQUE_STOPS` 2. Segmen K9.1 → K9b 2,0; jeda K9b 0,6 (PC 0,8); K9b → K10 0,9; K10 → K11 0,9; jeda K11 0,2. Take 9:16 22,85 → 27,45, PC 21,5 → 26,3 layar scroll. Jeda K9.1 0,3 tetap.
  - `takes/home/beat9.ts` (baru): kamera rig yaw/pitch lewat titik kendali (`monotone` untuk laju dan sudut, Catmull-Rom sentripetal untuk posisi). K9.1 → K9b: maju di belakang ketiganya, keluar lewat pilar sudut kanan fasad (video 2,5 s: pilar di kanan pintu), berputar melihat ke kiri sepanjang fasad, frontal di antara plakat dan pintu selagi ketiganya keluar dan berjalan ke kiri, lalu dolly in ke plakat. K9b PC: plakat + bingkai 75% lebar di FOV 36°, lampu masuk frame; HP: dua perhentian, tiap kolom 88% lebar di 50°. K9b → K10: mundur dan naik, tampak tinggi Kreatekno dan ruko elektronik, lewat atap, ke langit (K10 menengadah 24°). K10 → K11: ke kiri di langit, turun lewat billboard, atap dan papan COMPANY ke fasad frontal (K11 PC dari frame 20 s, HP pintu dan ketiganya di tengah). `trioAt`: posisi ketiganya dari scroll (greybox).
  - `sets/beat9Grey.ts` (baru, sementara): figur pengganti Heru, Bu Dewi, Wildan dan dua kotak area copy berlabel di plakat.
  - `sets/rowLayout.ts`: plakat 1,5 × 0,9 → 1,7 × 0,85 m (dengan bingkai ±1,9:1 seperti video 8 s). Plakat juga terlihat di K5a.6; still K5a.6 belum dirender ulang.
  - `takes/home/lobby.ts`: `k91View` diekspor. `takes/home/index.ts`: kamera beat 9b–11 setelah K9.1. `world/index.ts`: Heru, Bu Dewi dan Wildan asli disembunyikan setelah K9.1, figur pengganti mengikuti `trioAt`.
- Tes muat teks plakat HP (Playwright, font situs Bricolage Grotesque + Plus Jakarta Sans, kotak kolom dikurangi inset 3 cm): ukuran badan terbesar yang muat, judul 1,45×: 360 px ID 18 / EN 20 px, 375 px 19 / 21, 412 px 20,5 / 23 (kolom 1: judul + paragraf); kolom 2 (4 fakta + link) 20–23 px. Dua perhentian cukup, jauh di atas batas 13 px.
- Dicek (render hanya di chat): 20 titik PC 1280×720 dan HP 375×812 berdampingan dengan frame video (0,8–20 s); perhentian plakat HP 375×812 dan 360×640; halaman normal `?k=K9b` PC dan HP mendarat di tengah jeda K9b (PC 23,9, HP 25,15 layar scroll), world live; console hanya gagal memuat `va.vercel-scripts.com` (Vercel Analytics, diblokir proxy container). `tsc --noEmit`, ESLint dan Prettier lulus untuk file yang diubah.
- Anggaran (sapuan tiap 0,02 layar dari K9.1 ke K11 lalu mundur, 462 titik per format): terberat PC 175 draw call / 165 rb segitiga, HP 146 / 139 rb, keduanya tepat saat kamera keluar lewat pilar (x ±23,5 layar): lobi (31), Kreatekno, jalan, deret ruko dan ruko buah/laundry digambar bersamaan. Di atas batas 120 / 150 rb; diperbaiki di langkah 2 dengan pelepasan set (ruang rapat, taman dan lobi setelah kamera di luar, deret ruko jauh).
- Belum / catatan untuk review:
  - laju jalan greybox terlalu cepat (±5 m/s pada scroll 2 s/layar) karena tokoh terikat scroll; langkah 2 memakai jam tokoh yang mengejar scroll dan gerbang kamera (pola tahap 6–7);
  - di video ketiganya berjalan ke arah kamera dan lewat di sampingnya (6,5 s); greybox lewat di depan plakat;
  - langit K10 tanpa awan (awan situs hanya rendah di cakrawala), atap ruko masih bidang polos, plakat dan lampu masih bentuk tahap 6, cahaya sore jingga di COMPANY belum ada (golden dari lobi): langkah 2;
  - `tools/render/issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs` masih memakai take 21,5 / 22,85.
- Tidak ada commit.

### 2026-11-13 (tahap 8 langkah 2: set, gerak, cahaya)

- Disetujui user ("Lanjut langkah 2"). Sesi cloud, dev server dan render Chromium + SwiftShader di container.
- **Gerak** (`takes/home/outsideCast.ts`, bagian tahap 8; figur pengganti greybox dan `sets/beat9Grey.ts` dihapus):
  - jam jalan Heru dan Bu Dewi diteruskan setelah lobi (`BT`): daun pintu Kreatekno terbuka (closer, ke dalam), Heru keluar dulu, Bu Dewi, lalu Wildan dari ruang rapat; ketiganya belok kiri di trotoar (Heru di sisi jalan, Bu Dewi, Wildan di sisi ruko), lewat plakat dan terus menyusuri deret ruko sampai x 38; daun menutup setelah Wildan lewat;
  - selagi kamera hanya melihat langit, jam melompat ke trotoar COMPANY (dipindah tak terlihat, mekanisme `stepOutClock`); ketiganya berjalan dari kanan ke pintu dan berhenti menghadapnya: Heru di daun kiri, Bu Dewi selangkah di belakang tengah, Wildan di daun kanan (pintu dibuka di tahap 9);
  - Wildan (`wildanStride`, `poseWildanOut`): mulai berjalan bersama setelah jam lobinya selesai; kalau jam bersama sudah lewat saat itu, ia tertinggal sebanyak selisihnya dan menyusul dengan 1,35× langkah (maks 1,8×, sama dengan lobi), jadi tidak pernah melompat. Uji scroll pertama menemukan lompatan Wildan di HP (x 23,28) sebelum mekanisme ini;
  - gerbang kamera `PLAQUE_GATE`: kamera menunggu di depan fasad sampai ketiganya melewati plakat, baru dolly in;
  - gerak K9.1 → K9b 2,0 → 3,0 layar (video 8,5 dtk; ±13 dtk jalan dari K9.1 sampai ketiganya lewat plakat). Take 9:16 28,45, PC 27,3 layar scroll.
- **Kamera** (`takes/home/beat9.ts`): di lobi kamera lewat di atas kepala (1,9 m) di tengah separuh kiri lobi, Wildan berjalan di kanannya seperti video; menembus bagian fasad pejal di kiri pintu (sisi plakat) dan berbelok kanan ke pintu. Video keluar lewat pilar di kanan pintu lalu menoleh ke kiri sepanjang fasad; dengan arah itu frame memuat seluruh deret ruko, lobi dan ruang rapat sekaligus (155 draw call, 207 rb segitiga; ruang rapat terlihat 82 rb piksel di frame itu, jadi tidak bisa disembunyikan). Penyimpangan dari video demi anggaran.
- **Set:**
  - plakat (`sets/row.ts`): bingkai kayu gelap dengan bevel, muka krem; lampu leher angsa kuningan (pelat, lengan tabung, kap lonceng); cahaya lampu tanpa bloom: bohlam, halo dan genangan cahaya hangat additive di dinding dan plakat (`setLamp`, menyala mengikuti golden hour);
  - atap (`sets/shop.ts` `roofRims`, `ROOF_DECK`): dak abu muda di seluruh kedalaman dan parapet warna trim tiap ruko, Kreatekno (ungu) dan ruko ujung. Sebelumnya bagian atap di atas toko terbuka;
  - langit (`sets/sky.ts`): kubah sore jingga (ungu → pink → oranye, warna disampel dari video 14 dtk) di atas kubah golden (`setSunset`); 9 awan tinggi dalam satu mesh untuk K9b–K11 saja, hanyut ke kanan selama hyperlapse (`setHigh`); merpati K0 disembunyikan setelah pagi (`setBirds`).
- **Cahaya** (`core/light.ts`): preset `SUNSET` (warna saja, arah matahari tetap golden, jadi shadow map tidak digambar ulang selama blend), masuk dari naik ke langit sampai turun di COMPANY.
- **Alat:** `tools/render/lib.mjs` memakai Chromium bawaan Playwright kalau Edge/Chrome tidak ada (container cloud); `issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs` ke take 27,3 / 28,45. `debug().clocks` memuat `LT` dan `BT` untuk alat review.
- **Dicek** (render hanya di chat):
  - 20 titik PC 1280×720 dan HP 375×812 berdampingan dengan video;
  - anggaran (sapuan tiap 0,04 layar K9.1 → K11, `?shot`): PC terberat 99 draw call / 124 rb segitiga, HP 85 / 122 rb; bagian keluar (tiap 0,03) PC 82 / 108 rb, HP 67 / 102 rb;
  - scroll sungguhan dalam waktu simulasi (SwiftShader ±5 dtk per frame, world melangkah maks 0,1 dtk per frame; scroll 2 dtk/layar): PC dan HP maju, PC dan HP mundur: tidak ada tokoh yang melompat di frame, laju terlihat maks 2,53 m/s, kamera menunggu ±2 dtk di gerbang plakat;
  - `tsc --noEmit`, ESLint, Prettier untuk file yang diubah.
- **Temuan di luar tahap 8:** K1 PC 122 draw call / 167 rb segitiga dengan `?shot` (seluruh deret dan lobi dimuat); kode `main` memberi angka yang sama di container ini (tahap 8 menambah ±1 rb segitiga). Batas 120 / 150 rb; log tahap 6 mencatat 119 / 147 rb.
- **Belum:** copy plakat, halaman, still (langkah 3); `issue4*.mjs` belum dijalankan ulang (tools tanpa `node_modules` di container); still K5a.6 masih plakat lama; cahaya K11 lebih pink dari video dan jendela COMPANY belum menyala hangat; arah jalan ketiganya lewat di depan plakat (video: ke arah kamera).

### 2026-11-13 (tahap 8 langkah 3: copy plakat dan halaman)

- Atas permintaan user ("Lanjutkan" setelah langkah 2). Sesi cloud.
- **Copy plakat** (`components/home/props/Plaque.tsx`, `plaque.css`, ID/EN dari `home.about`): kolom kiri judul `#h-tentang` + paragraf, kolom kanan 4 fakta dengan ikon centang + link "Kenali kami lebih jauh" ke `/tentang` (EN `/about`). HTML asli dari server; world menempelkan tiap kolom di muka plakat (`about-0`, `about-1`, `takes/home/beat9.ts` `plaqueAnchors`), ukurannya diukur di tempat kamera membacanya (16:9 jeda K9b, 9:16 perhentian kolomnya), muncul di ujung dolly ke plakat dan pergi saat kamera mundur (`plaqueCopyFade`); di 9:16 kolom yang terpotong tepi layar memudar seperti lobi. Warna tulisan kayu gelap dan tinta hangat di muka krem.
- **Halaman:** penanda `#tentang` (16:9 tengah jeda K9b, 9:16 perhentian pertama; `components/home/plaqueStills.ts`), versi tumpuk (still K9b lalu kedua kolom sebagai section), still PC K9b, K11 dan HP K9b, K9b-2, K11 (`tools/render/stills.mjs`, `lib.mjs`: kunci plakat), fallback tanpa WebGL dengan copy di still lewat `quadMatrix3d`, teks alt `home.stage.k9b`, `k11` (ID/EN). Still K5a.6 PC/HP dirender ulang (plakat baru, lobi asli lewat kaca).
- **Perbaikan selama langkah ini** (`world/index.ts`):
  - Wildan tidak muncul di still K11: blok kursi per format mendudukkannya lagi setelah pose jalan; pose luar sekarang diulang setelah itu dan setelah Wildan/Andi selesai dibangun;
  - setelah lompatan (`#tentang`, `jump`) Wildan tertinggal di ruang rapat: jamnya disetel ulang saat modulnya selesai dimuat dan saat lompat; jamnya disusulkan bila ia tidak terlihat (garis pandang dari jalan hanya lewat kaca fasad, ruang rapat tidak pernah terlihat dari luar);
  - scroll mundur: Wildan sempat melompat (x ±22,8) karena lepas dari jalan bersama sebelum titik awalnya; syarat "bagian lobinya selesai" sekarang hanya untuk bergabung, dan saat lepas jam lobinya mulai dari titik akhirnya.
  - lampu plakat: halo lebih redup dan lebih oranye.
- **Dicek** (render dan screenshot hanya di chat):
  - muat teks (overflow 0): PC 1280×720 judul 35 px, paragraf 22,8 px, fakta 23,6 px; HP 375×812 judul 25,8 / paragraf 16,8 / fakta 17,4 px; 360×640 24,7 / 16,1 / 16,7 px; ID dan EN;
  - `#tentang` di halaman live: PC mendarat di tengah jeda K9b (24,9 layar scroll), HP di perhentian pertama (25,96); copy tampil, ketiga tokoh di trotoar; di K8 (`#faq`) copy plakat tersembunyi dan link tidak bisa di-Tab;
  - tanpa WebGL (PC, 375, 360): still K9b dengan copy di tempatnya, `#tentang` mendarat benar; reduced motion dan tanpa JS: section Tentang dengan still K9b, still K11 tidak tampil;
  - scroll waktu simulasi K9.1 ↔ K11 (2 dtk/layar PC dan HP maju dan mundur, 0,6 dtk/layar PC maju dan HP mundur): tidak ada tokoh melompat di frame; laju terlihat ≤ 2,56 m/s pada scroll rata; scroll cepat kamera menunggu ±4,7 dtk di gerbang plakat;
  - `tsc --noEmit`, ESLint, `format:check` seluruh situs, `next build` lulus; chunk tahap 8 ≤ 15,5 KB gzip.
- **Belum / catatan:** `issue4*.mjs` belum dijalankan (render SwiftShader ±5 dtk per frame di container); Playwright yang dipakai alat di container adalah 1.63.0 bawaan (bukan 1.64.1 yang disetujui untuk laptop); di HP 375 still 9:16 terpotong di sisi (sama seperti panel beat 5 dan lobi); review user.

### 2026-11-13 (tahap 9 langkah 1: greybox K11 → K13)

- Atas permintaan user ("Lanjutkan" setelah tahap 8 langkah 3). Tahap 9 dikerjakan dengan pola tahap 8: langkah 1 greybox, langkah 2 set/gerak/cahaya, langkah 3 copy dan halaman, review di akhir tiap langkah. Pertanyaan tahap 9 sudah dijawab di plan gabungan (copy praktik di layar TV, hologram tanpa ORB dan pelanggan); riset tahap 8 (glow additive tanpa bloom) berlaku untuk hologram.
- Kode (greybox, belum final):
  - `takes/home/timing.ts`: `K12`, `K13`. K11 → K12 2,8; jeda K12 0,8; K12 → K13 1,1; jeda K13 0,2 (ujung take sementara sampai tahap 10). Take 9:16 28,45 → 33,35.
  - `takes/home/beat12.ts` (baru): kamera dari video 21–34 dtk. Mendekat ke pintu COMPANY selagi daunnya dibuka, masuk di belakang Bu Dewi (video 22–24), melihat seluruh ruang depan dari dalam pintu (24–26), lewat di atas kepalanya melalui celah meja tengah, memutari ujung kanan konter ke pintu kayu belakang, masuk kelas (26,5–29). K12: dari belakang kelas, tinggi, Wildan di kiri TV dan staf di meja (9:16: layar TV 88% lebar untuk copy). K12 → K13: mundur lurus keluar pintu belakang, di atas konter, ke tengah ruang (K13: konter frontal). Mengikuti layout ruang depan per format (`roomFrame`).
  - `sets/companyFront.ts` `roomFrame` (baru): dinding, pintu belakang dan meja staf di ruang dunia per layout step. `sets/classLayout.ts` (baru): kelas 5,7 m di balik dinding belakang, lebih sempit dari ruang depan (3 m kiri, 3,3 m kanan pintu): TV beroda, posisi Wildan, meja 2 × 2 (baris jauh Sinta, Nadia; dekat Bayu, Fajar), jendela kiri, rak binder kanan. `sets/classroom.ts` (sementara): kelas berupa kotak, layar TV berlabel area copy, figur pengganti staf dan Wildan, kubus ungu pengganti hologram di atas meja ruang depan.
  - `takes/home/outsideCast.ts` `BT2`: Heru dan Wildan berdiri di luar ayunan daun (di ujung bebasnya), kedua daun terbuka keluar, Bu Dewi berjalan masuk beberapa langkah.
  - `world/index.ts`: ruang depan dibangun ulang dari naik ke langit (K9b → K10) dan tampil sejak daun mulai terbuka; staf, gelembung pikiran dan HP Sinta tidak tampil (staf di kelas); logika lobi (cahaya, set luar) tidak berlaku lagi di COMPANY; Andi disembunyikan di COMPANY; Heru, Bu Dewi dan Wildan tidak digambar setelah kamera lewat pintu belakang; kelas hanya digambar dari dekat pintu belakang.
- Dicek (render hanya di chat): 18 titik PC 1280×720 dan HP 375×812 berdampingan dengan video 21,5–33,5 dtk. Anggaran (sapuan tiap 0,05 layar K11 → K13): PC terberat 110 draw call / 129 rb segitiga, HP 109 / 132 rb (keduanya di ujung jeda K11 dengan ruang depan tampil lewat pintu). Sebelum kelas dibatasi ke dekat pintu belakang: 137 draw call (kotak greybox kelas, ±45 mesh, di balik dinding). `tsc --noEmit`, ESLint, Prettier untuk file yang diubah.
- Belum / untuk langkah 2: dinding belakang ruang depan belum berlubang dan daun pintu kayu belum terbuka (kamera menembus dinding: frame cokelat polos di video 28,5 dan 31,5 dtk); cahaya sore di dalam dan time-lapse ke senja biru (video 31–33,5); tangan Heru dan Wildan di daun pintu dan gerbang kamera di pintu COMPANY; set kelas detail (chunk sendiri, digabung per material), staf duduk dan Wildan mengajar (tokoh asli), hologram kubus berorbit dengan glow; Bu Dewi dipindah dari ruang depan sebelum K13 (video: ruang kosong).

### 2026-11-14 (tahap 9 langkah 2: set, gerak, cahaya)

- Atas permintaan user ("Lanjutkan" setelah greybox tahap 9). Proses kerja sesi sempat di-restart di tengah langkah ini; perubahan di working tree utuh dan pekerjaan dilanjutkan.
- **Set:**
  - ruang depan (`sets/companyFront.ts`): dinding belakang berlubang di pintu kayu (geometri bentuk dengan UV bidang yang sama, jadi peta AO tetap); daun pintu pada engsel di tepi kirinya (`backDoor`), terbuka ke ruang depan saat kamera mendekat dan tetap terbuka sampai K13 (video 28–33 dtk); kusen di sekeliling lubang;
  - kelas (`sets/classroom.ts`, chunk sendiri dimuat saat kamera naik ke langit): dinding dengan jendela lebar berbingkai oranye (langit sore di baliknya, tanpa cahaya), skirting oranye, TV beroda dengan layar putih (tempat copy praktik, langkah 3), meja 2 × 2 dengan buku catatan dan kursi oranye, rak binder warna-warni, lampu gantung dengan kap oranye. Satu mesh berwarna per vertex + bagian tanpa cahaya: 4 draw call. Tata letak `sets/classLayout.ts` (meja sedalam meja ruang depan supaya pose duduk K2 pas, `classSeat`);
  - hologram (`sets/holograms.ts`): kubus ungu-magenta-biru berputar, dua cincin tipis, tiga titik cahaya berlari di cincin, glow ungu additive menghadap kamera, melayang naik-turun; instanced, 4 draw call untuk keempatnya; jalan di loop ambient.
- **Gerak:**
  - Heru (tangan kanan) dan Wildan (tangan kiri) memegang tepi bebas daun pintu COMPANY saat menariknya terbuka (`outsideCast` `wildanReach`, `poseWildanOut`);
  - gerbang kamera di pintu COMPANY: kamera menunggu sampai daun terbuka dan Bu Dewi di dalam (`BT2.inside`);
  - staf (Sinta, Nadia, Bayu, Fajar) duduk di kelas menghadap TV dengan pose duduk K2, tetes keringat K2 disembunyikan (`createSweat` `setVisible`); kembali ke meja masing-masing kalau scroll naik keluar COMPANY;
  - Wildan mengajar di kiri TV, tangan kiri menunjuk layar, dipindah ke kelas saat kamera sudah lewat pintu COMPANY (di balik pintu belakang yang masih tertutup); dipose sekali per layout, pose jalannya dilewati selama mengajar.
- **Cahaya** (`core/light.ts`): `EVE`, ruang depan dan kelas jingga hangat sore hari (mengikuti `sunset`, tidak berlaku di lobi); `DUSK`, time-lapse ke senja biru selama kamera mundur dari kelas (video 31–33,5 dtk), lampu gantung tetap hangat.
- **Dicek** (render hanya di chat):
  - 18 titik PC 1280×720 dan HP 375×812 berdampingan dengan video 21,5–33,5 dtk;
  - anggaran (sapuan tiap 0,05 layar K11 → K13): PC terberat 110 draw call / 136 rb segitiga, HP 109 / 139 rb (ujung jeda K11); K12 33 draw call;
  - scroll waktu simulasi K11 → K13 (2 dtk/layar, PC maju dan HP mundur): laju terlihat ≤ 2,37 m/s. Lompatan yang terdeteksi: Wildan dipindah ke kelas (x 29,6–29,7) di balik pintu belakang yang masih tertutup (uji frustum tidak memperhitungkan dinding; frame diperiksa, ia tidak terlihat), dan satu pada frame pertama setelah halaman dimuat langsung di `?k=K11` (sebelum modul lobi termuat, selama still memudar ke canvas);
  - `tsc --noEmit`, ESLint, Prettier untuk file yang diubah.
- **Belum / langkah 3:** copy praktik di layar TV, `#praktik`, still K12/K13, fallback dan versi tumpuk. Catatan: pose staf masih pose kerja K2 (Sinta memegang HP tanpa HP-nya, Fajar dan Nadia pose menggaruk/menopang dagu), belum pose mendengarkan; ruang depan sore kurang jingga dibanding video; patch cahaya pagi di lantai ruang depan masih tampil saat senja.

### 2026-11-14 (tahap 9 langkah 3: copy dan halaman)

- Atas permintaan user ("Lanjutkan langkah berikutnya" setelah langkah 2).
- **Copy di layar TV** (`components/home/props/Practice.tsx`, `practice.css`): `home.practice` (label "Praktik naik kelas" + satu kalimat) sebagai slide: garis ungu kecil, label navy, kalimat. HTML lewat anchor `practice` di layar putih TV (`beat12.ts` `practiceAnchor` per layout step, diukur di tengah jeda K12, `practiceCopyFade`: masuk saat kamera tiba di kelas, keluar saat mundur). Muncul hanya selama kelas tampil. PC 299 × 158 px (judul 22 px, kalimat 13,4 px), HP 375 px 313 × 167 px, HP 360 px EN 301 × 160 px; tidak ada yang meluap.
- **Set dan kamera disesuaikan supaya copy terbaca dan frame mendekati video 30 dtk:** TV diperbesar ke 1,9 × 1,07 m (86") dan dinaikkan sedikit; Wildan bergeser 20 cm ke kiri; titik tunjuknya di tepi kiri layar (tidak menutup copy); baris meja maju 25–35 cm; kamera K12 PC turun dari 2,15 ke 1,85 m, di tengah kelas, fov 50 (TV ±23% lebar frame seperti di video, Fajar terlihat di kanan).
- **Perbaikan:**
  - halaman yang dibuka langsung di K12 (atau lompat ke sana) membuat Wildan tertinggal duduk di ruang rapat lobi: pose mengajar diulang setelah kursi lobi dipasang (`teachKey` di-reset bersama `seatK8`);
  - garis tipis putus-putus di tengah layar TV: sisi tiang stand TV yang hampir sejajar arah pandang kamera menang uji kedalaman di SwiftShader walau berada 8 cm di belakang layar (dibuktikan dengan raycast dan toggle `colorWrite`/`depthTest`). Tiang sekarang berhenti di strip bawah bingkai.
- **Halaman:** penanda lompat `#praktik` (tengah jeda K12); still K12 dan K13 PC/HP (`tools/render` KEYS + `LOBBY_COPY` K12, `stills.json`), copy di still K12 pada fallback tanpa WebGL (`classStills.ts`: K12 masuk di 93% gerak masuk, K13 di tengah gerak keluar); versi tumpuk: penanda, still K12, copy praktik setelah copy plakat (order 29–31); alt still K12 dan K13 (`home.stage.k12`, `k13`, ID dan EN).
- Panjang take di tool review diperbarui: PC 32,2, HP 33,35 layar (`issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs`).
- **Dicek** (render hanya di chat):
  - K12 PC 1280×720 dan HP 375×812 dengan copy, fade masuk (70% di 0,45 layar sebelum tengah jeda) dan keluar;
  - fallback tanpa WebGL `#praktik` di 1280×720, 375×812, 360×640: mendarat di still K12 dengan copy terlihat, tanpa luapan;
  - versi tumpuk (reduced motion dan tanpa JS) 375 px: urutan still K9b → fakta plakat → still K12 → copy praktik; still K13 tidak tampil;
  - anggaran K11 → K13 (sapuan 0,1 layar): PC 110 draw call / 136 rb segitiga, HP 109 / 139 rb, sama dengan langkah 2;
  - `tsc --noEmit`, ESLint, Prettier.
- **Belum:** pose mendengarkan untuk staf di kelas; ruang depan sore kurang jingga; patch cahaya pagi di lantai saat senja; tahap 10 (K13 → K16).

### 2026-11-14 (tahap 10 langkah 1: greybox K13 → K16)

- Atas permintaan user ("Lanjutkan tahap berikutnya"). Pola tahap 8–9: langkah 1 greybox, langkah 2 set/gerak/cahaya, langkah 3 copy dan halaman.
- **Riset:** three.js 0.186.1 tetap (rilis lebih baru tidak ditemukan dengan catatan migrasi). Bintang: lapisan `Points` terpisah di atas kubah langit (satu draw call, posisi acak tetap, kelip di vertex shader) lebih aman di `mediump` Android daripada hash per piksel di shader kubah; dipakai di langkah 2.
- **Keputusan user (14 Nov):** di frame lebar video (38,7 dtk) billboard ±10% lebar layar PC, CTA tidak terbaca. Kamera berhenti di billboard dulu (K15.1, framing K0 versi malam), lalu crane up mundur ke frame lebar K16 (epilog, lalu footer). Take +1 layar.
- **Kode (greybox):**
  - `takes/home/timing.ts`: `K15`, `K15.1`, `K16`. K13 jadi titik lewat (jeda 0,2 dihapus). K13 → K15 0,8; K15 → K15.1 0,8; jeda K15.1 0,8; K15.1 → K16 0,9; jeda K16 1,0. Take 9:16 33,35 → 37,45, PC 32,2 → 36,3 layar scroll.
  - `takes/home/beat15.ts` (baru): mundur lurus dari K13 lewat pintu COMPANY yang terbuka (video 33,5–35 dtk) ke fasad frontal malam (K15, titik lewat, video 36 dtk); crane up melewati papan nama dan atap ke billboard (K15.1 = kamera K0 hasil solver, PC dan HP); crane up sambil mundur ke jalan malam (K16 PC dari frame video 38,6 dtk: COMPANY ±31% lebar di kiri, dasar fasad ±63% tinggi, atap ±25%, tiga ruko di kanan; HP: billboard di atas, COMPANY di tengah, jalan di bawah). `nightAt`: senja → malam saat kamera keluar pintu. `ctaAt`, `ctaFade`, `epilogueFade` untuk langkah 3.
  - `takes/home/beat12.ts`, `components/home/classStills.ts`: K13 tanpa jeda (still K13 masuk di ujung gerak K12 → K13).
  - `core/light.ts` preset `NIGHT`; `sets/sky.ts` kubah malam (`setNight`), awan K0 disembunyikan saat malam; awan tinggi tahap 8 juga.
  - `sets/nightGrey.ts` (baru, sementara): muka billboard menyala putih dengan area CTA berlabel, rolling door abu di bukaan 6 ruko.
  - `world/index.ts`: ruang depan, hologram dan props konter dilepas lagi saat kamera ±5 m di luar pintu (75% gerak K13 → K15; pintu menampilkan backdrop). Sebelumnya K16 PC 144 draw call (61 dari ruang depan lewat pintu) dan K15 PC 129.
  - Panjang take di tool review: PC 36,3, HP 37,45 (`issue4.mjs`, `issue4-loading.mjs`, `lobby.mjs`).
- **Tes muat CTA** (copy `home.cta` dan tombol "Konsultasi gratis", "Ketemu langsung" di kotak hero, karena K15.1 = kamera K0): 1280×720, 1920×1080, 375×812, 360×640, ID dan EN, tanpa luapan. Epilog di permukaan jalan akan ±11 px dan miring di K16 PC; diusulkan sebagai teks lurus di pita jalan gelap.
- **Dicek** (render hanya di chat): 8 titik PC 1280×720 berdampingan dengan video 33,5–38,6 dtk dan HP 375×812; ujung halaman (footer naik setelah jeda K16, PC); anggaran (sapuan tiap 0,05 layar K13 → akhir take): PC terberat 118 draw call / 138 rb segitiga, HP 118 / 138 rb (keduanya sesaat sebelum ruang depan dilepas); K15.1 PC 20, K16 PC 72 / 118 rb, HP 43; `tsc --noEmit`, ESLint, Prettier.
- **Belum / langkah 2:** malam masih gelap rata (video: fasad abu terang, jendela dan ambang pintu bercahaya ungu-putih, genangan cahaya di trotoar, papan COMPANY menyala jingga), bintang, lampu kecil di atap, billboard menyala sungguhan, rolling door ruko, daun pintu COMPANY menutup setelah kamera keluar (video 36 dtk), garis jalan, `street.backdrop` versi malam (sekarang gambar siang lewat pintu di K15), pita terang di tepi bawah frame K16 (kemungkinan batas shadow map), sambungan jalan → footer (tepi keras). Langkah 3: CTA di billboard, epilog, footer, `#kontak`, still, cek akhir seluruh take.

### 2026-11-14 (tahap 10 langkah 2: set, gerak, cahaya malam)

- Atas permintaan user ("Lanjutkan" setelah greybox). Usulan epilog sebagai teks lurus di pita jalan tidak dikoreksi user; dipakai di langkah 3.
- **Set malam** (`sets/night.ts`, baru, menggantikan `sets/nightGrey.ts`; satu grup yang hanya digambar saat malam):
  - bintang: 1.700 `Points` di kubah, kebanyakan rendah (0,5–25°) di sisi yang dilihat kamera K15.1/K16; titik digambar di shader, bukan tekstur (sprite 64 px di titik 2–3 px mengambil mip terkecil dan hampir transparan: render pertama tanpa bintang), ukuran ikut `pixelRatio`;
  - lampu kecil hangat di atas parapet COMPANY dan enam ruko (`PointsMaterial`, tekstur tanpa mipmap);
  - genangan cahaya lilac di trotoar depan jendela dan pintu, halo putih lembut di belakang billboard (quad additive, tanpa bloom);
  - rolling door berbilah di bukaan enam ruko dengan kotak gulungan dan rel bawah (satu material); garis putus-putus jalan di z 7,2 (frame K16);
  - aspal lebih gelap saat malam (material jalan kit, dipakai bersama `street` dan `row`).
- **Jalan COMPANY** (`sets/street.ts` `setNight`): jendela toko dan kaca pintu memakai peta cahaya lilac sendiri saat malam (peta hangat yang diwarnai tetap pink); muka billboard lebih terang; papan COMPANY menyala lewat salinan datar tanpa cahaya (bingkai jingga, huruf amber) di depan papan, hanya digambar saat malam. Material papan siang tetap di batch kanopi, jadi K1 tetap 122 draw call (pemisahan material sempat membuatnya 124; salinan dari huruf ekstrusi sempat +24 rb segitiga).
- **Gerak:** daun pintu COMPANY menutup sendiri di depan kamera yang mundur (42–52% gerak K13 → K15; video 35–36 dtk, sedikit lebih awal); lampu gantung ruang depan meredup bersamaan (36–53%; jangkauannya 6 m sampai ke kanopi); ruang depan, hologram dan props konter dilepas di 53% setelah daun tertutup; backdrop pintu tidak tampil saat itu (celah daun akan menampilkan ruang siang). Wildan tidak digambar lagi setelah kamera meninggalkan kelas (sebelumnya ikut digambar di balik dinding, ±22 rb segitiga).
- **Cahaya:** `NIGHT` disetel ke video (fasad abu-lilac terang; matahari 0,15 supaya bayangan diagonal pagi tidak tampak); kubah malam lebih gelap di dekat cakrawala.
- **Kamera:** K16 PC lebih dekat (z 25,5, y 8,4, −12,5°) supaya trotoar seberang (z 12,1) di bawah frame; K16 HP z 17,5.
- **Dicek** (render hanya di chat):
  - 8 titik PC 1280×720 berdampingan dengan video 33,5–38,6 dtk, HP 375×812;
  - anggaran K13 → akhir take (render langsung per titik tiap 0,025–0,05 layar; `stats()` di `?shot` kadang tidak diperbarui saat frame bayangan): PC terberat 116 draw call / 128 rb segitiga, HP 112 / 122 rb (sesaat sebelum ruang depan dilepas); K15.1 PC 23, K16 PC 66 / 101 rb, HP 45;
  - tidak ada lompatan saat ruang depan dilepas: kamera sama, ruang tampil vs tidak, beda rata-rata 0,23 per kanal (hanya celah daun);
  - diam di K16 halaman live: 1 render dalam 20 dtk (sama dengan K9b), tidak ada shadow map yang digambar terus;
  - K0, K1, K5a.2 siang dibanding still: tidak berubah (beda K5a.2 karena tokoh di jalan, bukan set malam);
  - `tsc --noEmit`, ESLint, Prettier.
- **Belum / langkah 3:** CTA di billboard (kotak hero, K15.1), epilog di pita jalan K16, sambungan jalan → footer, `#kontak`, still K15.1 dan K16, fallback tanpa WebGL, versi tumpuk, alt teks, cek akhir seluruh take (`issue4*.mjs`, `build`, tes HP fisik). Catatan: ruang depan K13 masih hangat (video: biru senja), dari tahap 9.

### 2026-11-14 (tahap 10 langkah 3: CTA, epilog, halaman; cek akhir)

- Atas permintaan user ("Lanjutkan" setelah langkah 2).
- **CTA di billboard** (`components/home/props/NightCta.tsx`, `cta.css`, `home.cta` + tombol "Konsultasi gratis" dan "Ketemu langsung", ID/EN): K15.1 memakai kamera K0, jadi CTA mengambil kotak hero di muka billboard dengan bentuk yang sama (`beat15.ts` `ctaAnchors`: `cta-top`, `cta-bottom`, `cta-face`). Kotak berukuran tetap seperti hero (560 / 280 px, diskalakan `matrix3d`) dengan ukuran huruf hero yang sudah dites muat di langkah 1, tetapi memudar seperti copy props (`data-fade` + `data-fixed`, `placeAnchors`). 16:9: judul di atas, kalimat dan dua tombol di bawah; 9:16: judul di seluruh muka, kalimat dan tombol jadi kartu di pita bawah layar yang memudar bersama judul (`data-fade-by`). Muncul di ujung crane up, hilang saat kamera mundur (`ctaFade`), tidak bisa di-Tab di luar jeda.
- **Epilog** (`home.footer.epilogue`): teks lurus di pita jalan K16 di atas gradien yang menggelap ke warna footer (`--color-navy-3`), sehingga panggung yang lepas dari sticky langsung bersambung ke footer tanpa tepi. Muncul saat kamera tiba di K16 (`epilogueFade`). Footer situs tetap `Footer` setelah panggung (komentar `page.tsx` dan `Footer.tsx` diperbarui).
- **Halaman:** penanda lompat `#kontak` (tengah jeda K15.1, `components/home/nightStills.ts`); still K15.1 dan K16 PC/HP; fallback tanpa WebGL dengan CTA di still K15.1 (`stills.json`) dan epilog di still K16; versi tumpuk: penanda, still K15.1, CTA, still K16, epilog, lalu footer (order 32–37); alt `home.stage.k15_1`, `k16` (ID/EN); `tools/render/lib.mjs` KEYS dan copy K15.1.
- **Perbaikan:** HP Sinta dan gelembung pikiran dibuat setelah aturan tampil/sembunyi ruang depan dijalankan, sehingga pada halaman yang dibuka langsung di malam hari (`#kontak`, `?k=K15.1`) keduanya melayang di ambang pintu COMPANY. Ini juga penyebab gelembung pikiran di tepi still K13 tahap 9. Aturannya sekarang dijalankan lagi saat keduanya dibuat (`castPropsFresh`). Still K11, K12, K13 PC/HP dirender ulang.
- **Dicek** (screenshot hanya di chat):
  - CTA live: PC 1280×720 judul 34 px, kalimat 14,5 px, tombol 13 px dalam kotak 560 × 140 / 110, tanpa luapan; HP 375×812 judul 21 px, kartu 345 × 220 px; HP 360×640 EN tanpa luapan;
  - fallback tanpa WebGL `#kontak` di 1280×720, 375×812, 360×640: mendarat di still K15.1 dengan CTA; ujung take: still K16 dengan epilog, lalu footer bersambung;
  - versi tumpuk (reduced motion dan tanpa JS) 375 px: copy praktik → still K15.1 → judul CTA → kalimat dan tombol → still K16 → epilog → footer;
  - `next build`, `typecheck`, `lint` (1 peringatan lama di `opengraph-image.tsx`), `format:check` seluruh situs lulus;
  - `issue4.mjs` (server produksi port 3300): panjang take 36,3 / 37,45, copy K3/K4 dan tab binder lulus; berhenti di cek "2 dtk/layar mengikuti scroll" (lag 0,40, harus menetap < 1 dtk) karena render SwiftShader ±5 dtk per frame. `issue4-loading.mjs`: 12 cek lulus (fallback, kanvas dilepas, tanpa error), berhenti di batas 30 dtk menunggu world termuat (SwiftShader). Keduanya perlu dijalankan di laptop dengan GPU.
- **Belum:** tes HP fisik (Android murah, FPS); `issue4*.mjs` di laptop; ruang depan K13 masih hangat (tahap 9); pose mendengarkan staf (tahap 9); review user untuk tahap 8–10.

### 2026-11-14 (sisa tahap 9: pose kelas dan K13 senja)

- Atas permintaan user ("Rapikan dulu dua sisa tahap 9").
- **Pose mendengarkan** (`cast/poses.ts` `CLASS_POSES`, dipakai `world/index.ts` saat staf pindah ke kelas): duduk tegak menghadap TV, kepala rata ke arah layar, tangan di meja dekat buku catatan; Bayu menulis di bukunya, tangan Nadia terlipat; senyum kecil. Sebelumnya pose kerja K2 (Sinta memegang HP tanpa HP, Fajar menggaruk kepala, Nadia bertopang dagu). Kembali ke pose K2 saat scroll naik keluar COMPANY (seperti sebelumnya).
- **K13 senja** (video 33 dtk):
  - pintu kayu belakang menutup lagi setelah kamera mundur keluar kelas dan melewati konter (42–58% gerak K12 → K13); kelas digambar sampai 60%, setelah pintu tertutup. Sebelumnya pintu tetap terbuka dan menampilkan langit sore lewat kelas yang sudah tidak digambar;
  - genangan cahaya oranye di lantai di bawah tiap lampu gantung (quad additive, `companyFront` `setEvening`), 40% sore, penuh saat senja, padam bersama lampu saat kamera keluar (tahap 10);
  - bercak cahaya jendela di lantai dan dinding: tetap putih pagi di beat 1–5; di COMPANY sore jadi jingga matahari rendah dan memudar menjelang senja (sebelumnya bercak pagi tetap tampil saat senja).
- Still K12, K13 PC/HP dirender ulang.
- **Dicek** (render hanya di chat): K12, K13 dan gerak keluar PC/HP berdampingan dengan video 25, 30, 33 dtk; K2.2 siang tidak berubah; anggaran K11 → K15 (render langsung tiap 0,05 layar): PC terberat 110 / 136 rb, HP 108 / 139 rb (jeda K11, sama dengan tahap 9); `tsc --noEmit`, ESLint, Prettier.
- **Belum:** ruang depan sore (video 25 dtk) masih kurang jingga dan berkas matahari di lantai tidak masuk frame kamera masuk; dinding K13 sedikit lebih ungu dari video.

### 2026-11-14 (hologram jadi logo Kreatekno 3D)

- Atas permintaan user: pengganti ORB (kubus) seharusnya logo Kreatekno 3D; warna sisi dan lingkaran, ukuran tiga lingkaran disesuaikan dengan logo, objek melayang diperbaiki dan dibuat lebih bagus.
- **Sebelumnya** (`sets/holograms.ts`): kubus tembus pandang (sisi belakang tampak dan bertumpuk) berwarna ungu, magenta dan biru, dua cincin orbit putih dan tiga bola kecil yang tidak ada di logo.
- **Sekarang:**
  - kubus padat dilihat dari sudut, sisi kiri cyan `#35EAFE`, kanan ungu `#9F0ED6`, bawah violet `#8C2BFA` (`assets/brand/README.md`). Tiap sisi berwarna sama dengan sisi seberangnya, jadi dari arah mana pun tetap tiga warna logo;
  - tiga simpul berwarna sama dengan sisinya: cincin terbuka ke kubus, bulatan di dalam, tangkai ke sudut kubus dengan leher melebar. Ukuran diukur dari piksel `kreatekno-mark.png` (jari-jari heksagon R): pusat simpul atas 0,545 R dari sudut dengan arah hampir datar, simpul bawah 0,54 R, cincin 0,36–0,46 R, bulatan 0,23 R, tangkai 0,21 R. Kubus 5% lebih lebar dan miring 3,5° seperti di logo. Hasil tampak depan diukur terhadap logo: lebar/tinggi 1,161 lawan 1,160, posisi cincin, kubus dan simpul bawah selisih < 1%, puncak kubus 3%;
  - simpul berupa plat tebal 0,11 R dengan bevel di bidang sudut-sudutnya. Unlit dengan warna logo yang tepat; sisi yang berpaling (tebal plat, sisi kubus saat berayun) lebih gelap;
  - ukuran ±0,6 × 0,52 m (setara lebar monitor, video 25 dtk), melayang di atas meja pada 1,56 m. Menghadap kamera, berayun ±23° dengan fase berbeda tiap meja, naik-turun 3 cm. Glow additive bergradasi cyan ke ungu di belakangnya;
  - 2 draw call untuk keempatnya (sebelumnya 4), ±2,1 rb segitiga per logo.
- Still K13 PC/HP dirender ulang (`stills.json` tidak berubah).
- **Dicek** (render hanya di chat): tampak depan berdampingan dengan logo; close-up berayun; frame cerita K11 → K12 (sore) dan K13 (senja) PC/HP berdampingan dengan video 25 dtk. Anggaran (render langsung K10 → K15): PC terberat 109 / 138 rb, HP 107 / 141 rb, di bawah 120 / 150 rb. `tsc --noEmit`, ESLint, Prettier.
- **Belum:** review user; tes HP fisik.

### 2026-11-14 (hologram mengikuti render referensi user)

- Atas permintaan user dengan gambar referensi ("Bikin seperti ini semirip mungkin"): kubus mengilap dengan tiga koin di orbit, bukan logo datar yang ditebalkan.
- **`sets/holograms.ts` ditulis ulang:**
  - kubus `RoundedBoxGeometry` (addon three) dilihat dari sudut seperti logo: sisi kiri cyan, kanan magenta, bawah violet yang gelap dekat sudut tengah dan terang di ujung bawah (warna dibaca dari piksel referensi);
  - tiga koin tebal dengan tepi membulat, alur C terukir di mukanya (bulatan tengah dijembatani ke tepi ke arah kubus, dasar alur gelap). Ukuran dari referensi: cyan 0,37 A di kiri belakang, magenta 0,23 A di kanan belakang, violet 0,43 A di kanan depan (A = sisi kubus 0,18 m; kubus 1,12 A). Koin sedikit menghadap kiri atas sehingga tebalnya tampak di kanan bawah, dan sedikit di depan garis orbit supaya garis lewat di belakangnya;
  - orbit berupa pita tipis di bidangnya (radius 1,62 A, miring 35°, roll 7°), inti terang dengan glow lembut, gradasi cyan → violet → magenta, paling terang di kedua ujung, ditambah percikan kecil di sampingnya;
  - kilau dari shader unlit dengan cahaya tetap dari kiri atas di ruang kamera: pantulan putih di tepi membulat dan bibir koin, plus rim light. Tampilannya sama saat sore dan senja;
  - glow violet di belakang orbit dan glow berwarna di tiap koin (additive, tanpa bloom);
  - menghadap kamera dan berayun ±14°, melayang naik-turun 3 cm, koin beredar 0,3 rad/dtk. Di still (waktu 0) susunannya sama dengan referensi;
  - 4 draw call untuk keempatnya, ±2,2 rb segitiga per hologram.
- Still K13 PC/HP dirender ulang (`stills.json` tidak berubah).
- **Dicek** (render hanya di chat): tampak depan berdampingan dengan referensi; close-up saat koin beredar; frame cerita K11 → K12 dan K13 PC/HP. Anggaran (render langsung): PC terberat 112 / 141,5 rb, HP 110 / 144 rb (jeda K11), di bawah 120 / 150 rb. `tsc --noEmit`, ESLint, Prettier.
- **Belum:** review user; tes HP fisik. Latar referensi gelap, di ruang depan yang terang kontras kilaunya lebih lembut.

### 2026-11-13 (Solusi: update artefak v1 dibandingkan dan dites)

- Artefak v1 `AZX3Jy8e9Bmmdnu9tLL8Jb` versi terbaru dibaca dan dibandingkan dengan `prototype/solusi-etalase-v1.html` (salinan 4 Nov). Berubah hanya kotak etalase dan kotak di meja: `.pk` tetap 216×305 berisi judul, ringkasan dan chip "Cocok untuk" (bidang usaha, maks. 2 baris dengan +N), status pindah ke kiri atas, ikon aplikasi 28 px berwarna, slot dekor dihapus (tier 190 → 353 px, frame 1340 → 2481 px di desktop), kotak di meja tegak 0,5×0,706×0,148 dengan badge status, selalu satu baris. Logika Cari, Kartu, kasir, kamera dan kontak tidak berubah.
- Dicek (Playwright GPU, skrip dan screenshot hanya di scratchpad `qa/`, salinan artefak tanpa preamble runtime): 38 cek perilaku di desktop 1440×900, tablet 820×1180 dan HP 390×844, versi lama dan baru, semuanya lulus. Isinya: hover dan fokus kotak etalase (HTML dan 3D naik 6 px), panah dan drag rak, klik ke detail dan Back, pop up kontak dari Header, band, "Belum dapat solusi" dan hasil, Cari (kosong 6 kotak, kata kunci 1/2/3/4/5, tag tidak bertumpuk, ringkasan lewat hover tag, hover kotak 3D dan tap HP, Esc dan X), Kartu (bidang usaha, swipe dan panah 9 kartu, panah atas, hasil, Ulangi, Kembali), console bersih.
- Belum dicek: chip "+N" (tidak ada solusi yang butuh lebih dari 2 baris), panah rak di tablet/desktop versi baru (rak tidak overflow lagi), tap panah di HP, filter select, reduced motion, tanpa WebGL. Kode situs belum diubah; prototipe di repo belum diganti.
- Lanjutan (permintaan user "Ya, susun plan"): artefak 13 Nov disimpan sebagai `prototype/solusi-etalase-v1.html` (preamble runtime dibuang), versi 4 Nov disimpan sebagai `prototype/solusi-etalase-v1-2026-11-04.html`. `measure.mjs` di 11 viewport lulus tanpa error. `compare.mjs`: 538 dari 1.771 cek gagal, semuanya di etalase (VISUAL 8) dan tag (7.5), plus band 1920×1080 selisih 6,2 px yang belum dijelaskan.
- Temuan: etalase situs belum pernah diukur terhadap VISUAL. Langkah 10 S2 tidak dijalankan. Ukuran kotak, gaya status, panel 3D, panah dan judul etalase berbeda dari v1.
- Riset: `line-clamp` tanpa prefix belum Baseline, tekstur kanvas 2×, nama aksesibel untuk teks yang dipotong, kontras ikon aplikasi 4,14–5,25:1.
- Keputusan user 15–18: ikuti v1 13 Nov persis, dekor dihapus, HP dua baris di meja, tanpa commit. Plan draf `docs/plans/solusi/PLAN-REVISI-ETALASE.md` (S5b, R0–R5) dan `PLAN-SOLUSI.md` diperbarui. Belum: persetujuan plan, implementasi.

### 2026-11-13 (Solusi S5b revisi etalase R0–R2)

- Plan revisi disetujui user ("Setuju, mulai"). Dikerjakan R0–R2; R3 (rak 3D), R4 (kotak meja) dan R5 (QA) belum.
- R0: `measure.mjs` mengukur isi kotak 13 Nov dan punya mode `--site <url>` (hero dan etalase). Fixture angka `tools/solusi/fixtures/etalase-2026-11-13.json` dibuat oleh `fixture-etalase.mjs` dari prototipe. `compare.mjs` membaca fixture sebagai pengganti VISUAL 8 dan 7.5, dengan opsi `--scope etalase` dan `--hp-tags skip`. Prototipe diukur ulang dua kali: 2.497 cek lulus. Selisih band 1920×1080 ternyata salah baca kolom tabel VISUAL, bukan perubahan.
- R1: `tiers.ts` tanpa dekor, ditambah `fitIndustries`; warna per aplikasi di `taksonomi.ts`; copy etalase ID/EN mengikuti COPY v1 (judul, panah per rak, "Cocok untuk", "Semua bidang usaha", label aplikasi). Eyebrow dan paragraf lama dihapus. 13 tes `node:test` lulus, termasuk kontras ikon aplikasi ≥ 3:1.
- R2: komponen baru `Etalase.tsx` (markup v1, chip "+N" diukur ulang setelah font siap, nama tautan lengkap lewat teks `sr-only`), `RakTrack.tsx` ditulis ulang per LOGIKA 7, CSS etalase lama di `toko.css` diganti blok v1 13 Nov. `.etalase` tidak lagi memakai z-index, seperti v1, supaya kanvas 3D tergambar di antara jendela rak dan HTML kotak. `rak.ts` hanya diganti selectornya.
- Dicek: `measure.mjs --site` lalu `compare.mjs --scope etalase` 924 cek di 11 viewport, 0 selisih. Cek perilaku (Playwright, tanpa WebGL dan 3D, desktop/tablet/HP, ID/EN): 12 kotak, isi tidak meluap, chip ≤ 2 baris, nama tautan, panah hanya saat overflow, hover dan fokus naik 6 px, klik ke detail dan Back, rak HP bergeser dan snap. Console bersih di mode 3D; mode tanpa WebGL hanya berisi error three.js yang memang terjadi saat WebGL dimatikan. Typecheck, ESLint, Prettier lulus. Screenshot berdampingan dengan v1 hanya di chat.
- Belum: pass rak 3D masih versi lama (radius besar, panel putih tidak sejajar, papan di bawah label), jadi R3; chip "+N" tidak terpicu oleh data sekarang; build produksi belum dijalankan.

### 2026-11-13 (Solusi S5b revisi etalase R3: rak 3D)

- R2 disetujui user ("Setuju, lanjut R3").
- `world/solusi/rak.ts` ditulis ulang mengikuti pass rak v1 13 Nov:
  - Geometri dibuat dalam ukuran piksel lalu di-cache (kotak radius 6, panel `#F1F1F5` radius 10, papan radius 4), sehingga sudut tidak tergencet.
  - Panel diambil dari rect `.cover`. Bayangan kontak memakai tekstur lembut dan menyusut 25% saat kotak naik.
  - Papan dibaca dari `.plank`. Warna tim lewat `instanceColor`, dan instance dekor dihapus.
  - Papan digambar sekali, kotak per baris rak dengan scissor ke `.track`, tanpa menghapus warna di antaranya.
  - `window.__solusi.rak` memuat statistik pass untuk QA.
- Dicek (Playwright GPU, desktop 1440×900, tablet 820×1180, HP 390×844, reduced motion):
  - 7 titik sampel warna di sekitar tiga kotak pertama dibandingkan dengan v1: badan kotak, panel, tepi ±2–3 px, atas kotak dan bayangan. Diuji saat diam, hover dan rak HP digeser; selisih kanal maksimum 10/255, toleransi 18.
  - Hover menaikkan kotak 3D 6 px.
  - Pass rak 10 draw call untuk 3 baris rak di layar.
  - Console bersih. Typecheck, ESLint, Prettier lulus.
  - Screenshot berdampingan hanya di chat.
- Belum: FPS di HP fisik saat scroll rak (R5), R4 kotak di meja, build produksi.

### 2026-11-14 (Solusi S5b revisi etalase R4: kotak di meja)

- R3 disetujui user ("Setuju, lanjut R4").
- `world/solusi/kotak.ts`:
  - Kotak tegak 0,5 × 0,706 × 0,148 (radius 0,014), tanpa panel putih.
  - Badge status dari tekstur kanvas 512 × 112 (2× v1), label per bahasa dari `STATUS`, digambar ulang setelah font siap. Huruf mengecil hanya kalau label tidak muat di pil.
  - Layout satu baris, jarak 0,09, skala 0,3–0,9 (desktop dan tablet). HP ≤ 760 px dua baris mulai 4 hasil (keputusan 17), baris belakang bergeser setengah langkah, `PHONE_BACK_LIFT` 0.
  - Tag dan ringkasan memakai tinggi kotak baru. `SearchBoxInput` membawa `status`. `__solusi.boxes` memuat `scale` dan `rows`.
- Ringkasan kotak mengikuti `placeSum` v1: jarak tambahan 76 px dihapus, dan kartu dijepit 16 px dari tepi stage dengan panah `--ax` ke kotak. Sebelumnya kartu tertutup header di 1280 dan keluar dari kiri layar di tablet.
- Dicek (Playwright, reduced motion, 11 viewport, 1–6 hasil): 178 cek lulus.
  - Tag cocok fixture v1 ±2 px dan satu baris di 7 viewport > 760 px.
  - HP: 1–3 hasil satu baris, 4–6 hasil dua baris, skala 0,72 (maksimum).
  - Tag tidak bertumpuk dan semuanya di dalam layar. Ringkasan dari tag 1 terbuka di dalam layar.
  - Console bersih. Typecheck, ESLint, Prettier, 13 tes lulus.
- Belum: review greybox HP (baris belakang tertutup sekitar separuh oleh baris depan), tulisan badge EN belum dicek visual, R5.

### 2026-11-14 (Solusi S5b revisi etalase R5: QA)

- Greybox HP R4 disetujui apa adanya ("Setuju, lanjut R5").
- Baru: `tools/solusi/etalase-qa.mjs`, QA perilaku situs (etalase dan rak 3D, kontak, Cari, Kartu, hasil, ID/EN, reduced motion, tanpa WebGL, anggaran, axe dengan `axe-core` yang sudah ada di `site/node_modules`). Kontras rak dan hero dinilai di mode tanpa WebGL karena latar 3D-nya kanvas.
- `s5-final.mjs` kini memakai fixture 13 Nov (sebelumnya file ukur S0 di luar repo); di HP dicek dua baris, jarak tag dan batas layar. `s2-qa.mjs` memakai selector rak baru.
- Perbaikan: nama aksesibel tombol tag nomor "1. {judul}, lihat ringkasan" (EN "see summary") seperti v1, kunci `pages.solutions.search.tagLabel`.
- Dicek (build produksi, port 3100): `etalase-qa` 114/114; regresi S2 51, S5 122, S6 greybox 39, OG3 21, OG4 47 lulus; `next build` 54 halaman, TypeScript, ESLint, Prettier, 13 tes lulus. Video Cari HP dan screenshot hanya di chat.
- Temuan di luar lingkup, tidak diubah: (1) pemilih bahasa header seluruh situs gagal axe `label-content-name-mismatch`; (2) 13 selisih situs dari v1 di luar etalase (hero, band, struk Cari, "Belum dapat solusi" tidak ada, pop up kontak, Kartu, hasil), dicatat di `docs/plans/solusi/PLAN-REVISI-ETALASE.md` 8.1 untuk diputuskan.
- Belum: review akhir user, tes HP fisik (S7), commit.

### 2026-11-14 (Solusi S5b disetujui)

- Revisi etalase S5b (R0–R5) disetujui user ("Setuju"). Status di `PLAN-SOLUSI.md` dan subplan diperbarui.
- Belum: keputusan atas 13 selisih situs dari v1 di luar etalase (subplan 8.1), pemilih bahasa header (axe), tes HP fisik (S7), commit.

### 2026-11-14 (Solusi: hero terpotong di layar lebar)

- Laporan user: di layar lebar (±1885×940) hero `/solusi` terpotong, tombol tertutup etalase.
- Penyebab (diukur, Playwright, build produksi): judul hero `clamp(3.4rem, 6.4vw, 6.7rem)` membesar sampai 107 px, kolom teks tetap ±430 px (kontainer 1200 px), tinggi hero dikunci `clamp(600px, 88svh, 800px)` dengan `overflow: hidden`. Judul jadi 5 baris dan isi melewati hero: 39 px di 1366×768, 71 px di 1600×900, 85 px di ≥ 1885. Warisan S2, bukan dari revisi etalase.
- Perbaikan atas persetujuan user: `.toko-copy h1` memakai ukuran v1 `clamp(2.4rem, 4.6vw, 4.1rem)` (HP ≤ 640 px tetap aturan sendiri). Copy, tombol dan grid hero tidak diubah.
- Dicek: 13 ukuran layar (1280 sampai 2560 lebar, tablet, HP), isi hero muat di semua; jarak tersempit 78 px di 1366×768. Regresi S2 51, S5 122 (termasuk kamera dan bibir meja), `etalase-qa` 114/114 lulus; build produksi dan Prettier lulus.
- Belum: penyamaan copy dan tombol hero dengan v1 (subplan 8.1 no. 1–3), commit.

### 2026-11-14 (Solusi di-commit dan di-push)

- Atas permintaan user ("commit dan push semua perubahan solusi ke main"), seluruh pekerjaan Solusi S0–S6 dan S5b di-commit ke `main` lalu di-push. Push ini memicu deploy Vercel, jadi `/solusi` dan `/en/solutions` tayang menggantikan placeholder.
- Isi commit: halaman Solusi (etalase, Cari, Kartu, hasil, kontak, detail dan cerita Order Grup), `world/solusi`, `world/cerita`, kasir Heru, konten dan logika Solusi, messages bagian Solusi, route/SEO/sitemap, `PLAN-SOLUSI.md`, dokumen v1 dan subplan, prototipe v1 (13 Nov dan 4 Nov), alat `tools/solusi` dan dua alat render kasir. Di `PLAN.md` hanya status dan entri log Solusi.
- Tidak ikut: entri log Home yang belum di-commit (tes UX 10 Nov, #2 dibuka lagi, #11, #14, push 11 Nov), `Journey.tsx` (hanya akhir baris), `site/AGENTS.md` (dibuat `next dev`), screenshot debug `tools/hash_*.png`.
- Dicek sebelum commit: ESLint, Prettier dan typecheck seluruh situs, `next build`, 13 tes, QA etalase 114/114, regresi S2/S5/S6; pemindaian rahasia dan file besar bersih.
- Catatan tayang: Instagram dan email di pop up kontak masih nonaktif sampai `NEXT_PUBLIC_INSTAGRAM_URL` dan `NEXT_PUBLIC_CONTACT_EMAIL` diisi di Vercel.

### 2026-11-13 (footer Kantor mini, branch `ccr-c7e5e1d7-6682t2`)

- Keputusan user: di kolom logo footer ada panggung 3D "Kantor mini". Heru, Andi dan Wildan bergiliran ke whiteboard, meja komputer dan mesin arkade. Hover membuat tokoh menoleh ke kursor dan tokoh di bawah kursor melambai. Klik atau tap di lantai mengirim tokoh terdekat ke titik itu; ia menghadap pengunjung lalu kembali. Klik pada tokoh diperlakukan sama dengan klik lantai. Panggung tampil di semua halaman termasuk Home, di kolom logo, dan di HP 3D dimuat otomatis. Background tetap `bg-navy-3`.
- Riset: batas jumlah context WebGL di HP tidak terdokumentasi (umumnya 4–8; yang paling lama dilepas). Raycast ke SkinnedMesh mahal tiap frame, jadi hover memakai segmen vertikal per tokoh (`Ray.distanceSqToSegment`). Canvas tidak terpengaruh `prefers-reduced-motion` dari CSS, jadi dicek di JavaScript.
- Dibuat:
  - `site/world/footer/office.ts`: renderer kecil dengan canvas transparan (alpha), cahaya utama hangat, rim cyan, hemisphere navy, satu bayangan 1024 (512 di mode hemat), genangan cahaya lembut di lantai tanpa tepi. Set dari `kit` (`Batch`): whiteboard bergambar diagram, meja berdiri dengan laptop, mesin arkade (layar game kanvas 8 fps, hiasan sisi), dispenser air, tanaman. Empat tempat untuk tiga orang (whiteboard, meja, arkade, dispenser), jadi satu tempat selalu kosong dan hanya satu orang berjalan sekaligus: tiap 9–13 s satu orang (bukan yang terakhir pindah) jalan ke tempat kosong lewat jalur depan. Jalan memakai `TimedWalk` dan `walkPose`, belok di tempat dengan `turnStride`. Aktivitas: menulis di whiteboard, mengetik di laptop, joystick dan tombol arkade, peregangan di dispenser. Klik saat ada yang berjalan diantre. Render hanya saat terlihat (IntersectionObserver, `visibilitychange`); kalau frame lebih lambat dari 22 fps terus-menerus di detik-detik awal, animasi berhenti di frame terakhir. Reduced motion: satu frame diam, klik diabaikan. `?hud` menyediakan `window.__office` (posisi tokoh, draw call, segitiga) dan mematikan berhenti-karena-FPS.
  - `site/components/layout/FooterOffice.tsx`: client component, `import()` panggung saat footer 800 px dari layar, crossfade 0,7 s saat frame pertama siap, mode hemat di pointer kasar, tanpa WebGL2 kotaknya hilang. Dekoratif (`aria-hidden`), tanpa teks baru.
  - `site/components/layout/Footer.tsx`: `<FooterOffice />` di bawah tagline.
- Dicek (Playwright, SwiftShader, `?hud`, dev dan build produksi; screenshot hanya di chat):
  - 1280×800, 768×1024, 375×812 (tap): rotasi tempat terjadi (contoh: Andi meja → dispenser 7,4–14 s), klik di depan kiri mengirim Wildan atau Heru ke titik klik, menghadap kamera ±2,6 s, lalu kembali ke tempatnya. Hover membuat tokoh melambai. Tanpa error console (selain skrip analytics yang diblokir jaringan sandbox), tidak jatuh ke mode berhenti.
  - Posisi dispenser dipindah dua kali setelah dilihat dari kamera (tokoh di dispenser semula tertutup Wildan, lalu Heru). Sekarang di belakang kiri, terlihat di antara whiteboard dan meja.
  - Home: panggung baru dimuat setelah scroll ke footer; dua canvas hidup, tanpa error.
  - Anggaran: 27 draw call; 94,7 rb segitiga PC dan 66,2 rb HP (mode hemat), angka `renderer.info` frame terakhir. Chunk (gzip): panggung 13,0 KB; three 82,3 + 69,0 KB dan pembangun tokoh 25,9 KB dibagi dengan world Home. Di halaman non-Home itu tambahan sekitar 190 KB gzip. Siap 3,3 s setelah scroll di build produksi (SwiftShader, CPU laptop sandbox).
  - Typecheck, ESLint dan Prettier untuk file baru, `next build` lulus.
- Belum: tes di HP fisik (FPS, panas, waktu siap), still fallback (sekarang kotak kosong yang memudar masuk), komentar `Footer.tsx` dan `page.tsx` soal footer jalan malam beat 16 belum disesuaikan. Pertanyaan terbuka: footer jalan malam beat 16 tetap lalu disusul footer ini, dihapus, atau digabung.


### 2026-11-14 (ruko elektronik dihapus)

- **Masukan user** (screenshot HP di jalan ruko, panel "Konsultasi gratis"): "Hilangkan ruko ini". Jawaban user atas dua pertanyaan: tombol "Konsultasi gratis" di panel ikut dihapus (CTA tetap ada di header, tombol mengambang dan billboard malam K15.1), dan deret dirapatkan seperti 7 Nov.
- **Perubahan:**
  - deret ruko tinggal 5: buah, laundry, sepatu, warteg, kosmetik, lalu Kreatekno (`sets/rowLayout.ts`, barang elektronik dihapus dari `sets/shop.ts`). Pintu Kreatekno kini ±42 m dari pintu COMPANY (sebelumnya ±49 m); lampu parapet dan rolling door malam (`sets/night.ts`) ikut 5 ruko;
  - copy panel: blok `journey-cta` (tombol + panah) dihapus dari `props/Journey.tsx` dan `stage.css`, termasuk di versi tumpuk. Langkah 4 (kosmetik) jadi panel terakhir;
  - `timing.ts`: K5a.3 → K5a.4 0,5 → 0,15 layar, jeda K5a.4 0,6 → 0,3, K5a.4 → K5a.6 0,5 → 0,65 (total −0,5: satu ruko 7,05 m pada laju jalan ±14,6 m per layar). Tengah jeda K5a.4 (13,70) jatuh di panel kosmetik yang di HP tepat di tengah layar pada 13,68 (percobaan pertama 0,3 / 0,3 / 0,5 menaruhnya di 13,85, panel sudah setengah keluar layar HP). Take 9:16 37,45 → 36,95, PC 36,3 → 35,8 layar scroll. Di HP jeda K5a.4 tinggal satu panel (`HP_PANELS`);
  - `beat9.ts`: pandangan tinggi K9b → K10 memakai ruko terakhir (`shopX(SHOPS.length - 1)`, sebelumnya `shopX(5)` yang kini jatuh di fasad Kreatekno), jadi sudutnya ke Kreatekno sama seperti sebelumnya;
  - still `K5a.4b` (HP, panel elektronik) dihapus; `STILL_FADES` K5a.4 dan K5a.6 disesuaikan; alt `k5a_4` ID/EN tidak lagi menyebut toko elektronik; `stills.json` tanpa `journey-cta`;
  - AO deret ruko di-bake ulang (hanya `row-*`: 17 peta; elektronik dan `row-pave-7` hilang, kosmetik dinding dan `row-pave-3..6` berubah, sisanya identik byte per byte);
  - tool: `HP_AT` diukur ulang (11,78 / 12,25 / 12,73 / 13,21 / 13,69), `JOURNEY` tanpa `cta`, panjang take di `issue4*.mjs` dan `lobby.mjs`.
- **Dicek** (Playwright, SwiftShader, dev; screenshot hanya di chat):
  - posisi kamera per 0,06 layar K5a.1 → K5a.6, sebelum dan sesudah, HP 375×812 dan PC 1280×720: perhentian panel di HP tetap di 11,78 / 12,25 / 12,73 / 13,21 / 13,68 layar; kamera tiba di pintu Kreatekno ±0,5 layar lebih awal (sebelumnya ±14,9, sekarang ±14,4); tidak ada anchor `journey-cta`;
  - render HP dan PC di K5a.4, antara K5a.4 dan K5a.6, K5a.6, pandangan tinggi K9b → K10, K16: kosmetik langsung bersebelahan dengan Kreatekno, tanpa error console;
  - halaman live HP 375×812 `?k=K5a.3`, `K5a.4`, `K5a.6`: copy langkah 3 dan 4 tampil, tanpa blok `journey-cta`. Tablet dan PC live tidak sempat siap dalam 2 menit di SwiftShader, jadi dicek lewat render `?shot` saja;
  - still dirender ulang: K5a.4 dan K5a.6 PC/HP (anchor `journey-launch` di `stills.json` ikut diperbarui). K9b, K9b-2 dan K16 juga dirender: K16 identik byte per byte, K9b hanya beda derau (rata-rata 0,1/255), jadi dikembalikan ke versi lama;
  - `typecheck`, `lint` (1 peringatan lama di `opengraph-image.tsx`), `format:check`, `next build` lulus.
- **Belum:** `issue4*.mjs` di laptop dengan GPU; tes HP fisik; review user. Di-commit ke branch `ccr-fa769dc0-el34x2` dengan PR ke `main` (permintaan user).

### 2026-11-14 (temuan UX beat 9b–16: issue GitHub #22–#25)

- Permintaan user: periksa 4 temuan UX (keluar Kreatekno, Bu Dewi masuk COMPANY, masuk kelas, billboard malam) lalu tulis issue dan rencana perbaikan di GitHub. Tanpa perubahan kode.
- `main` lokal ditarik ke `origin/main` (fast-forward `a2f0c72` → `03494e6`, termasuk PR #20 tahap 8–10 dan PR #21 ruko elektronik dihapus; atas permintaan user). Perubahan lokal `PLAN.md` disimpan lewat stash dan dikembalikan tanpa konflik.
- Cara: worktree sementara `origin/main` 03494e6 di scratchpad, build produksi di port 3400; Playwright `?hud` dengan scroll rata 2 detik per layar, posisi dan arah kamera, posisi tokoh, sudut pintu Kreatekno dan pintu kayu per frame, di 1280×720, 768×1024 dan 375×812; frame PC dan HP hanya di chat.
- Terukur:
  1. K9.1 → K9b: kamera melewati bidang fasad di 2,29–2,30 s lewat dinding 3,35 m di kiri pintu, saat pintu masih tertutup; Heru 3,71–3,76 s, Bu Dewi 4,19–4,25 s, Wildan 4,57–5,04 s. Yaw 180° → 360° (belok kiri). Satu dari tiga run PC: Wildan melewati pintu 0,27 s setelah daun menutup.
  2. K11 → K12: titik terdekat ke kamera K2 0,54 m (PC) dan 0,60 m (HP), tinggi 1,72 m (K2 2,25/2,32 m), menunduk 2–5° (K2 10,6°/14,3°), tanpa jeda; bagian dekat pintu dilewati 0,67–0,73 s.
  3. Masuk kelas: yaw 1° → 46° → 3° memutari konter; daun pintu kayu berputar −1,30 rad ke ruang depan.
  4. K15 → K16: 2,5 layar naik ke, berhenti di, dan mundur dari billboard (K15.1); di K16 wajah billboard polos.
- Jawaban user: kamera tetap berakhir di plakat K9b; masuk kelas lurus di atas konter; billboard malam bertulisan hero K0; CTA billboard dihapus, cukup header dan footer.
- Dibuat lewat Chrome dengan login user (dicek lewat API, keempatnya open): #22 kamera keluar Kreatekno, #23 view K2 saat Bu Dewi masuk (keyframe baru K11.1), #24 pintu kayu dan jalur lurus ke kelas (bergantung #23), #25 billboard malam tanpa fokus.
- Worktree dan konfigurasi server sementara dihapus.
- Belum: implementasi #22–#25, konfirmasi rencana dari user.

### 2026-11-15 (issue GitHub #22: kamera keluar Kreatekno lewat pintu, belok kanan)

- Diambil alih dari pekerjaan Codex yang belum di-commit (atas permintaan user), di branch `codex/issue-22-kamera-keluar-kreatekno` (dari `03494e6`). Branch sempat berada di `codex/issue-25-malam-billboard` dengan perubahan #22 di working tree; dipindah ke branch #22 tanpa mengubah isi.
- Dari Codex (direview, dipertahankan):
  - `beat9.ts` `outTrack`: jalur lewat dinding (`WALL_X`) diganti lewat bukaan daun kanan (`EXIT_X = door.cx + w/4`), yaw hanya turun (belok kanan); `exitCameraLimit` membalik bagian jalur yang z-nya naik supaya kamera tetap ±1,2 m di belakang Wildan; `exitCameraOpen` menahan daun terbuka sampai kamera di trotoar;
  - `outsideCast.ts`: `exitFollowZ` (jarak aman di belakang Wildan dari jam Wildan sendiri), `kreLeafFor`/`kreAt` menutup daun dari jam Wildan, bukan jam pasangan;
  - `world/index.ts`: gerbang kamera dari Wildan yang terakhir keluar, gerbang plakat memakai jam yang sama;
  - `tools/render/issue22.mjs`: scroll sungguhan maju dan mundur di 0,6, 2 dan 4 s per layar, PC, tablet, HP.
- Ditambah di sesi ini, dari frame: kamera membuntuti di 1,95 m (sebelumnya 1,6 m, kepala Wildan menutupi tengah frame); setelah pintu kamera menghadap sepanjang trotoar ke arah COMPANY (yaw ±80°, di HP lebih dekat ke garis jalan tokoh) dan gerbang plakat dipindah ke view itu (`PASS_AT` 0,84 → 0,74, tambah titik 0,84), baru lalu frontal ke fasad dan dolly ke plakat.
- Dicek (build produksi, port 3300):
  - `issue22.mjs` 18/18 lulus: kamera melewati pintu di x 46,99 (daun kanan, terbuka −1,45 rad) setelah Heru, Bu Dewi dan Wildan di semua kecepatan maju; yaw hanya turun (maju) atau naik (mundur); tanpa error halaman;
  - ketiganya terlihat di frame setelah kamera keluar: 2,6–3,1 s pada 4 s per layar, ±0,45 s pada 2 s per layar (kamera masih mengejar scroll setelah menunggu Wildan);
  - anggaran: draw call maks 105 (PC), 95 (tablet), 93 (HP); segitiga maks 151,0 rb di PC di beberapa frame saat belok (deret ruko ±43 rb, Wildan ±14,5 rb, lobi di balik kaca ±7–9 rb), tablet dan HP ≤ 144,2 rb;
  - frame PC dan HP pada 2 dan 4 s per layar (hanya di chat);
  - `issue4.mjs` 73/73, `issue4-loading.mjs` 25/25; typecheck, ESLint, Prettier (file situs), `next build` lulus.
- Dites user di HP fisik (build produksi port 3300) dan dikonfirmasi; di-commit ke `main` dengan entri log ini saja, di-push, issue ditutup. Still K9.1/K9b tidak berubah (kamera jeda sama). `.tmp-issue25-baseline.mjs` dan konfigurasi `site-copy-v3` di `.claude/launch.json` milik Codex, tidak disentuh.

### 2026-11-15 (issue GitHub #25: malam tanpa fokus billboard)

- Atas permintaan user, `main` ditarik ke `origin/main` terbaru (`3deae65`) dan pekerjaan dilanjutkan langsung di `main`, bukan branch `codex/issue-25-malam-billboard` yang sempat dibuat dari commit lama.
- K15.1 dan tiga segmen mendekat/jeda/mundur dihapus. Beat 15 kini satu gerak kontinu K15 → K16 selama 1,2 layar; take berkurang dari 35,8/36,95 menjadi 34,5/35,65 layar (PC/HP). Kamera K16 dan epilog jalan tetap.
- Billboard malam memakai canvas texture 768×384 berisi kicker dan headline hero K0 sesuai locale ID/EN. Hanya dua font face yang dipakai canvas yang ditunggu; texture dipanaskan sebelum mode live agar scroll pertama tidak tersendat. Billboard siang tetap polos.
- CTA billboard dan seluruh anchor/fade/copy/CSS/still K15.1 dihapus. `#kontak` dipindah ke elemen footer; CTA header, tombol WhatsApp mengambang, dan CTA footer tetap ada. Komponen epilog dipisah dari komponen CTA lama.
- Still K16 PC/HP dirender ulang dan K15.1 dihapus. Tool render serta regresi diperbarui untuk keyframe dan durasi baru. Tes slow-load kini menerima dua hasil resmi batas boot 15 detik: world live lengkap atau still fallback lengkap; kedua jalur tetap memeriksa copy/font dan tanpa error.
- Dicek pada build produksi: billboard ID/EN tampil di PC 1280×720 dan HP 375×812; tidak ada `.cta-copy`; `#kontak` adalah `FOOTER`; lint, typecheck lewat `next build`, `issue4.mjs` (PC/tablet/HP, scroll maju/mundur, no-WebGL, reduced-motion, no-JS), dan `issue4-loading.mjs` seluruhnya lulus. Warning 404 saat tool still hanya `/_vercel/insights/script.js` yang memang tidak tersedia di server lokal.
- Review user disetujui; commit dan push ke `main` diminta. Issue #25 belum ditutup.

### 2026-11-14/15 (copy Home v3 dari tim, branch `copy/home-v1-v3`)

- Permintaan user: pasang copy Home v3 (`HOME-V1-COPY-v3.md` dari tim) di branch baru dari `origin/main`, perbarui docs terkait, dan pastikan ukuran huruf muat di tiap elemen.
- Keputusan user (14 Nov): sapaan ikut file ("kamu"); plakat meja staf baru kuncinya saja; EN diterjemahkan; ejaan dirapikan ("di balik", "adminnya"), kutipan testimoni persis. 15 Nov: kutipan testimoni yang panjang dipotong di polaroid dan dibuka penuh lewat "Baca cerita".
- Kerja di worktree `D:\Danslab\kreatekno-website-3d-copy-v3` (branch `copy/home-v1-v3`), karena checkout utama sempat dipakai sesi lain untuk issue #25. Branch di-fast-forward ke `origin/main` 08dbab8 (#22, #25) sebelum dilanjutkan; `home.cta` tidak dipasang karena billboard CTA sudah dihapus di #25.
- **Perubahan:**
  - `messages/{id,en}.json`: hero, layanan, use case (tab jenis usaha → bagian usaha: `home.useCase.teams.{promo,service,money,monitor}`), cara kerja, testimoni nyata (3), artikel, FAQ, tentang, papan kapur, `wa.chat`, `footer.tagline`, `footer.copyright` (tanpa "Automate You."), alt `home.stage.k4`; kunci baru `home.desks.before/after.*` (belum dirender), `home.testimonials.more/close`; `home.testimonials.stamp` dihapus.
  - `Binder.tsx`, `HomeStage.tsx`: `industries` → `teams` (tipe `Team`).
  - Testimoni: `Corkboard.tsx` tanpa cap CONTOH, polaroid jadi tombol `[data-story]` dengan label "Baca cerita" di tepi bawah foto; `TestimonialStory.tsx` baru: `<dialog>` modal di luar anchor (Escape, tombol Tutup, klik di luar kartu, scroll menutup; fokus kembali ke polaroid). `lobby.css`: kutipan 2 baris (3 di 9:16) dengan `line-clamp`, gaya dialog; versi tumpuk tetap kutipan penuh tanpa tombol.
  - Ukuran huruf (`stage.css`, `plaque.css`): hero PC, panel Cara kerja, plakat Tentang, leaflet HP (termasuk aturan kontainer ≤ 440 px), nama tab binder di HP (dua kolom rapat).
  - Docs: `docs/HOME-V1-COPY.md` baru (sumber copy Home, dengan catatan pemasangan), `SITE-BRIEF.md` 2 (sapaan "kamu", positioning baru), `COPY.md` (bagian Home jadi riwayat), `STORY-STAGE.md` (testimoni nyata), `CLAUDE.md` aturan 7 dan peta folder.
- **Dicek** (build produksi worktree port 3500, Playwright dengan GPU, `?hud`; screenshot hanya di chat):
  - sapuan seluruh take per 0,1 layar, luapan tiap anchor copy saat kotaknya terbesar (jeda), di PC 1280×720, tablet 768×1024, HP 375×812 dan 360×740, ID dan EN: semua muat. Sebelum perbaikan meluap: hero PC (130/110 px), panel langkah 1–3 (152–173/148), polaroid (452–489/283 PC, 625–676/391 HP), plakat (449/396), leaflet HP (502/442). Sisa yang tercatat hanya lebar `page` binder = area sentuh tab yang memang menjorok ke luar halaman;
  - binder: keempat tab muat di semua viewport (ID/EN); nama tab di dalam tabnya (dua kolom di tab ke-2 HP, lebih 1 px dari lebar tab);
  - dialog testimoni: terbuka di tengah, fokus ke Tutup, Escape menutup dan fokus kembali ke polaroid; reduced motion: kutipan penuh, tombol tersembunyi;
  - `typecheck`, ESLint (`components/home`), Prettier (`--end-of-line auto`), `next build` lulus.
- **Belum:** plakat meja (K2.1, K2.2, K13) belum dirender; gelembung pikiran K13 belum dicocokkan dengan plakat "sesudah"; CTA bagian 12 tanpa tempat; meta SEO dan halaman lain masih "Anda"; still fallback tidak dirender ulang (hanya HTML yang berubah); tes HP fisik; review user. Di-commit bee1a02, PR #26.

### 2026-11-15 (hero HP: kartu menutupi judul billboard, PR #26)

- Laporan user (screenshot HP Android, deploy Vercel): kartu body hero menutupi baris ke-3–4 judul billboard. Copy v3 membuat judul 4 baris di HP, dan kartu setinggi ±290–316 px (teks 16 px, dua tombol bertumpuk).
- **Diukur** (Playwright GPU, K0, toolbar browser ditiru dengan kartu dinaikkan 56 px karena stage 100lvh): judul tertutup 12–77 px di 360×678 sampai 412×820.
- **Perbaikan** (`stage.css`, hanya `max-aspect-ratio: 1/1`): kartu tepi 12 px dan padding 16 px, teks 15/1.45, dua tombol satu baris (`nowrap`, 0.875rem, knob 30 px); ≤ 389 px tombol 0.8125rem; ≤ 370 px teks 14/1.42 dan padding 14 px; ≤ 339 px tombol boleh turun baris. Kartu jadi 183–219 px.
- **Dicek:** jarak kartu ke bawah judul 14–90 px di 360×740, 375×812, 384×830, 390×844, 400×810, 412×900, 430×930 dan tablet 768×1024 (ID), EN 19–79 px; kartu tidak keluar layar (tepi kanan 12 px) dan tombol di dalam kartu; typecheck, ESLint, Prettier, build lulus. PC tidak berubah.
- **Belum:** 360×700 (lvh, HP 18:9 lama) mepet 1 px dan 320×640 masih tertutup; tes di HP fisik.

### 2026-11-15 (issue GitHub #23: view K2 saat Bu Dewi masuk dan saat keluar kelas)

- Atas permintaan user ("Kerjakan issue #23"), dengan tambahan: di HP saat Bu Dewi masuk dan saat kamera keluar dari kelas hanya tiga meja yang terlihat; keduanya harus memakai view K2 (empat meja) seperti saat Heru masuk. Dikerjakan di sesi cloud (branch `ccr-d2e651e1-q5jrhx`), build produksi port 3300, Playwright dengan SwiftShader.
- **Reproduksi** (HP 375×812, `?hud`, kamera per titik scroll): K2 di (0; 2,32; −0,89) m, yaw 3,7°, menunduk 14,3°, FOV 64,4°. Masuk (K11 → K12) kamera tidak pernah berhenti di view itu: tinggi 1,72 m, menunduk 2–5°, FOV 55–57°, meja Sinta keluar frame. Keluar kelas, K13 lama (konter frontal dari z −4,2 m, FOV 63,7°) dan jalur ke pintu memperlihatkan paling banyak dua sampai tiga meja.
- **Perubahan:**
  - `timing.ts`: keyframe `K11.1` (jeda 0,3 layar = jeda K2). K11 → K11.1 1,1 + jeda 0,3 + K11.1 → K12 1,4 = 2,8 layar, sama dengan gerak lama, jadi pintu, gerbang kamera, jam Bu Dewi, pintu kayu dan kelas tetap di posisi scroll yang sama. Jeda `K13` 0,3 layar baru; take 35,65 → 35,95 layar (PC 34,5 → 34,8);
  - `beat12.ts`: `k2View` = kamera K2 hasil solver (`data.json`, di-blend pc/hp seperti hold K2), FOV dibalik dari `fitFov` supaya hasilnya sama dengan FOV K2 di semua aspect, roll K2 (≤ 0,6°) lewat `k2Roll`. `B12.into` mencakup K11 → K11.1 → K12 (porsi `INTO` tidak berubah). Masuk: lewat pintu kaca di 1,74–1,8 m lalu naik ke kamera K2 setelah kusen (seperti K1 → K2). Setelah K11.1 kamera melewati kepala Bu Dewi di 2,12 m, lalu jalur lama (celah meja tengah, konter, pintu kayu). K13 = view K2 saat senja;
  - `beat15.ts`: K13 → K15 mulai dari view K2, turun di bawah kusen (1,92 m di z −0,15) keluar pintu;
  - `outsideCast.ts`: Bu Dewi berhenti di tempat Heru di K2 (`heruK2`, rata-rata pc/hp), bukan (0,12; −2,6);
  - still `K11.1` (alt `home.stage.k11_1` ID/EN), alt `k13` diperbarui, `classStills.ts` (fade K11.1), `tools/render/lib.mjs` `KEYS`, panjang take di `issue4*.mjs`.
- **Dicek:**
  - posisi, arah dan FOV kamera K11.1 dan K13 sama persis dengan K2 di HP 375×812 (0; 2,315; −0,89; FOV 64,44), 360×640, tablet 768×1024 (FOV 59,81) dan PC 1280×720 (0; 2,254; −0,89; FOV 45,91); frame K2/K11.1/K13 berdampingan di keempat viewport (hanya di chat): keempat meja di tempat yang sama di layar;
  - jalur kamera (sampel tiap 0,04 layar, HP, tablet, PC): melewati pintu kaca masuk di x 0, tinggi 1,95–1,97 m, keluar 1,90–1,97 m (kusen 2,2 m); saat tepat di atas Bu Dewi (≤ 0,15 m mendatar) kamera di 2,07–2,15 m, 0,2 m di atas puncak hijabnya (1,88 m); maks 110 draw call / 141 rb segitiga (PC), 102 / 134 rb (HP); tanpa error halaman; panjang take di halaman 35,95 (HP) dan 34,8 (PC), sama dengan `issue4*.mjs`;
  - still K11.1 dan K13 PC/HP dirender ulang (`tools/render/stills.mjs`, 35–60 KB); `stills.json` tidak berubah isinya (hanya format, dikembalikan);
  - typecheck, ESLint, Prettier, `next build`.
- **Belum:** tes scroll real-time (2 s per layar) tidak bisa di container ini (SwiftShader ±1 frame/detik), jadi laju dan gerbang kamera dicek dari posisi scroll yang tidak berubah, bukan diukur; `issue4.mjs` belum dijalankan; komentar di issue #23 belum ditulis; tes HP fisik; review user. Issue #24 (pintu kayu ke dalam kelas, jalur lurus) belum dikerjakan; jalur K11.1 → K12 setelah kepala Bu Dewi masih jalur lama. Catatan copy v3: plakat meja "sesudah" dibaca di K13, yang sekarang view lebar K2.

### 2026-11-15 (adegan pintu COMPANY tidak terlihat di HP, tanpa issue GitHub)

- Laporan user: adegan Heru dan Wildan membukakan pintu COMPANY untuk Bu Dewi tidak terlihat di HP. Tanpa issue GitHub (keputusan user). `main` ditarik ke `origin/main` d577bac.
- **Reproduksi** (build produksi port 3300, Playwright SwiftShader dengan jam palsu `page.clock`, `setTarget` + scroll halaman tiap 1/30 dtk, 2 dtk per layar dari K10 ke K11.1): jam ketiga tokoh tertinggal dari scroll (laju jalan maks 1,5×), jadi mereka baru tiba di pintu setelah jeda K11 lewat. Daun pintu dibuka (jam 93,3–94,5) saat kamera sudah ditahan gerbang pintu (`companyGate`, z ±2,25 m). Kepala Heru / Wildan di ndc x: HP 375×812 −4,5 / +5,3, tablet 768×1024 −3,5 / +4,0, PC 1280×720 −1,5 / +1,6. Semuanya di luar frame, hanya Bu Dewi yang terlihat. Di mode `?shot` (jam selalu sinkron) pembukaan terlihat hanya ±0,18 layar di view K11.
- **Keputusan user:** perbaikan dipakai di PC dan HP; jeda kamera ±2 dtk, langkah Bu Dewi masuk dipercepat; kamera K11 HP digeser ke tengah; tidak perlu issue GitHub.
- **Perubahan:**
  - `world/index.ts`: gerbang baru menahan kamera di ujung jeda K11 sampai kedua daun terbuka penuh (`BT2.open[1]`), hanya selama kamera belum meninggalkan K11 (tidak menarik kamera mundur, tidak berlaku saat scroll mundur);
  - `takes/home/outsideCast.ts`: Heru, Bu Dewi dan Wildan mulai 3 m lebih dekat ke pintu (x 5,6 / 6,6 / 7,6, sebelumnya 8,6 / 9,6 / 10,6; tetap di luar frame K11 kanan), jadi jeda kamera ±2 dtk; langkah Bu Dewi masuk 1,3× (`DI`);
  - `takes/home/beat9.ts`: `K11_HP` x −0,2 → 0 (Heru dan Wildan seimbang, bahu Wildan tidak terpotong);
  - still K11 PC/HP dirender ulang (`stills.json` isinya sama, dikembalikan).
- **Dicek** (jam palsu, 30 fps simulasi; screenshot hanya di chat):
  - maju 2 dtk/layar: kamera diam di K11 2,1 dtk (HP, tablet, PC sama); kedua daun dibuka seluruhnya selama kamera di K11; Heru / Wildan HP −0,70 / +0,73, tablet −0,40 / +0,70, PC 0,01 / 0,55; Bu Dewi di tempatnya 0,3 dtk setelah kamera tiba di K11.1 (sebelumnya ±1,2 dtk);
  - maju 0,6 dtk/layar (HP): diam 1,0 dtk, pembukaan tetap di view K11; maju 4 dtk/layar (HP): diam 1,2 dtk, Bu Dewi sudah di tempatnya sebelum kamera tiba;
  - mundur 2 dtk/layar (HP, PC): kamera mundur mulus K11.1 → K11 → langit, tidak pernah maju, maks 9,0 / 7,8 m/s;
  - anggaran saat pintu terbuka di K11 (HUD): 111 draw call / 144,5 rb segitiga (HP), di bawah 120 / 150 rb;
  - typecheck, ESLint dan Prettier untuk file yang diubah, `next build`.
- **Belum:** tes HP fisik; `issue4.mjs` (butuh GPU). Belum di-commit (menunggu konfirmasi user).

### 2026-11-15 (perbaikan: logo leaflet tertutup di desktop, seberang jalan kosong saat keluar Kreatekno)

- Masukan user (tangkapan layar Vercel, hanya di chat): (1) logo Kreatekno di leaflet tertutup kartu layanan di desktop (HP sudah benar, tidak dicek); (2) saat kamera keluar dari Kreatekno, seberang jalan kosong, padahal dari dalam kantor terlihat jejeran pohon. Bukan issue GitHub bernomor.
- `main` lokal tertinggal 11 commit; ditarik fast-forward ke `origin/main` `ddcf4fb` (perubahan lokal `PLAN.md` dan `.claude/launch.json` disimpan lewat stash dan dikembalikan tanpa konflik).
- Direproduksi di build produksi (port 3300, skrip Playwright scratchpad, `?hud`):
  1. K3 landscape (1280×720, 1440×900, 1920×1080; ID dan EN): kotak kartu `.leaflet-copy .services` dirancang 0,26–0,705 tinggi lembar, tapi copy v3 (#26) membuat kartu meluap sampai 0,835 (ID) / 0,83 (EN). Logo tercetak di tekstur lembar pada 0,789–0,841 (`LEAF_FOOT.land`), jadi tertutup kartu 01 dan garisnya tertutup kartu 02–04.
  2. K9.1 → K9b: `lobby-park` (rumput, pagar tanaman, dua baris pohon) hanya tampil selama kamera di dalam lobi (`inside && facade`); begitu kamera melewati pintu (yaw 0° → −95°, menyusuri trotoar ke arah COMPANY) taman disembunyikan. Selain itu taman dan pohonnya berhenti di x ±0 / ±14 m, jadi dari trotoar (yang melihat ke arah COMPANY) seberang jalan tetap kosong sampai cakrawala.
- Diubah:
  - `components/home/stage.css`: kotak kartu landscape sampai 0,845 tinggi lembar (`bottom` 29,5 → 15,5cqh), sesuai isi terpanjang;
  - `world/sets/counterProps.ts`: logo landscape turun ke 0,884–0,936 (`LEAF_FOOT.land.y` 0,815 → 0,91), garis tetap sampai 0,75 lebar (bebas dari jari Bu Dewi);
  - `world/index.ts`: taman tampil sejak kamera menghadap fasad (K8 → K9.1) sampai kembali di COMPANY, di dalam maupun di luar;
  - `world/sets/lobby.ts`: taman diperpanjang ke arah COMPANY (rumput dan pagar sampai x ±−60 m, satu baris pohon yang lebih jarang); setelah keputusan user "kurangi pohon" (lihat di bawah) tanah taman jadi satu mesh dan pohonnya mesh per 30 m sepanjang jalan, supaya pohon di luar frame di-cull;
  - still `pc/k3.webp` dirender ulang (logo di posisi baru). `hp/k3.webp` hasil render sama persis; `stills.json` isinya sama, dikembalikan.
- Dicek (build produksi):
  - leaflet: kartu berakhir 0,845 di ketiga ukuran desktop, ID dan EN; logo dan garis utuh di bawahnya; portrait (HP) tidak berubah karena punya `bottom` sendiri;
  - keluar Kreatekno: taman tampil di semua frame dari K9.1 sampai K9b dan saat kamera naik ke langit, mati di COMPANY; frame PC menyusuri trotoar memperlihatkan pagar dan jejeran pohon di seberang jalan; di HP seberang jalan hampir di luar frame potret;
  - anggaran versi pertama (taman satu mesh, perpanjangan dua baris pohon): menyusuri trotoar 152,3 rb segitiga (PC) / 150,0 rb (HP), puncak 157,8 rb (PC) sesaat kamera berbelok ke fasad. Keputusan user: kurangi pohon;
  - anggaran versi akhir (HUD): menyusuri trotoar 149,0 rb segitiga / 105 draw call (PC), 144,8 rb / 93 (HP), sebelumnya 145,4 rb (PC). Puncak 152,5 rb (PC) di satu frame belokan ke fasad; di frame itu taman hanya ±1,7 rb (tanah dan satu potongan pohon), sisanya ±150,8 rb deret ruko dan tokoh yang sudah ada sejak #22 (±151 rb);
  - still K9.1 dan K9b PC/HP dirender ulang untuk dicek: beda hanya noise render (rata-rata < 0,5, piksel berbeda > 40 maks 0,024%), dikembalikan ke HEAD;
  - `issue22.mjs` 18/18 (maju dan mundur 0,6/2/4 s per layar; maks 109 draw call, 153,2 rb segitiga) dan `issue4.mjs` 73/73 lulus;
  - ESLint, Prettier (file yang diubah; peringatan Prettier hanya akhir baris CRLF dari checkout) dan `next build` lulus.
- Belum: tes HP fisik.
- Atas perintah user ("Commit dan push"): di-commit ke `main` (hanya `stage.css`, `counterProps.ts`, `world/index.ts`, `lobby.ts`, still `pc/k3.webp` dan entri log ini; `.claude/launch.json` dan file lain yang belum di-commit tidak ikut) lalu di-push ke `origin main` (memicu deploy Vercel).

### 2026-11-15 (permintaan user: 9 CR baru, issue GitHub #30–#38)

- Permintaan user: cek dan buat issue untuk 9 permintaan (copy meja sebelum dan sesudah, meja rapi saat hologram, billboard lebih besar, rak artikel, Trusted by, warna band Solusi, blur kasir etalase, footer desktop, logo kantor Kreatekno). Tanpa perubahan kode.
- Dicek di kode: kunci `home.desks.before/after.*` ada tapi belum dirender; barang berantakan meja statis di batch `companyFront.ts` dan hologram tampil sejak K11.1; ukuran billboard dari solver K0 (`street.ts`); rak K7 baris bawah hanya "Lihat semua" di kiri, HP membaca kanan ke kiri karena lanjut ke K8; `/tentang` masih placeholder, belum ada logo klien; `.solusi-band` gradien `#101449 → #42116d` vs footer `#0b0f3a`; lapisan `.focus-panel` 0,86–0,9 menutupi kasir (sama dengan #19 no. 5); footer 4 kolom dengan Kantor mini hanya selebar kolom pertama; fasad Kreatekno hanya tulisan, lobi tanpa logo. Etalase Solusi juga dilihat di dev server (PC dan 375×812).
- Jawaban user: blur kasir = lapisan mode Cari/Kartu; Trusted by di plakat Tentang Home (K9b); billboard = ukuran fisik papan 3D.
- Dibuat lewat Chrome dengan login user, isi dicek sama dengan draf lewat API (semua open): #30 copy plakat meja, #31 meja rapi, #32 billboard, #33 rak artikel, #34 Trusted by, #35 warna band Solusi, #36 mode Cari/Kartu tanpa lapisan, #37 logo kantor Kreatekno, #38 footer desktop.
- Belum: jawaban pertanyaan terbuka di tiap issue (ukuran billboard, copy dua artikel, file dan izin logo klien, susunan footer, lokasi logo), implementasi.

### 2026-11-16 (issue GitHub #35 dan #36: band Solusi warna footer, mode Cari/Kartu tanpa lapisan)

- #35. Penyebab: `.solusi-band` memakai gradien `#101449 → #42116d` dengan cahaya cyan, footer `#0b0f3a`; band menempel ke footer (jarak 0 px). Detail dan `/solusi/hasil` berakhir dengan section terang, tidak terkena. Perbaikan: latar band `var(--color-navy-3)` polos (`components/solusi/toko.css`).
- #36. Penyebab: `.focus-panel` berlatar gradien terang 0,86–0,9 (hasil 0,3–0,4) setinggi layar di atas kanvas dunia, jadi kasir pudar; v1 tanpa lapisan. Tanpa lapisan, judul, pengantar dan label ronde Kartu jatuh di atas kepala kasir dan dinding gelap. Keputusan user: judul masuk kertas seperti v1.
- Perbaikan #36 (`toko.css`, `components/solusi/SolusiPage.tsx`): latar `.focus-panel` dihapus di semua keadaan; panel Kartu disusun ke bawah layar (`justify-content: flex-end`, bawah 6svh); judul Kartu dirender di dalam kertas bidang usaha dan hanya untuk pembaca layar saat kartu dibagikan (`aria-labelledby` tetap); kertas dirapatkan (padding, jarak grid), grid bidang usaha 3 kolom di HP ≤ 640 px seperti v1; tinggi tumpukan kartu `clamp(250px, 40svh, 320px)` seperti v1; label ronde dan petunjuk diberi chip putih. Copy, tombol X dan urutan langkah tidak berubah (tetap #19).
- Dicek (dev server, lalu build produksi 3300):
  - #35: band dan footer `rgb(11, 15, 58)` di 1280×720 dan 375×812; kontras kicker 12,6:1, judul 18,4:1, isi 9,7:1.
  - #36: atas kertas bidang usaha vs dada kasir (`__solusi.cashierScreen.y`): 1280×720 283/276, 1440×900 452/347, 768×1024 576/396, 390×844 409/367 (produksi), 360×740 287/322 (kepala dan bahu terlihat; sebelum grid 3 kolom 195, kasir tertutup). Tumpukan kartu mulai di bawah kepala kasir di semua ukuran. 48 kalimat kartu (ID dan EN) muat tanpa menabrak label dan stempel (maks 3 baris desktop, 4 baris HP). Tidak ada teks terlihat tanpa latar sendiri di atas dunia, kecuali nomor halaman "1 / 2" yang duduk di konter terang (navy di atas lavender). Fallback tanpa kanvas: kertas di atas latar krem halaman, terbaca.
  - Typecheck, ESLint, Prettier, `next build` lulus. Console produksi bersih kecuali 404 `/_vercel/insights/script.js` (hanya di lokal).
- Belum: tes HP fisik.
- Atas perintah user ("Oke, commit dan push"): di-commit ke `main` sebagai dua commit, #35 (band dan entri log ini) lalu #36 (`toko.css`, `SolusiPage.tsx`); file lain yang belum di-commit tidak ikut. Di-push ke `origin main` (memicu deploy Vercel), lalu #35 dan #36 ditutup.

### 2026-11-16 (Solusi: hero 3D gepeng saat di-scroll, tanpa issue GitHub)

- Laporan user (screenshot ±895 px): hero etalase terlihat gepeng saat scroll mendekati etalase.
- Penyebab (`world/solusi/index.ts`, `draw`): kamera memakai rasio hero penuh (`rect.width / rect.height`), tapi `setViewport` diberi tinggi bagian hero yang masih di layar, jadi seluruh gambar dimampatkan ke bagian itu. Terukur di build produksi 895×613 (hero 600 px): tinggi gambar 100% di scroll 0, 75% di 150, 50% di 300. Ada sejak `a2f0c72`, tidak terkait #35/#36.
- Perbaikan: viewport tetap seukuran hero penuh (boleh keluar di atas layar), pemotongan hanya lewat scissor (sudah aktif). Pemetaan lain (hover kasir, arah kepala, label kotak, ringkasan) sudah memakai ukuran hero penuh, jadi sekarang cocok.
- Dicek (dev server): penanda di titik dada kasir hasil proyeksi tetap di celemek saat di-scroll; dada bergeser sama dengan scroll (895×613: 391 → 243 → 140 px di scroll 0/150/250; 390×844: 400 px → 399; 1440×900: 350 px → 349); hover kasir kena di dada dan tidak kena di sampingnya di semua posisi scroll; mode Cari (fokus) tidak berubah, nomor kotak tetap di atas kotak. Typecheck, ESLint, Prettier, `next build` lulus.
- Belum: tes HP fisik.
- Atas perintah user ("Oke, commit dan push"): di-commit ke `main` (hanya `world/solusi/index.ts` dan entri log ini) lalu di-push ke `origin main`.

### 2026-11-16 (issue GitHub #30: plakat meja karyawan sebelum dan sesudah)

- Atas permintaan user ("kerjakan issue berikutnya"): #30, issue terbuka bernomor terkecil yang tidak menunggu jawaban.
- Perubahan: anchor kotak copy di panel depan tiap meja (`sets/companyFront.ts` `deskPanelCorners`, `DESK_OF`); `world/takes/home/desks.ts` (8 anchor `desk-{before,after}-{sinta,bayu,nadia,fajar}`, posisi baca, fade); `world/index.ts` (proyeksi, ukuran kotak di posisi baca, fade, potongan di sekitar Heru); props HTML `components/home/props/DeskPlaques.tsx` dirender di server; `components/home/desks.css`. Versi tumpuk: empat plakat sebelum setelah still K2.2, still K13 masuk versi tumpuk dengan empat plakat sesudah (urutan K16 dan epilog digeser di `epilogue.css`).
- Timing awal (diubah di bawah atas permintaan user): sebelum hanya saat dolly mendekat ke K2.1 dan setelah whip, sesudah hanya di stop K13. Sebelum dan sesudah tidak pernah tampil bersamaan (sapuan scroll di 1280×720).
- Keputusan user (16 Nov): di HP tulisan boleh lebih besar dari panel (minimal 12 px, label melewati tepi atas dan bawah panel); K13 tampil apa adanya di view lebar K2; lalu "bikin background tulisannya putih menempel di meja": label putih di panel, teks navy. Lalu "fontnya bisa diperbesar, mengambil dua baris tidak masalah": huruf sebesar yang muat dua baris di label (`min(7,6cqw, 36cqh)`), kalimat > 46 karakter (EN Bayu, EN Fajar) tiga baris (`min(5,8cqw, 26cqh)`, `data-long`). Lalu "kenapa meja pertama tak ada tulisannya? dari k11 (ketika bu dewi masuk company harusnya sudah ada copy after)": (1) di view lebar K2 meja Sinta terpotong tepi kiri layar PC dan aturan "kotak terpotong memudar" menyembunyikannya; sekarang label sesudah dipasang di bagian panel yang terlihat di kamera K13 (`fitDeskToView`, 8 px dari tepi; kembali ke panel penuh kalau yang terlihat < 50%). (2) Copy sesudah juga tampil saat Bu Dewi masuk COMPANY: PC sejak kamera di ambang pintu dengan keempat panel bebas dari kusen (0,33 layar sebelum stop K11.1), HP baru 0,1 layar sebelum stop (sebelumnya kepala Bu Dewi di depan panel Bayu dan Nadia, HTML tidak bisa tertutup tokoh); keluar setelah stop K11.1, masuk lagi di K13. Lalu "di hp copy writing meja yang di ujung kiri dan ujung kanan tidak muncul? munculkan walaupun terpotong": label sesudah tidak lagi memudar saat terpotong tepi layar (aturan lobi hanya untuk label sebelum); di HP meja Sinta dan Fajar (< 50% di layar) memakai panel penuh dan labelnya ikut terpotong tepi layar. Lalu (screenshot K2) "dari heru masuk copy dimeja harus sudah ada": label sebelum keempat meja tampil sejak kamera di belakang Heru melewati pintu COMPANY (0,48 layar sebelum hold K2; sebelumnya dinding samping pintu menutupi meja Sinta dan Fajar), lewat hold K2 dan dolly, sampai whip (Sinta, Bayu) atau sampai kamera turun ke konter (Nadia, Fajar; keluar frame saat dolly ke kiri, kembali setelah whip). Label sebelum juga tidak lagi memudar saat terpotong tepi layar. Di mana Heru berdiri di depan label (kepala ±0,21 m di sekitar titik 0,17 m di atas tulang kepala, badan dari bahu sampai kaki, poligon cembung di layar), label dipotong dengan `clip-path: path(evenodd, ...)` di koordinat kotak label (`screenToBox`, kebalikan homografi `quadToMatrix3d`), jadi Heru tetap tampak di depan meja; tepi luar clip 10 px di luar kotak (tanpa itu sambungan anti-alias tampak sebagai garis putus-putus di rambut Heru).
- Diukur (dev server, Playwright, kotak di posisi baca; setelah huruf diperbesar): PC 1280×720 K2.1 dan K2.2 huruf 24–29 px (EN panjang 19–21 px), semua muat di label seukuran panel; 768×1024 ±17–20 px; 375×812 dan 360×740 12 px (panel ±120 × 30 px, label sampai ±49 px tinggi, EN Fajar ±76 px). K13: PC 13–15 px, tablet ±9 px, HP 5–6 px (tidak terbaca, sesuai keputusan "apa adanya"); label meja Sinta di K13 PC sekarang di bagian panel yang terlihat (lihat di bawah). Tidak ada tokoh yang menutupi panel selama dolly. Gelembung pikiran hanya di beat 2 (staf di kelas saat K13), jadi tidak bertentangan dengan copy sesudah. Typecheck, ESLint, Prettier lulus.
- Dicek K1 → K2 → K2.1 (1280×720, 375×812): label keempat meja masuk 0,6 → 0,5 layar sebelum hold K2 (50% → 100%), utuh di hold K2 (Sinta dan Fajar terpotong tepi layar di HP), label Nadia terpotong rapi di belakang kepala Heru saat kamera baru masuk, tanpa garis sambungan; Nadia dan Fajar keluar saat dolly, Sinta dan Bayu tetap sampai K2.1.
- Dicek setelah perubahan K11.1 (sapuan scroll 1280×720 dan 375×812): PC keempat label sesudah di K11.1 dan K13 (Sinta 16,6 px di bagian panel yang terlihat, lain 12,7–14,5 px), tablet ±9–10 px; HP keempatnya (375×812: Sinta dan Fajar terpotong tepi layar, 7,4–7,6 px; Bayu dan Nadia 5–6 px); tidak ada label di atas kusen, daun pintu atau Bu Dewi di frame yang dicek.
- Belum: still fallback (tanpa WebGL) belum memuat plakat (`stills.json` perlu posisi anchor K2.1, K2.2, K11.1, K13 dari `tools/render/stills.mjs`); label sesudah di HP tetap terlalu kecil untuk dibaca; komentar di issue #30 (Claude in Chrome tidak terhubung, draf di scratchpad sesi); issue belum ditutup; tes HP fisik.
- `next build` lulus. Atas perintah user ("Oke, commit"): di-commit ke `main` (hanya file #30 dan entri log ini) lalu di-push ke `origin main`.

### 2026-11-16 (issue GitHub #31: meja karyawan rapi saat hologram melayang)

- Atas permintaan user ("kirim komentar dan kerjakan issue berikutnya"). Pertanyaan di issue (rapi sejak K11.1 atau K13) dijawab oleh permintaan user di #30: copy sesudah sejak Bu Dewi masuk COMPANY, jadi meja rapi sejak K11.1.
- Perubahan (`sets/companyFront.ts`): barang berantakan dipindah dari batch ruangan ke batch sendiri (`messG`): nota di atas lembar pertama, tumpukan kedua dan nota lepas (Bayu), kertas kusut (Nadia), daftar harga yang meluap dan map yang miring (Fajar). Batch rapi baru (`tidyG`): Bayu 8 nota lurus dalam satu tumpukan pendek, Fajar 2 daftar harga rata di baki dan map tertutup tersusun lurus. Lembar paling bawah tiap tumpukan tetap di batch ruangan, jadi occluder AO sama dan AO tidak di-bake ulang. `setTidy` dipanggil di `world/index.ts` saat `atCompany` berubah (kamera turun ke COMPANY di beat 10–11, ruang depan tidak digambar) dan saat ruangan dibangun ulang (`desksTidy`). Still K11.1 dan K13 (pc, hp) dirender ulang (`tools/render/stills.mjs 80 K11.1,K13`); `stills.json` tidak berubah.
- Dicek (dev server, Playwright): K2.2 berantakan, K11.1 dan K13 rapi di 1280×720 dan 375×812; lompat dari K13 ke K2.2 berantakan lagi; draw call K11.1 96 → 98. Typecheck, ESLint, Prettier lulus.
- Belum: review tim untuk desain meja rapi (tanpa keyframe, aturan kerja 6); tes HP fisik.
- `next build` lulus. Atas perintah user ("Oke, commit"): di-commit ke `main` (hanya file #31 dan entri log ini) lalu di-push ke `origin main`; komentar #30 dan #31 dikirim lewat Chrome setelah user login GitHub.

### 2026-11-16 (issue GitHub #32: billboard 3D lebih besar)

- Atas permintaan user ("tutup keduanya dan lanjutkan issue berikutnya"). Jawaban user: lebar dan tinggi +25% (kamera K0 tetap, papan tampak lebih besar).
- Perubahan: `sets/street.ts` `BILLBOARD_SCALE = 1.25`. Papan membesar ke atas dan ke kedua sisi dari tengahnya, tepi bawah di posisi solver. Bingkai, wajah, ledge, wajah malam dan `billboardFace()` ikut membesar; kaki dan rangka tetap di posisi solver (`E.xbL + f · w0`), jadi AO atap tidak berubah. `takes/home/index.ts` `k0()`: di 9:16 (sudah selebar layar di keyframe) kamera K0 mundur sebanding pembesaran (jarak ke papan × 1,25 pada t = 1), 16:9 tetap. `takes/home/beat15.ts`: K16 PC pitch −12,5° → −8,8°, K16 HP x −1,0 → −1,7 m dan pitch −14° → −13°, supaya papan utuh di bawah header dan di dalam tepi kiri. Still K0 dan K16 (pc, hp) dan anchor K0 di `stills.json` dirender ulang.
- Dicek (dev server, Playwright): K0 di 1280×720, 768×1024, 375×812, 360×740 copy hero utuh di wajah papan (PC atas bingkai ±24 px di bawah header; HP papan selebar layar seperti sebelumnya); K16 di 1280×720, 1440×900, 375×812 papan utuh; K1 dan K11 tanpa papan. Typecheck, ESLint, Prettier lulus.
- Lalu atas permintaan user ("untuk desktop pendekkan sedikit tiangnya, agar billboard agak kebawah dan masih ada space langit untuk burung"): tiang 0,45 m lebih pendek (`BILLBOARD_DROP`, tepi bawah papan 0,45 m di bawah solver). Satu papan untuk semua format, jadi HP ikut turun; di K0 PC atas bingkai ±170 px dari atas (1280×720), burung terbang di langit di atasnya; HP dan K16 tetap utuh. Still K0 dan K16 dirender ulang lagi.
- `next build` lulus. Komentar penyebab dan rencana dikirim di issue #32. Belum: tes HP fisik.
- Atas perintah user ("Oke, commit"): di-commit ke `main` (hanya file #32 dan entri log ini) lalu di-push ke `origin main`; issue #32 ditutup.

### 2026-11-16 (issue GitHub #34: Trusted by di plakat Tentang Home)

- Permintaan user: kerjakan #34, simpan 13 logo yang diupload di chat ke repo, gunakan penilaian terbaik tanpa pertanyaan tambahan; bagian Tentang dipersingkat dan checklist dibuat lebih kecil. Keputusan implementasi: label `Dipercaya oleh` / `Trusted by`, warna logo asli, urutan sesuai upload.
- Penyebab: K9b hanya memiliki dua anchor (`about-0`, `about-1`), dua stop HP, satu papan 3D, dan belum ada aset logo klien. Still fallback hanya merekam dua kolom plakat.
- Perubahan:
  - 13 JPG asli disimpan dengan nama deskriptif di `site/public/brand/clients/` (total 637,5 KiB); `Plaque.tsx` merender daftar semantik dengan alt nama usaha dan `next/image`;
  - papan kayu ketiga di bawah plakat (`KREATEKNO.trusted`), anchor `about-2`, kamera PC memuat plakat dan papan logo dalam satu frame, HP mendapat stop ketiga khusus papan logo;
  - copy Tentang ID/EN dipersingkat, label `home.about.trusted` ditambah, checklist dibatasi 11–16 px; grid logo 5 × 3 mempertahankan warna asli;
  - still PC K9b dan tiga still HP (`K9b`, `K9b-2`, `K9b-3`) dirender ulang; anchor fallback dan alat render diperbarui; `tools/render/issue34.mjs` memeriksa panel, logo, copy dan screenshot ke folder temp.
- Dicek pada build produksi: 1280×720 (semua panel satu frame), 768×1024, 375×812 dan 360×740 (stop Tentang, checklist, logo), ID dan EN. Ketiga belas logo termuat di setiap kasus; panel yang sedang dibaca utuh di dalam panggung; checklist 11–16 px (PC 13,5 px, HP 13,5–14,1 px); console bersih selain 404 Analytics Vercel yang memang tidak tersedia di lokal. Typecheck, ESLint file terkait, Prettier file terkait dan `next build` lulus.
- Revisi 17 Nov setelah review visual user: papan logo kedua dihapus; satu plakat Tentang diperbesar menjadi 2,4 × 2,05 m dan dibagi menjadi copy/checklist di atas serta logo di bawah. `Trusted By` selalu bahasa Inggris dan rata kiri. Semua kotak putih serta scale manual logo dihapus; 13 logo memakai PNG transparan, `object-fit: contain`, dan nama brand di bawah masing-masing. Dua belas logo berlatar polos diekstrak deterministik dari JPG asli oleh `tools/render/client-logos.mjs`; Riau Home Cleaning memakai cutout transparan hasil image editing karena sumbernya memiliki gradasi fotografis. Checklist kini 9–13 px.
- Verifikasi final build produksi (ID/EN, 1280×720, 768×1024, 375×812, 360×740): 13/13 PNG transparan termuat, setiap image tetap di dalam sel (tidak terpotong), 13 label brand ada, tile tanpa background, `Trusted By` rata kiri, panel aktif utuh, checklist maksimum 13 px. Still PC K9b dan HP K9b/K9b-2/K9b-3 beserta anchor dirender ulang. Typecheck, ESLint, Prettier file terkait dan `next build` lulus. Next.js 16.4.3 menampilkan peringatan known security vulnerability dan menyarankan upgrade terpisah.
- Revisi layout lanjutan dari screenshot user: paragraf Tentang dinaikkan dari 12 px menjadi ±14,17 px pada PC (`max(13px, min(5.3cqw, 7cqh))`, line-height 1,42). Checklist tidak lagi di-center vertikal; margin atasnya memakai perhitungan yang sama dengan posisi awal paragraf. Diukur pada 1280×720: paragraf dan item checklist pertama sama-sama mulai tepat di y = 131,11 px. Area `Trusted By` ditarik naik di dalam plakat yang sama (top 337,5 → 281,3 px), sehingga jarak kosong setelah paragraf berkurang; pada HP 375×812 area logo tetap utuh di dalam stage (29,25…345,75 × 315,73…496,23 px), 13/13 logo termuat. Still dan anchor K9b dirender ulang lagi; build produksi lulus.
- Preview produksi untuk tes HP: port 3300. Belum: tes HP fisik dan komentar investigasi di issue (draf siap; pengiriman lewat browser memerlukan konfirmasi aksi representasional). Atas perintah user ("commit dan push ke main"), file issue #34 dan entri log ini di-stage sendiri; perubahan lain tidak ikut.

### 2026-11-17 (investigasi: kamera tertahan lalu melompat saat scroll cepat di pintu Kreatekno, tanpa issue GitHub)

- Pertanyaan user: apakah ada dwell saat Bu Dewi masuk Kreatekno dan saat ketiga tokoh keluar; di scroll cepat view tertahan lalu melompat. Belum ada perubahan kode.
- Prod (`kreatekno-website-3d.vercel.app`) diblokir network sandbox, jadi diukur di build produksi lokal commit `main` 30d68f3 (port 3300, `?hud`, `world.debug()`), 390×844, waktu dihitung dalam detik simulasi (dt dibatasi 0,1 s).
- Penyebab: bukan hold di `SEG`, tetapi gate kamera di `site/world/index.ts` (`DOOR_GATES` dari `takes/home/lobby.ts`; `exitCameraLimit` + `PLAQUE_GATE` dari `takes/home/beat9.ts`). Kamera dibatasi sampai jam tokoh (yang dibatasi pace 1,8× di lobby, Wildan mulai terlambat) menyusul, lalu mengejar scroll dengan kecepatan tetap `CATCH_UP` = 2 layar/s (4× scroll normal 2 s/layar).
- Terukur: masuk dari K5a.4, scroll 3,6 layar dalam 0,5 s: kamera diam di 15,10 layar (gate 1) ±3,9 s, lalu mengejar ke 17,30 dalam ±2 s (total ±7 s). Masuk dari K5a.6: tanpa diam penuh, tetapi tertinggal sampai 2,9 layar dan tiba ±2,3 s. Keluar dari K9.1, 3,4 layar dalam 0,5 s: kamera diam di 23,13 ±2,5 s (jam Wildan belum mulai), merayap ±0,25 layar/s ±4 s, lalu melompat 23,9 → 25,6 dalam ±1 s (total ±8 s).
- Belum: desktop tidak diukur terpisah (gate yang sama, segmen K9.1 → K9b tanpa `pc`), tes HP fisik, pilihan perbaikan menunggu keputusan user.

### 2026-11-17 (perbaikan: kamera tertahan lalu melompat saat scroll cepat di pintu Kreatekno, tanpa issue GitHub)

- Permintaan user: opsi 3 dari investigasi di atas (tokoh dipercepat saat kamera tertahan + gate lebih lembut), tanpa issue GitHub.
- Perubahan:
  - `takes/home/outsideCast.ts`: `rushPace(gap, base)` menaikkan pace dari `base` ke 3,2× saat scroll 1–4 s jalan di depan tokoh; `stepOutClock` memakainya di lobby hanya kalau dipanggil dengan `rushing`. `LOBBY_PACE` diekspor.
  - `world/index.ts`: `rushing` = kamera sedang ditahan gate dan berada di pintu Kreatekno (masuk: `LOBBY_START − 1` sampai `DOOR_OPEN.to`; keluar: `B9.out.s − 0,5` sampai `PLAQUE_GATE`). Saat rushing, Heru/Bu Dewi memakai `rushPace`, jam Wildan mengikuti scroll (bukan kamera yang ditahan) dengan `rushPace` dan pegas lebih kaku (`RUSH_FOLLOW` 9, tanpa ekor lambat), dan Wildan menyusul rombongan lebih cepat (sisa jarak berkurang 1 s/s, maksimal pace mereka + 0,4).
  - Kejaran kamera setelah gate: dari kecepatan tetap 2 layar/s menjadi profil percepatan dan perlambatan `CATCH_ACC` 3 layar/s² (maksimal tetap `CATCH_UP` 2 layar/s), mulai dari posisi dan kecepatan kamera saat itu, dan melambat sebelum gate. Berlaku untuk semua gate.
  - `takes/home/heru.ts`: `PACE` diekspor (nilai tetap 1,5).
- Dicek di build produksi lokal (detik simulasi, 390×844 kecuali disebut):
  - masuk dari K5a.4 cepat: diam di gate 3,9 s → 1,5 s, tiba ±7,4 s → ±5,0 s; 1280×720 tiba ±5,2 s;
  - keluar dari K9.1 cepat: diam 2,5 s → 1,0 s, lompatan 23,9 → 25,6 dalam 1 s diganti luncuran berpercepatan, tiba ±8,4 s → ±5,9 s; 1280×720 tiba ±6 s;
  - scroll normal 2 s/layar: masuk sama dengan `main` (lag maks 0,43 vs 0,37 layar, tiba bersamaan); keluar lebih baik dari `main` (lag maks 1,6 → 0,76 layar, tiba ±1 s lebih cepat);
  - K1 → K2 cepat (gate Heru): tiba ±3,4 s, sama dengan `main`;
  - frame masuk dan keluar saat rushing dicek visual (screenshot hanya di chat): tokoh tidak hilang atau menembus, Wildan menyusul lewat pintu.
  - Typecheck, ESLint dan Prettier file terkait lulus; `next build` lulus.
- Belum: tes di HP fisik (preview LAN tidak tersedia dari sesi cloud), gate pintu COMPANY sore hari (K11 → K12) hanya ikut profil kejaran yang lebih lembut, tokohnya tidak dipercepat. Belum di-commit ke `main`, menunggu konfirmasi user.

### 2026-11-17 (issue GitHub #37: simbol logo pada fasad Kreatekno)

- Keputusan user: fasad saja, simbol logo ditambah di kiri tulisan KREATEKNO yang sekarang; lobi tidak termasuk lingkup perubahan.
- `world/sets/row.ts`: aset asli `/brand/kreatekno-mark.png` digambar di margin kiri tekstur papan nama yang sudah ada. Posisi, ukuran, font dan warna tulisan tetap. Simbol memakai satu tekstur dan plane yang sama, tanpa tambahan material, draw call atau segitiga.
- `world/index.ts`: pemuatan deret ruko menunggu logo bersama AO dan menjadwalkan render ulang setelah siap. Abort saat world dilepas membuang callback; kegagalan gambar tetap menyelesaikan readiness dengan tulisan lama yang terbaca.
- Dicek: render K5a.6, K9.1 dan K9b PC/HP sebelum-sesudah; review halaman K5a.1–K5a.6, K6, K9.1 dan K9b pada 1280×720, 768×1024, 375×812 dan 360×740. Simbol utuh di tekstur (x 96–212, y 14–113), berjarak sekitar 31 piksel tekstur dari awal tulisan. Tidak menutupi copy atau anchor HTML. Uji gambar logo gagal dimuat: world tetap siap.
- Anggaran K5a.6 tetap 75 draw call / 90,2 ribu segitiga (PC), 62 / 81,4 ribu (HP). K9.1 dan K9b juga tetap. AO tidak dibake ulang karena plane, material penerima bayangan dan occluder tidak berubah.
- Proyeksi semua keyframe di build produksi: simbol terlihat pada K5a.4 PC (sebagian di tepi kanan) dan K5a.6 PC/HP. Still terkait dirender ulang; kamera serta anchor fallback tetap. K9.1 melihat fasad dari dalam dan K9b close-up plakat, sehingga papan nama di luar pandangan kamera tersebut.
- Typecheck, ESLint seluruh situs, Prettier file terkait dan build produksi lulus. Next.js menampilkan peringatan known security vulnerability yang sudah ada; build berhasil setelah mengulang perintah sesuai petunjuk CLI. Pembaruan dependensi di luar lingkup #37.
- User menyetujui hasil dan meminta commit serta push ke main dengan tag issue #37. Commit hanya file perbaikan, tiga still terkait dan entri log ini; perubahan lain tidak ikut.
- Belum: tes HP fisik, komentar GitHub dan penutupan issue. Screenshot review disimpan di scratchpad untuk chat saja.

### 2026-11-17 (issue GitHub #33: rak artikel K7, artikel di baris bawah, "Lihat semua" di kanan, HP kiri ke kanan)

- Keputusan user (17 Nov): copy dua artikel baru memakai usulan Claude (direview tim kemudian); baris bawah dua artikel + "Lihat semua artikel" di kanan; hold K7 HP diperpanjang supaya waktu baca per buku sama; komentar issue diposting lewat koneksi GitHub sesi cloud.
- Baseline (dev server, `?hud`, kamera dan anchor tiap 0,02 layar dari K6 ke K8, 375×812): stop HP papan → buku 2, 1, 0 (kanan ke kiri) → tombol kiri bawah. Setelah K7 kamera mundur ke kanan (+x) lalu berbelok ±90° ke kiri menghadap kaca ruang rapat, jadi stop terakhir yang baru (kanan bawah) justru lebih dekat ke jalur K8: jarak gerak K7 → K8 ±5,4 → ±4,9 m.
- Perubahan:
  - `world/sets/lobbyLayout.ts`: `RACK_ITEMS.button` x −0,48 → +0,48 (buku 5, kanan bawah).
  - `world/takes/home/lobby.ts`: `RACK_ARTICLES` [0..4], `RACK_ALL` 5; HP K7 = papan, lima buku kiri ke kanan (atas lalu bawah), tombol; anchor `article-0..4` dan `rack-all` di buku 5. Titik lewat gerak K7 → K8 `max(lx(5.4), a.pos.x)`: tanpa itu kamera HP sempat bergeser 0,26 m ke kiri dulu (sekarang 7 cm); PC tetap `lx(5.4)`.
  - `world/takes/home/timing.ts`: `LOBBY_STOPS.K7` 5 → 7, hold K7 1,4 → 2,0 layar (satuan stop 1,022 → 1,015). Take HP 35,95 → 36,55 layar; PC tetap 34,8 (hold `pc` 0,5).
  - `components/home/props/MagazineRack.tsx`, `lobby.css` (warna sampul buku 3 teal, 4 ungu, sesuai set 3D), `messages/{id,en}.json` `home.articles.promo` dan `.money`: "Promosi: Ide konten promosi tiap minggu dengan bantuan AI" / "Promotion: Weekly promo content ideas with help from AI", "Keuangan: Catat penjualan harian otomatis supaya untung rugi terlihat" / "Money: Record daily sales automatically so you can see profit and loss". Tautan ke `/artikel` (tahap 14).
  - `components/home/lobbyStills.ts`, `HomeStage.tsx`: still `K7f`, `K7g`. Still HP K7b–K7g dan PC K7 dirender ulang (`tools/render/stills.mjs`, SwiftShader), anchor di `stills.json`. PC K7 berbeda RMSE 0,3% dari still lama: ramp golden hour (K6 → akhir hold K7, di luar jendela saat kamera membelakangi fasad) kini lebih panjang di timeline world.
  - `tools/render/lib.mjs` (LOBBY_HP, LOBBY_COPY), `issue4.mjs`, `issue4-loading.mjs` (take HP 36,55).
- Dicek (dev server dan build produksi 3300, screenshot hanya di chat):
  - urutan stop dan item terlihat utuh di tiap stop: 375×812, 360×740, 390×844 (produksi), 768×1024 (buku tetangga ikut terlihat); kamera fungsi murni dari posisi scroll, jadi scroll mundur melewati stop yang sama;
  - jalur kamera PC 1280×720 identik dengan sebelum perubahan (137 sampel, selisih 0 m, bergeser 0,6 layar di timeline world); K7 PC ID dan EN: kelima artikel dan "Lihat semua" terbaca;
  - gerak K7 → K8 HP: puncak 25,2 m/layar (sebelumnya 26,1), kamera menjauh dari rak (z naik), tidak menembus;
  - jam tokoh diam selama K6–K7 (`scrollClock`), tidak terpengaruh panjang hold;
  - typecheck, ESLint, Prettier (`site/`), `next build` lulus.
- Lanjutan (permintaan user: halaman buku yang kosong diganti gambar; usulan disetujui, digabung ke #33): `components/home/props/RackArt.tsx` (baru), ilustrasi SVG flat dari kode di palet lobi (garis navy, warna sampul tiap buku, halaman krem, bintang kuning = AI), tanpa teks, `aria-hidden`. Halaman kanan tiap buku artikel: Admin papan klip 5 tugas (3 dicentang), Melayani pembeli pertanyaan dan balasan yang sedang diketik, Staf staf di laptop dengan AI di layar, Promosi kalender mingguan dan HP berisi postingan, Keuangan struk, koin dan grafik naik; menggantikan ikon `BookOpenText`. Buku "Lihat semua": kipas lima kartu mini dari gambar artikel di atas tombol. `lobby.css`: `.book-art` mengisi halaman kanan di antara atas dan tautan (film), 7rem di versi tumpuk; `.rack-all` kolom (kipas 74% lebar, lalu tombol). Still tidak dirender ulang (gambar ikut HTML di atas still). Markup ±11 KB di HTML Home (sebelum gzip).
  - Dicek: usulan dulu disisipkan lewat Playwright tanpa mengubah repo, lalu hasil kode di K7 PC 1280×720, stop HP 375×812 ID/EN dan versi tumpuk reduced motion (screenshot hanya di chat); tombol "Lihat semua" utuh di dalam buku PC; typecheck, ESLint, Prettier, `next build` lulus.
- Belum: tes HP fisik (preview LAN tidak tersedia dari sesi cloud), `issue4.mjs` belum dijalankan (butuh GPU), review copy dua artikel baru dan gambar oleh tim. Atas perintah user, di-commit ke branch sesi `ccr-b629568e-9j4hwe` dan diajukan sebagai PR #40 ke `main`; `main` (#37, logo fasad) digabung ke branch, konflik hanya di log ini. Issue ditutup setelah PR di-merge.

### 2026-11-17 (issue GitHub #38: footer desktop dua baris, Kantor mini selebar kontainer, lencana Odoo)

- Jawaban user: dua baris teks di desktop. Baris 1: logo + tagline, lalu Halaman berderet. Baris 2: lencana Official Partner sejajar logo, lalu Kontak sejajar Halaman. Judul kecil HALAMAN/KONTAK tetap. Panggung Kantor mini selebar kontainer footer (bukan tepi layar), tinggi ±340 px, stasiun disebar. Di HP/tablet lencana di bawah tagline. File lencana diupload user (odoo.com diblokir dari lingkungan cloud; halaman brand assets Odoo: logo partner hanya untuk partner resmi, warna asli, tidak digambar ulang, tinggi minimal 20 px).
- Reproduksi (build produksi, `?hud`): sebelum, Kantor mini 389×243 px di kolom logo pada 1280–1920; empat kolom teks.
- `Footer.tsx`: grid `lg` tiga kolom (17rem/19rem di `xl`, isi, auto untuk media sosial); kolom logo `lg:contents` supaya blok logo+tagline, lencana dan panggung ditempatkan per baris; Halaman dan Kontak `flex-wrap` di `lg`. HP/tablet tetap urutan lama, ditambah lencana di bawah tagline.
- `FooterOffice.tsx`: di `lg` kotak `col-span-full`, lebar penuh kontainer, tinggi 340 px.
- `world/footer/office.ts`: tata letak `compact` (sama persis dengan sebelumnya) dan `wide` (rasio kotak > 2,4). Wide: whiteboard −3,0 m, dispenser −1,45, meja +0,65, arkade +2,7 dari posisi compact, dua tanaman tambahan, lantai 13 m, area klik x −4,5…4,4, target kamera x 0,2 dengan fit rasio 3,5, frustum bayangan ±5,8 m dengan peta 2048×1024. Ganti tata letak saat resize melewati batas (set dibangun ulang, tokoh kembali ke stasiun). Pixel ratio dibatasi supaya kanvas ≤ ±1,6 juta piksel.
- Dicek: 1024×768, 1280×720, 1440×900, 1920×1080 (dua baris teks, 1024 tanpa tautan turun baris), `/en/about` 1024; 768×1024 dan 375×812 tetap compact (posisi tokoh −1,12/0/1,22). Resize 1440 → 800 → 1280 berganti tata letak tanpa error. Klik lantai: tokoh terdekat berjalan lalu kembali. Rotasi otomatis: Heru arkade → whiteboard melintasi seluruh lebar. Draw call 27, segitiga 94,7 rb → 96,0 rb. Reduced motion diam, tanpa WebGL kotak hilang. Typecheck, ESLint, Prettier, build produksi (setelah ulang perintah karena peringatan keamanan Next.js yang sudah ada).
- Merge `main` (#33): konflik hanya di log `PLAN.md`, kedua entri disimpan (#33 lebih dulu).
- Odoo: user mengupload logo Odoo standar ("Gunakan ini dulu"), sementara menunggu lencana resmi. File sudah transparan, hanya dipotong ke isinya (`public/brand/partners/odoo-logo.png`, 625×200, warna asli). Tampil 24 px di keping putih membulat (ungu "o" terlalu gelap di navy), dengan label HTML `footer.partner` "Official Partner" bergaya judul kecil, sejajar KONTAK di desktop dan di bawah tagline di HP/tablet. Dicek 1024, 1280 (EN), 1440, 768, 375.
- Belum: lencana resmi Official Partner (kalau ada, ganti logo dan label), FPS di GPU nyata dan HP fisik (headless memakai SwiftShader), komentar GitHub dan penutupan issue.

### 2026-11-17 (rak artikel HP 4 stop, plakat Tentang HP 1 stop, plakat desktop lebih pendek; tanpa issue GitHub)

- Permintaan user: rak artikel di HP terlalu banyak stop, cukup kiri, tengah, kanan (tiap stop dua buku atas-bawah); plakat Tentang di HP cukup satu stop seperti desktop; plakat desktop dipendekkan sedikit ke bawah, jarak sebelum "Trusted By" diperkecil, lampu di atasnya terlihat. Tanpa issue GitHub. Jawaban user atas dua pertanyaan: rak tetap punya stop pertama yang memperlihatkan seluruh rak dan papan judul (jadi 4 stop); plakat HP memakai tata letak khusus HP.
- Baseline (dev server, `?hud`, 375×812 dan 1280×720): K7 HP 7 stop (judul, 5 buku, tombol); K9b HP 3 stop (paragraf, fakta, logo); K9b PC lampu tertutup header, jarak akhir paragraf ke label "Trusted By" ±0,32 m.
- Perubahan:
  - `world/takes/home/lobby.ts`: HP K7 = seluruh rak dengan papan judul (rak 90% lebar), lalu kolom kiri, tengah, kanan (buku atas di atas buku bawah, lebar buku 86%); anchor buku di stop kolomnya (`rackColStop`). `timing.ts` `LOBBY_STOPS.K7` 7 → 4; panjang hold tetap 2,0 layar, jadi timeline sesudahnya tidak bergeser dan tiap kolom (dua buku) mendapat ±2× waktu baca satu buku sebelumnya. PC tidak berubah.
  - `world/sets/rowLayout.ts`: plakat 2,05 → 1,85 m (pusat 1,38 → 1,48), tepi atas dan lampu tetap. `beat9.ts`: kolom copy atas tetap ukuran dan posisinya dari tepi atas, area logo tetap ukurannya dan duduk di bawah, jadi jarak sebelum "Trusted By" berkurang 0,2 m. Kamera K9b PC memuat bingkai bawah sampai atas lampu di bawah header (plakat ±67% tinggi layar, sebelumnya 78%).
  - HP K9b: `PLAQUE_STOPS` 3 → 1, kamera memuat seluruh bingkai plakat 96% lebar, sedikit ke atas supaya lampu terlihat. Anchor portrait baru `about-hp-0..2` (tiga pita selebar plakat: judul + paragraf, fakta + tautan, logo); `Plaque.tsx` `data-portrait` diganti; `plaque.css` blok portrait: huruf `cqw` (paragraf ±9,7 px, fakta ±9,3 px di 375), tautan min. 24 px, logo 7 + 6 dalam dua baris tanpa nama brand (alt gambar tetap menyebut namanya).
  - `plaque.css`: kotak fakta `z-index: 1` karena kotak logo kini mulai tepat di bawah tautan (sebelumnya 3 titik sampel terbawah tautan mengenai kotak logo).
  - Still: `lobbyStills.ts` (K7–K7d), `plaqueStills.ts` (K9b saja, tanda lompat #tentang di tengah hold), `HomeStage.tsx`; `tools/render/lib.mjs`, `stills.mjs`, `issue34.mjs` mengikuti. Still K5a.4, K5a.6, K7–K7d, K9b, K16 dirender ulang; K7e–K7g dan K9b-2/K9b-3 dihapus.
- Dicek (dev server, SwiftShader, screenshot hanya di chat):
  - K7 HP 375×812: stop 0 judul dan seluruh rak, stop 1–3 dua buku tiap kolom utuh di bawah header (buku 20…355 × 177…379 dan 481…683 px);
  - K9b HP: tidak ada teks meluap, tautan bisa diketuk penuh; 375×812 ID paragraf 9,7 px, fakta 9,3 px, logo 35 px; 360×740 EN 9,3/9 px, logo 34 px; 768×1024 15/14 px, logo 54 px;
  - K9b PC 1280×720: lampu terlihat di bawah header, copy atas sama seperti sebelumnya (judul 17,9 px, paragraf 13,2 px), logo 87 px, tidak meluap, tautan bisa diketuk penuh;
  - typecheck, ESLint (hanya peringatan lama di `opengraph-image.tsx`), Prettier seluruh `site/`, `next build` lulus.
- Belum: tes HP fisik, transisi K6 → K7 dan K9.1 → K9b di HP hanya dicek lewat posisi kamera (tidak per frame), AO dinding fasad tidak dibake ulang (sama seperti saat plakat diperbesar di #34). Belum di-commit, menunggu konfirmasi user.

### 2026-11-17 (K11.1 HP: perhentian meja kiri lalu meja kanan seperti saat Heru masuk; tanpa issue GitHub)

- Permintaan user: saat Bu Dewi kembali masuk COMPANY (K11.1), tambah perhentian ke dua meja kiri lalu dua meja kanan, sama dengan saat Heru masuk di awal; hanya di HP.
- Baseline (dev server, `?hud`, 375×812): K11.1 HP hanya view lebar K2 (0,3 layar); meja luar terpotong tepi layar, copy "sesudah" kecil.
- Perubahan:
  - `takes/home/timing.ts`: `DESK_READ` (dolly 0,8, whip 0,7, tahan 0,6 layar, angka beat 2) dipakai K2 → K2.1 → K2.2 dan segmen baru setelah hold K11.1: `{ hold K11.1, 2,1 layar, pc: 0 }`. Take HP 36,55 → 38,65 layar; PC tetap 34,8 (segmen dilewati tanpa scroll). `K111_DESKS` diekspor.
  - `takes/home/index.ts`: cabang dolly dan whip beat 2 jadi fungsi `dollyIn`/`whipPan`; `desksAgain` memakainya di segmen baru (portrait saja) dengan Bu Dewi di tempat Heru berdiri, lewat 2,12 m di atas lantai (hijab 1,88 m; Heru tetap 2,02). Whip kedua punya target sendiri (`deskWhipTarget`, `inDesksAgain`).
  - `takes/home/beat12.ts`: `B12.into.len` tetap 2,8 layar (segmen meja tidak dihitung), `intoX`/`intoU` melompati segmen; HP keluar dari view K2.2 langsung ke celah meja Bayu–Nadia (titik lewat di atas Bu Dewi hanya untuk PC); roll K2.2 dipudarkan 0,3 layar. `k2Roll` memakai akhir segmen meja (PC tetap di K11.1 sampai sana). `poseView` dari `k2View`.
  - `takes/home/desks.ts`: copy "sesudah" di HP diukur di perhentian dekat (Sinta/Bayu akhir dolly, Nadia/Fajar tengah tahan), tampil sampai akhir segmen meja, hilang/muncul mengikuti whip kedua seperti copy "sebelum" di beat 2.
  - `world/index.ts`: state `deskWhipT` (waktu 0,45 s seperti whip beat 2, ikut blur dan `atRest`); kelas, pintu belakang dan `inClass` memakai `intoX`. `outsideCast.ts`: `DEWI_K111` diekspor. `components/home/classStills.ts`: fade still K12 melompati segmen meja. `tools/render/issue4*.mjs`: take HP 38,65.
- Dicek (dev server, SwiftShader, screenshot hanya di chat):
  - kamera per 0,05 layar dari K11 sampai K13 dibanding sebelum perubahan: PC 1280×720 identik (151 sampel, selisih 0); 768×1024 dan 375×812 hanya berbeda di jalur keluar K11.1 → celah meja (sesuai rancangan), sebelum K11.1 dan dari celah meja sampai K13 identik;
  - kamera di K2.1/K2.2 kedua sama persis dengan beat 2 (375×812: (1,00; 1,20; −4,30) dan (−0,67; 1,03; −4,15)); jalur keluar lewat celah meja (x −0,55 m), ±1,1 m dari hologram Nadia;
  - scroll halaman 2 s/layar (waktu simulasi, dt ≤ 0,1 s) maju dan mundur 375×812: whip kedua berjalan ±0,45 s, copy Sinta/Bayu hilang saat whip mulai, Nadia/Fajar muncul setelahnya, tanpa error;
  - perhentian utuh di 360×740, 390×844, 768×1024; typecheck, ESLint, Prettier (file terkait), `next build` (setelah ulang perintah karena peringatan keamanan Next.js yang sudah ada) lulus.
- Belum: tes HP fisik, K13 (senja) tetap satu view lebar, still tidak dirender ulang (K11.1 HP tetap di view lebar, `keyP` tidak bergeser). Belum di-commit, menunggu konfirmasi user.

### 2026-11-17 (rencana: tombol Next/Previous yang menggerakkan scroll ke stop berikutnya, tanpa issue GitHub)

- Permintaan user: di HP ada tombol Next dan Previous yang menggerakkan scroll otomatis dan berhenti di tiap copy dan adegan penting, dengan kecepatan scroll wajar. Belum ada perubahan kode.
- Riset: scroll digerakkan per frame dengan `requestAnimationFrame` dan dibatalkan oleh `wheel`/`touchstart` (listener passive); `scrollTo({behavior:'smooth'})` tidak dipakai karena durasinya ditentukan browser; tombol di batas awal/akhir dinonaktifkan. Sumber: codepen.io/nolanlawson/pen/yZKLLO, css-tricks.com/?p=333276, frontendmasters.com/blog/?p=8661, ryanmulligan.dev/blog/scrolly-rail/. Belum ada sumber resmi tentang address bar Chrome Android saat scroll dari kode; panggung memakai `100lvh`, tetap dicek di HP fisik.
- Dasar di kode: `scrollAtScreens`/`TAKE_SCROLL` (`HomeTake.tsx`, juga dipakai tautan menu), `holdP`, `panelArrivals` (dua panel ruko per jeda di 9:16), `stopSpan`/`LOBBY_STOPS` (stop lobi), plakat meja dibaca di titik K2.1 (`desks.ts`).
- Jawaban user: stop seperti contoh, yang tidak perlu dilewati (K4.1 Bu Dewi mengangguk dan K5a.1 keluar pintu COMPANY disebut dilewati); kecepatan 2 dtk per layar; tombol di tepi kanan tengah; tampil di semua perangkat.
- Usulan stop (menunggu persetujuan): portrait 28 (K0, K1, K2.1, K2.2, K3, K4, ruko 1–5, K5a.6, testimoni 4, rak 4, FAQ 2, K9b, K11, K11.1, K12, K13, K16); landscape 19 (timeline PC, ruko per jeda, lobi per keyframe). Dilewati: K2, K4.1, K5a.1, K9.1, K10. K5a.6 dan K11 dipertahankan sebagai adegan (K11: pembukaan pintu COMPANY yang diminta terlihat di HP, 15 Nov).
- Rencana: `components/home/takeStops.ts` (stop per format dari `SEG`), tombol bulat 44 px semi-transparan di tepi kanan tengah, label `home.stage.prev/next` ID/EN, animasi rAF 2 dtk per layar dengan percepatan dan perlambatan, Next saat bergerak menuju stop sesudahnya, dibatalkan oleh sentuhan/roda/tombol keyboard, tersembunyi selama loading, di versi tumpuk dan setelah take; tetap jalan di mode stills.
- Belum: persetujuan plan, implementasi, pengukuran, tes HP fisik.

### 2026-11-17 (tombol Next/Previous: implementasi dan cek)

- Persetujuan user: "Oke semua lanjut" (stop, 2 dtk per layar, tepi kanan tengah, semua perangkat; K5a.6 dan K11 tetap, K9.1 dilewati).
- Perubahan:
  - `components/home/takeStops.ts` (baru): stop per format dari `SEG`, portrait 28 (K0, K1, titik K2.1, K2.2, K3, K4, 5 panel ruko, K5a.6, testimoni 4, rak 4, FAQ 2, K9b, K11, K11.1, K12, K13, K16), landscape 19 (ruko per jeda, lobi per keyframe). Panel ruko HP dari `HP_AT` 14 Nov (0,08 layar ke jeda K5a.2, lalu tiap 0,4775). K11 0,25 layar setelah akhir jeda: jam tokoh baru mencapai daun pintu terbuka penuh (`BT.end + 1,4`) di 28,79 layar; di akhir jeda pintu masih tertutup.
  - `components/home/takeNav.ts` (baru): scroll halaman per frame (`scrollTo`), maks 1 layar per 2 dtk, percepatan dan perlambatan 0,35 s (pengendali yang bisa ganti target), Next saat bergerak menuju stop sesudah target, Previous kembali dari posisi sekarang; batal oleh `touchstart`, `wheel`, tombol scroll, atau halaman yang bergeser sendiri (tautan menu, scrollbar). Tombol nonaktif kalau tidak ada stop di arahnya.
  - `HomeTake.tsx`: dua tombol (CaretUp/CaretDown, `aria-label`/`title`), `__world.stops()` untuk alat dev. `HomeStage.tsx`, `messages/{id,en}.json` (`home.stage.nav/prev/next`: "Navigasi cerita"/"Sebelumnya"/"Berikutnya", "Story navigation"/"Previous"/"Next"). `stage.css`: `.take-nav` 44 px, putih 62% dengan blur, tepi kanan tengah (safe area), z-index 6; tersembunyi selama boot, di versi tumpuk (reduced motion, tanpa JS).
- Dicek (screenshot hanya di chat):
  - frame tiap stop setelah kamera diam (SwiftShader, `?shot`, kamera dilompatkan ke target scroll): 375×812 (28), 768×1024 (28), 1280×720 (19); copy utuh di semua stop, K11 memperlihatkan pintu terbuka dan ruangan di dalamnya; tanpa pageerror;
  - tombol dengan jam palsu 30 fps (dev dan build produksi 3300, mode normal, batas boot dimatikan di skrip): 1 layar 2,31 s, 3,31 layar 6,77 s; tekan Next saat bergerak lompat ke stop sesudahnya, Previous saat bergerak kembali; sentuhan menghentikan; Previous nonaktif di K0, Next di K16;
  - dengan world berjalan (HP, build produksi): K9b → K11 scroll 5,4 s, kamera ditahan gate sampai pintu terbuka lalu diam di 28,80 pada 8,9 s; K11.1, K12, K13, K16 kamera diam 0,7–0,9 s setelah scroll; mundur K16 → K13 → K12 sama;
  - typecheck, ESLint (hanya peringatan lama `opengraph-image.tsx`), Prettier seluruh `site/`, `next build` (lulus setelah ulang perintah karena peringatan keamanan Next.js yang sudah ada).
- Temuan: di stop K4 HP/tablet tombol menutupi sebagian tab binder "Layani pembeli" dan "Urus uang" (tab bisa diketuk); di K3 tepi kanan leaflet, di rak, plakat dan billboard K0 tepinya (sudah diterima user). Di `?shot` kamera tertahan di K11 kalau scroll lanjut (jam tokoh disinkronkan ke kamera, gate menunggu pintu); hanya mode alat review, `frames` memakai `jump`. Alat ukur: dengan rAF di jam palsu Chrome tidak mengirim event scroll, skrip mengirimnya sendiri.
- Permintaan user: commit dan PR ke `main` (tab binder belum diputuskan, dibiarkan). `main` digabung ke branch (#43, pembacaan meja kedua K11.1 di HP): konflik hanya di log ini, kedua entri disimpan (#43 lebih dulu). Stop dihitung dari `SEG`, jadi K12 sampai K16 ikut bergeser; dua stop HP baru di pembacaan meja kedua, di titik yang sama dengan `AGAIN.first`/`AGAIN.second` di `desks.ts` (Sinta/Bayu akhir dolly, Nadia/Fajar tengah tahan): portrait 30 stop, landscape tetap 19.
- Belum: tes HP fisik (scroll dari kode dan address bar Chrome Android, rasa kecepatan), keputusan user soal tab binder, stop PC yang tidak diukur dengan jam palsu selain rumus (timeline sama).

### 2026-11-20 (Solusi detail Order Grup: plan OG5 motion graphic)

- Permintaan user: bagian cerita 3D Order Grup diubah jadi motion graphic dengan warna pastel yang sama dengan 3D.
- Keputusan user: `gsap` 3.15.1 + ScrollTrigger tanpa Lenis; gaya UI saja (chat, balok data, tabel, HP); scrub mengikuti scroll; layout panggung sticky + rel + kartu tetap; latar meredup ke malam di Rekap; lima area klik dibuang; `site/world/cerita/` dihapus.
- Riset: GSAP gratis komersial (lisensi "no charge", bukan MIT), 3.15.1 rilis stabil terbaru (4 Nov 2026); CSS scroll-driven animation sudah Baseline (Firefox 159) tapi tidak dipilih.
- Plan ditulis di `docs/plans/solusi/PLAN-ORDER-GRUP.md` bagian 8 (palet dari VISUAL 2.1–2.4, 9 adegan, perubahan file, cek).
- Belum: persetujuan plan dan implementasi. Tidak ada kode, dependensi, commit atau push yang berubah.

### 2026-11-20 (Solusi detail Order Grup: OG5 motion graphic diimplementasi)

- User menyetujui plan OG5 ("Setuju, mulai"). Cerita 3D Order Grup diganti motion graphic pastel berbasis HTML + GSAP 3.15.1 (dipasang versi persis; dicatat di aturan 8 `CLAUDE.md`). ScrollTrigger dan Lenis tidak dipakai.
- Baru: `site/components/solusi/detail/Panggung.tsx`, `ceritaFilm.ts`, `tools/solusi/og5-qa.mjs`. Diubah: `CeritaScroll.tsx`, `SolutionDetail.tsx`, `detail.css`, `content/solusi/cerita/{schema,order-grup}.ts` (`stage` ID/EN menggantikan `areas`/`world`), `detail-copy.ts`, `tools/solusi/logic.test.mjs`, `site/package.json`/lock. Dihapus: `site/world/cerita/`.
- Di luar plan: label adegan aktif di panggung dihapus; panggung sticky HP/tablet tegak 55svh → 62svh agar teks terbaca.
- Dicek: `og5-qa.mjs` 87/87 di dev dan build produksi (4 viewport, maju/mundur, malam, reduced motion, GSAP diblokir, EN); chunk cerita 75,7 KB (28,8 KB gzip) vs 3D 159 KB; typecheck, ESLint, Prettier, `logic.test.mjs`, `next build` lulus. Build masih menampilkan peringatan kerentanan Next.js yang sudah ada (lulus setelah diulang). Screenshot hanya di chat.
- Belum: tes HP Android user, review user. Tidak ada commit/push.
- Lanjutan 20 Nov: atas permintaan user, `main` ditarik ke `992e2fb` (#38, #33, #42, #43, #44; fast-forward). Hanya `PLAN.md` bentrok (kedua sisi menambah log); entri upstream dan OG5 disimpan semua, tanpa baris lokal yang hilang. Build produksi ulang lulus; server 3300 jalan. `og5-qa.mjs` sekarang menunggu GSAP termuat sebelum cek pertama (dua kali gagal di cek desktop adegan 1 karena mengukur sebelum film siap, halaman sendiri benar); 3 kali berturut-turut 87/87.
- Lanjutan 20 Nov: user menilai motion graphic OG5 jelek (desktop banyak ruang kosong tapi terlalu banyak teks, kesan mockup UI, gerak terputus). Audit dengan skill `design-taste-frontend`; user memilih arah "satu order berjalan", panggung desktop besar, copy kartu tetap, dan detail Solusi masuk sitemap. Cek SEO: semua copy cerita, FAQ JSON-LD dan canonical ada di HTML server; 12 halaman detail belum ada di `sitemap.xml`. Rencana OG5b di `PLAN-ORDER-GRUP.md` 8.7, belum diimplementasi.

### 2026-11-20 (Solusi detail Order Grup: OG5b "satu order berjalan")

- User menyetujui rencana OG5b. Diubah: `Panggung.tsx`, `ceritaFilm.ts`, gaya `og-*` di `detail.css`, `CeritaScroll.tsx` (skala maksimum 1,5, tanpa grid dekorasi), `SolutionDetail.tsx`, `detail-copy.ts`, `content/solusi/cerita/{schema,order-grup}.ts` (teks panggung dipangkas ID/EN), `app/sitemap.ts` + `solutionUrl` di `lib/seo.ts` (24 URL detail dengan hreflang dan `lastModified`), `tools/solusi/{og5-qa,logic.test}.mjs`.
- Dicek: `og5-qa.mjs` 87/87 di build produksi (4 viewport, maju/mundur, malam, reduced motion, GSAP diblokir, EN); sitemap berisi 24 URL detail; typecheck, ESLint, Prettier, `logic.test.mjs` 13/13, `next build` (lulus setelah diulang, peringatan Next.js yang sama). Cek visual menemukan dan memperbaiki posisi bubble balasan/kurir, kolom barang terpotong dan celah stabilo. Screenshot hanya di chat.
- Belum: tes HP Android user, review user. Tidak ada commit/push.
- Lanjutan 20 Nov: user menilai motion Tonton di artifact Carousel Konten (skill `n8n-portfolio-prototype`) sudah bagus dan bertanya soal SEO. Keputusan: gaya Tonton dipakai untuk Order Grup dulu, panggung pastel terang, tanpa tab, isi kanvas OG5b tetap, intro dipertahankan tanpa kotak putih. Rencana OG5c di `PLAN-ORDER-GRUP.md` 8.8, belum diimplementasi.

### 2026-11-20 (Solusi detail Order Grup: OG5c bingkai Tonton pastel)

- User menyetujui OG5c. Diubah: `CeritaScroll.tsx` (reel sticky 11 layar, caption adegan di panggung, tombol sebelumnya/berikutnya, rel workflow 6 node dengan paket, progress bar), `ceritaFilm.ts` (`seek(t, scene)`), `ceritaTiming.ts` baru (timing adegan bersama), gaya `story-*` di `detail.css` (pastel, malam terang, layout HP bertumpuk; kartu dan rel titik lama dihapus, intro tanpa kotak putih), `detail-copy.ts` + `SolutionDetail.tsx` (label tombol ID/EN), `tools/solusi/og5-qa.mjs` (scroll berdasarkan waktu, cek caption dan node, viewport 1897×940, cek tombol/node).
- Dicek: `og5-qa.mjs` 106/106 di build produksi; typecheck, ESLint, Prettier, `logic.test.mjs` 13/13, `next build` (lulus setelah diulang). Frame desktop, HP dan 1897 px dicek visual; screenshot hanya di chat. Copy kartu tidak berubah; caption tetap `h3` + `p` di HTML server.
- Belum: tes HP Android user, review user, Carousel Konten dengan pola yang sama. Tidak ada commit/push.
- Lanjutan 20 Nov: pertanyaan solusi tidak lagi diulang sebagai judul bagian. Pertanyaan + jawaban tetap di kotak hero; judul bagian cerita jadi `h2` "Cara kerjanya"/"How it works" dan judul daftar langkah di 11 detail lain jadi "Langkah kerja"/"Workflow steps" (label yang sudah ada, eyebrow di atasnya dibuang). File: `CeritaScroll.tsx`, `SolutionDetail.tsx`. Dicek: HTML server order-grup/booking-jasa/EN, `og5-qa.mjs` 106/106, typecheck, ESLint, Prettier, `next build`. Tidak ada commit/push.
- Lanjutan 20 Nov: skill lokal `n8n-portfolio-prototype` (di `~/.claude/skills`, di luar repo) diperbarui mengikuti preferensi Order Grup: panggung Tonton pastel dengan varian malam, Baca selalu di bawah Tonton (tanpa tab Tonton/Baca dan tanpa `hidden`), paragraf caption tetap tampil di HP, tanpa Lenis, `gsap` 3.15.1 dari cdnjs, aksen cyan diganti ungu; aturan kanvas baru di `scene-kit.md` §0 (satu objek berjalan, tanpa kerangka mockup, teks kanvas 15-19 px, bubble ≤ 5 kata) dan rujukan ke pola port di situs (`CeritaScroll.tsx`, `ceritaTiming.ts`, `Panggung.tsx`, `ceritaFilm.ts`, `og5-qa.mjs`). Contoh Carousel dan Order Grup dirakit ulang dan dicek di Playwright (desktop dan HP: latar pastel, malam di Rekap, caption HP tampil, Baca terlihat, "Baca detail" turun ke Baca, console bersih). Cadangan skill lama di scratchpad sesi. Atas permintaan user, pekerjaan Solusi Order Grup 20 Nov di-commit dan di-push ke `main`; `.claude/launch.json`, `site/AGENTS.md`, `tools/hash_*.png` dan entri `PLAN.md` lama yang belum di-commit tidak ikut.

### 2026-11-21 (Solusi detail Booking Jasa: BJ1 cerita Tonton dari workflow nyata)

- Permintaan user: lengkapi detail `booking-jasa` mengacu ke workflow n8n klien jasa kebersihan di instance `n8n-kreatekno`, nama klien dan detail sensitif disembunyikan. Workflow hanya dibaca (tidak dijalankan atau diubah). Plan, temuan dan keputusan di `docs/plans/solusi/PLAN-BOOKING-JASA.md` bagian 7.
- Temuan: workflow tidak memakai Google Calendar (booking di tabel data, disalin ke tabel jadwal Sheets, dilaporkan ke grup tim); aturan jadwal dicek di kode (H-1, jam kerja sesuai durasi, bentrok); pindah jadwal/batal lewat tombol Ya/Tidak tim.
- Keputusan user: copy ikut workflow (tanpa kalender, apps WhatsApp + Sheets), klien tanpa daerah, adegan malam di Langkah 1, lengkapi `painsLead`/`built`/kutipan contoh/EN.
- Baru: `content/solusi/cerita/booking-jasa.ts`, `components/solusi/detail/PanggungBooking.tsx`, `ceritaFilmBooking.ts`, gaya `bj-*` di `detail.css`, `tools/solusi/bj1-qa.mjs`. Diubah: `ceritaTiming.ts` (`makeTiming`), `CeritaScroll.tsx` (konfigurasi per slug), `cerita/{schema,index}.ts`, `SolutionDetail.tsx`, `items/booking-jasa.ts`, `catalog.ts`, `tools/solusi/logic.test.mjs` (booking-jasa keluar dari tes kesamaan sumber v1; tes cerita dan anonimitas baru).
- Dicek: `bj1-qa.mjs` 106/106 di dev (5 viewport maju/mundur, malam, node dan tombol, reduced motion, GSAP diblokir, EN); frame desktop dan HP dicek visual (screenshot hanya di chat); Baca HP tanpa scroll samping; HTML server berisi 11 `h3`, canonical ID/EN, tanpa nama klien; typecheck, ESLint, Prettier, `logic.test.mjs` 14/14.
- Build produksi (`next build` lulus setelah diulang; peringatan kerentanan Next.js yang sama, upgrade tidak dijalankan): `bj1-qa.mjs` 106/106 dan `og5-qa.mjs` 106/106 (Order Grup tanpa regresi). Error console hanya dari tes GSAP diblokir dan `/_vercel/insights/script.js` 404 di lokal.
- Catatan: testimoni Home dan plakat/logo "Trusted by" sudah menyebut nama klien ini (konten lama, tidak diubah).
- Belum: tes HP Android user, review user. Tidak ada commit/push.

### 2026-11-21 (rencana RT1: "Solusi terkait" jadi rak di semua detail Solusi)

- Permintaan user setelah BJ1 di-commit (`cefbd52`, di-push ke `main`): ganti "Solusi terkait" di setiap halaman detail dengan satu rak seperti etalase, kotak berwarna tim.
- Keputusan user: HTML/CSS saja (tanpa 3D), isi hanya solusi terkait, judul tetap dan papan rak tanpa nama tim. Rencana di `docs/plans/solusi/PLAN-DETAIL.md` bagian 10 (ekstrak `RakBox` dari `Etalase.tsx`, komponen `RakTerkait`, gaya `.etalase-mini`, QA).
- Belum: persetujuan plan dan implementasi. Tidak ada kode yang berubah, tidak ada commit/push.

### 2026-11-21 (RT1: "Solusi terkait" jadi rak etalase di semua detail Solusi)

- User menyetujui rencana RT1 ("setuju mulai, buat semirip mungkin dengan etalase 3D world"). Rak HTML/CSS satu baris, kotak berwarna tim, papan "Sering dipakai bersama"; isi tetap 2 solusi terkait. Rincian di `docs/plans/solusi/PLAN-DETAIL.md` bagian 10.
- Baru: `components/solusi/RakBox.tsx`, `components/solusi/detail/RakTerkait.tsx`, gaya `.etalase.is-mini` di `detail.css`, `tools/solusi/rt1-qa.mjs`. Diubah: `Etalase.tsx` (pakai `RakBox`, markup sama), `SolutionDetail.tsx`, `detail-copy.ts`.
- Kemiripan: warna lampu, muka atas, punggung, tepi, panel, papan dan bayangan kontak diukur dari render 3D etalase 1440 px; sampel piksel kotak depan selisih ≤ 2/255, papan sama persis.
- Dicek di build produksi: `rt1-qa.mjs` 31/31 (12 detail × ID/EN: kotak = `related()`, warna tim, tautan, papan; 4 viewport tanpa scroll samping; klik ke detail dan Back; axe rak), `etalase-qa.mjs` 114/114 (etalase 3D tidak regresi), `bj1-qa.mjs` 106/106, `og5-qa.mjs` 106/106 (error console hanya 404 analytics Vercel lokal dan GSAP yang sengaja diblokir); typecheck, ESLint, Prettier, `logic.test.mjs` 14/14, `next build`. Frame desktop dan HP dicek visual, screenshot hanya di chat.
- Belum: tes HP Android user, review user. Tidak ada commit/push.

### 2026-11-21 (Solusi detail Riset Konten: RK1 cerita Tonton dari rancangan workflow)

- Permintaan user: cari halaman Solusi lain yang punya workflow di instance `n8n-kreatekno`, lalu buat cerita untuk `riset-konten`. Workflow hanya dibaca, tidak dijalankan atau diubah. Hasil pencocokan: riset-konten, carousel-konten, berkas-dokumen dan followup-prospek punya workflow; 5 halaman lain belum. Plan, temuan dan keputusan di `docs/plans/solusi/PLAN-RISET-KONTEN.md` bagian 7.
- Temuan: workflow riset (22 node) dan persetujuan (5 node) nonaktif dan belum pernah dijalankan; beberapa node masih kosong; ritmenya dua sesi sehari dengan topik bergilir (bukan mingguan); yang dibaca Threads (bukan Instagram); tombol persetujuan belum tersambung ke notifikasi. Temuan sampingan: satu workflow lain (CurateBot WF3, nonaktif) menulis secret Cloudflare Access dan Bearer token langsung di header, sudah dilaporkan ke user.
- Keputusan user: status `ide` dan klien "(contoh)"; copy ikut workflow; tambah aplikasi `threads`; contoh kanvas topik "Cashflow usaha".
- Baru: `content/solusi/cerita/riset-konten.ts`, `components/solusi/detail/PanggungRiset.tsx`, `ceritaFilmRiset.ts`, gaya `rk-*` di `detail.css`, `tools/solusi/rk1-qa.mjs`. Diubah: `cerita/{schema,index}.ts`, `ceritaTiming.ts`, `CeritaScroll.tsx`, `SolutionDetail.tsx`, `RakBox.tsx`, `items/riset-konten.ts`, `catalog.ts`, `schema.ts`, `taksonomi.ts`, `tools/solusi/logic.test.mjs` (tes RK1, jumlah "Sudah berjalan" 3), `tools/solusi/etalase-qa.mjs` (9 "Siap dibuat").
- Dicek di build produksi (`next build` lulus setelah diulang; peringatan kerentanan Next.js yang sama, upgrade tidak dijalankan): `rk1-qa.mjs` 106/106 (5 viewport maju/mundur, malam, urutan post, tanpa tumpang tindih, node dan tombol, reduced motion, GSAP diblokir, EN), `bj1-qa.mjs` 106/106, `og5-qa.mjs` 106/106, `rt1-qa.mjs` 31/31, `etalase-qa.mjs` 114/114 (error console hanya GSAP yang sengaja diblokir dan 404 analytics Vercel lokal); HTML server berisi 11 `h3` dan canonical; typecheck, ESLint, `logic.test.mjs` 15/15; Prettier bersih untuk file yang diubah (peringatan lama di `world/`). Frame desktop/HP, EN, tanpa GSAP, bagian Aplikasi dan kutipan dicek visual, screenshot hanya di chat. Perbaikan dari cek visual: kartu post 108 px.
- Belum: tes HP Android user, review user. Tidak ada commit/push.

### 2026-11-21 (Solusi detail dari workflow klien agen perjalanan: investigasi, belum dibangun)

- Permintaan user: halaman detail Solusi dari workflow klien agen perjalanan di instance `n8n-kreatekno` (skill `n8n-portfolio-prototype`). Workflow hanya dibaca, tidak dijalankan atau diubah.
- Isi folder klien: workflow utama (335 node, aktif, pemicu Telegram), sub-workflow potong gambar visa (14 node, aktif) dan workflow error.
- Temuan: workflow utama membuat dokumen pendukung pengajuan visa dari template (tiket pesawat dan booking hotel dengan nomor booking acak, rekening koran bank dengan nomor rekening dan saldo acak atas nama pemohon, surat sponsor). Ini tidak dijadikan halaman portofolio. Sub-workflow potong visa (PDF e-visa jadi PNG, bagian visa dipotong, dikirim balik ke grup) layak dipakai. Temuan keamanan: sub-workflow itu membagikan PDF e-visa di Drive sebagai "siapa saja dengan link, bisa edit" sebelum dihapus.
- Belum: keputusan user apakah halaman dibuat hanya dari alur potong visa; tidak ada kode yang berubah, tidak ada commit/push.
- Lanjutan 21 Nov: user membatalkan halaman dari workflow agen perjalanan. Instance `n8n-mcp` dicek (83 workflow, hanya dibaca). Cocok dengan halaman Solusi: `cs-klinik` (agen CS WhatsApp dengan cek dan booking jadwal kalender, cek harga di Sheets, simpan leads; dan agen CS lembaga kursus dengan basis pengetahuan, jadwal kelas, handoff ke manusia), `asisten-sop` (agen SOP: dokumen Drive jadi basis pengetahuan, tanya lewat Telegram, log di Sheets), `followup-prospek` (leads di Sheets yang lewat 3 hari di-follow-up AI lewat WhatsApp), `carousel-konten` (topik jadi gambar + caption, posting carousel Threads di sub-workflow), `order-grup` (logger order WAHA → Sheets + sapu order basi tiap jam, halaman sudah ada). Tanpa workflow: `pengingat-tagihan`, `rekap-penjualan`, `stok-menipis`, `ulasan-pelanggan`. Calon solusi baru di luar katalog: komentar Instagram dibalas DM sesuai kata kunci, absensi dari foto lewat OCR ke Sheets. Belum: pilihan user.

### 2026-11-21 (Solusi detail CS Klinik: CK1 cerita Tonton dari workflow nyata)

- Permintaan user: buat cerita detail `cs-klinik` dari workflow agen CS di instance `n8n-mcp` (hanya dibaca). Plan, temuan dan keputusan di `docs/plans/solusi/PLAN-CS-KLINIK.md` bagian 7.
- Temuan: workflow aslinya booking konsultasi untuk usaha lain (bukan klinik), masih mode uji satu nomor, memakai tabel harga dan tabel leads selain kalender; aturan pertanyaan medis tidak ada dan langkah "AI berhenti saat admin membalas" masih TODO.
- Keputusan user: pertanyaan medis ke staf dijadikan adegan Tonton bertanda rancangan (10 adegan, rel 7 node); contoh klinik gigi (scaling, Rp350.000, 19.00 terisi, alternatif 18.00/19.30/20.00); malam di Langkah 1; status tetap `ide`, apps + Sheets.
- Baru: `content/solusi/cerita/cs-klinik.ts`, `components/solusi/detail/PanggungKlinik.tsx`, `ceritaFilmKlinik.ts`, gaya `ck-*` di `detail.css`, `tools/solusi/ck1-qa.mjs`. Diubah: `cerita/{schema,index}.ts`, `ceritaTiming.ts` (jumlah node rel per cerita), `CeritaScroll.tsx` (panjang reel dan jumlah node per cerita), `detail.css` (paket rel `--gaps`), `SolutionDetail.tsx` (ikon kalender), `items/cs-klinik.ts`, `catalog.ts`, `tools/solusi/logic.test.mjs`.
- Dicek di build produksi: `ck1-qa.mjs` 114/114 (dua kali), `rk1`/`bj1`/`og5` 106/106, `rt1` 31/31, `etalase` 114/114; typecheck, ESLint, Prettier, `logic.test.mjs` 16/16, `next build`. Frame desktop/HP dan Baca HP dicek visual (screenshot hanya di chat); dua perbaikan dari cek visual (cincin di slot terisi, gaya pilihan Booking Jasa di slot 19.30).
- User menyatakan sudah sesuai dan meminta commit: di-commit ke `main` tanpa push. Belum: review tim.

### 2026-11-22 (Solusi detail Follow-up Prospek: FP1 cerita Tonton dari workflow nyata)

- Dibaca (hanya baca) workflow "The Sales Rep" di `n8n-mcp` (7 node, nonaktif): jadwal 10.00 → tabel pipeline → saring Pending → agen AI menulis satu pesan pendek dari ringkasan chat terakhir → kirim WhatsApp.
- Temuan: batas 3 hari belum terpasang (kondisi minus 0 hari), penerima masih satu nomor uji, tabel tidak diperbarui setelah kirim, prospek tidak masuk otomatis. Aturan WhatsApp Business: di luar jendela 24 jam hanya template yang disetujui.
- Keputusan user: pesan AI dikirim sebagai draf ke tim marketing (tim mengirim dari nomornya sendiri); tandai prospek yang sudah disapa sebagai adegan rancangan; contoh rumah tipe 45, diskusi dengan istri. Cerita 9 adegan, rel 6 node (satu adegan per node). Plan dan hasil di `docs/plans/solusi/PLAN-FOLLOWUP-PROSPEK.md` bagian 7.
- Baru: `content/solusi/cerita/followup-prospek.ts`, `components/solusi/detail/PanggungProspek.tsx`, `ceritaFilmProspek.ts`, gaya `fp-*` di `detail.css`, `tools/solusi/fp1-qa.mjs`. Diubah: `cerita/schema.ts`, `cerita/index.ts`, `ceritaTiming.ts`, `CeritaScroll.tsx`, `items/followup-prospek.ts` (copy ID/EN baru, status tetap `ide`, angka contoh), `catalog.ts`, `logic.test.mjs`.
- Dicek: `fp1-qa.mjs` 107/107 di dev dan build produksi; regresi build produksi: `ck1-qa.mjs` 114/114, `rk1`/`bj1`/`og5` 106/106, `rt1` 31/31, `etalase` 114/114 (error console hanya GSAP yang sengaja diblokir dan 404 analytics Vercel lokal); HTML server 11 `h3` (9 caption + 2 kecocokan), canonical ID/EN, tanpa nomor, prompt, nama model, em dash; typecheck, ESLint, Prettier, `logic.test.mjs` 17/17, `next build` (peringatan keamanan Next.js yang sama, upgrade tidak dijalankan). Screenshot hanya di chat.
- User menyatakan sudah sesuai dan meminta commit: di-commit ke `main` tanpa push. Belum: tes HP Android user, review tim.

### 2026-11-22 (tahap 14 riset dan plan: Kebijakan Privasi, Tentang, Artikel)

- Permintaan user: rencanakan halaman Artikel lengkap, Tentang lengkap (acuan kreatekno.com/about) dan Kebijakan Privasi.
- Dicek: ketiga route ID/EN masih `PagePlaceholder`, meta sudah ada; rak Home K7 punya 5 judul artikel; situs tanpa cookie dan tanpa storage browser, pelacakan hanya `@vercel/analytics`; kreatekno.com/about dibaca (tim Heru, Wildan, Andi, berdiri 2025, visi, tanpa alamat/peta/privasi).
- Riset: UU PDP 27/2022 dan PP 33/2026 (ditetapkan 16 Jul 2026, transisi 6 bulan, lembaga PDP belum terbentuk per Okt 2026; isi PP dicek ke JDIH di awal 14A); Vercel Web Analytics tanpa cookie; `@next/mdx` tanpa frontmatter YAML (pakai `export const meta` + zod); properti Article structured data.
- Jawaban user: MDX resmi Next (3 paket disetujui, `@next/mdx` dipasang 16.4.3), 5 artikel rak Home, penulis "Tim Kreatekno", editorial Maglr + sampul `RackArt`, tim Founder/Co-founder dengan potret tokoh vinyl, kantor tanpa embed peta, Privasi mencakup situs + chat + data klien, sapaan "kamu", #KaryawanAI tidak disebut, alamat dan email privasi placeholder lewat env, urutan Privasi → Tentang → Artikel.
- Plan ditulis di "Plan tahap 14" (bagian 5); status tahap 14 jadi 🟡; pertanyaan terbuka tahap 14 ditambah di bagian 7.
- Belum: persetujuan plan dan implementasi. Tidak ada kode, dependensi, commit atau push yang berubah.

### 2026-11-22 (tahap 14A: Kebijakan Privasi)

- User menyetujui plan tahap 14 ("Mulai kerjakan").
- Riset: pasal UU PDP yang dikutip dicek langsung dari salinan BPK (`peraturan.bpk.go.id`, LN 2022/196): hak Pasal 5–13, permohonan tercatat Pasal 14, dasar pemrosesan Pasal 20, informasi wajib Pasal 21, anak Pasal 25, batas 3 x 24 jam Pasal 30/32/40/41, kebocoran Pasal 46, transfer Pasal 56. Salinan resmi PP 33/2026 belum terbaca (JDIH tidak bisa dicari lewat fetch, peraturan.go.id 404; sumber sekunder beda satu hari soal tanggal), jadi draf hanya menulis "peraturan pelaksananya" tanpa nomor pasal PP.
- Dipasang (versi persis, disetujui 22 Nov, dicatat di aturan 8 `CLAUDE.md`): `@next/mdx` 16.4.3, `@mdx-js/loader` 3.1.1, `@mdx-js/react` 3.1.1, `@types/mdx` 2.0.14. `npm audit` tidak menambah temuan (8 temuan moderat lama semuanya dari `next` 16.4.3).
- Baru: `mdx-components.tsx` (h2 dengan id, tautan luar `noopener`, komponen global), `components/mdx/{Prose,Callout,Contact}.tsx` + `prose.css`, `content/legal/{schema,index}.ts`, `content/legal/id/kebijakan-privasi.mdx`, `content/legal/en/privacy-policy.mdx`, `components/legal/{LegalPage,TocSpy}.tsx` + `legal.css`, `lib/slug.ts`, `tools/legal/privasi-qa.mjs`. Diubah: `next.config.ts` (`createMDX`), `lib/site.ts` + `.env.example` (`NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_MAPS_URL`, `NEXT_PUBLIC_PRIVACY_EMAIL`), `lib/seo.ts` (`breadcrumbJsonLd`, `webPageJsonLd`), `messages/{id,en}.json` (kunci `legal`), halaman `kebijakan-privasi`, `app/sitemap.ts`, `i18n/routing.ts`.
- Halaman: hero dengan jejak halaman, H1, lead, tanggal berlaku/diperbarui, catatan draf, kartu navy "Ringkasnya" (4 poin); isi 14 bagian ID/EN dengan "kamu"; daftar isi sticky di desktop (bagian aktif ditandai) dan `<details>` di HP/tablet; JSON-LD `WebPage` + `BreadcrumbList`. Status `draft` → `noindex, follow` dan tidak masuk sitemap sampai diubah ke `final`. Alamat dan email privasi tampil "menyusul" sampai env diisi.
- Temuan saat tes: next-intl memasang cookie sesi `NEXT_LOCALE` di halaman ID dan saat pindah bahasa, padahal cookie itu tidak pernah dibaca karena `localeDetection: false`. Dimatikan dengan `localeCookie: false` supaya klaim "tanpa cookie" benar; pindah bahasa tetap bekerja.
- Dicek: `privasi-qa.mjs` 160/160 di dev dan build produksi (port 3200): 360, 375, 768, 1280, 1440 × ID/EN, satu H1, tanpa scroll samping, daftar isi = 14 heading dan lompatan mendarat di bawah header, `noindex`, canonical + hreflang, JSON-LD, tanpa em dash, tanpa cookie dan storage (juga setelah pindah bahasa), axe `main` + footer tanpa pelanggaran serius, console bersih. Seluruh situs (Home ID/EN, Solusi ID/EN, detail Order Grup, Artikel, Tentang) tanpa cookie dan storage. Sitemap 32 URL tanpa halaman privasi. Typecheck, ESLint, Prettier, `next build` (lulus setelah diulang; peringatan keamanan Next.js 16.4.3 yang sama, upgrade tidak dijalankan). Dua perbaikan dari cek visual: lebar baris teks dibatasi `min(68ch, 42rem)`, gaya "menyusul" tanpa latar. Screenshot hanya di chat.
- Temuan lama (bukan dari perubahan ini): axe `label-content-name-mismatch` di tombol ID/EN header (teks "ID"/"EN", label "Bahasa Indonesia"/"English").
- Perlu dikonfirmasi tim sebelum `status: "final"`: lama simpan chat (draf: 2 tahun), dokumen klien (umumnya 10 tahun), klaim keamanan (verifikasi dua langkah di akun kerja), pesan lanjutan konsultasi, penyebutan nama Meta dan Vercel di bagian pihak lain, email privasi dan alamat. Sebaiknya juga dibaca konsultan hukum.
- Belum: review user, tes HP fisik, 14B Tentang, 14C Artikel. Tidak ada commit/push.

### 2026-11-22 (tahap 14B: Tentang)

- User melanjutkan ke 14B ("Lanjutkan") setelah 14A.
- Potret tim: lab tokoh (`world/cast/lab.ts`, hanya dev lewat `?lab`) mendapat `&view=portrait` (¾, kepala sampai pinggang, latar transparan). `tools/render/team.mjs` baru merender Heru, Wildan, Andi dan menulis `site/public/team/{heru,wildan,andi}.webp` (1280×1600 dengan alpha, 41–44 KB). Render dari scene sendiri, bukan gambar referensi tim.
- Baru: `components/about/AboutPage.tsx` + `about.css`, `lib/clients.ts` (daftar 13 logo dipindah dari `Plaque.tsx`, isi dan urutan sama), `aboutPageJsonLd` di `lib/seo.ts`, `tools/legal/tentang-qa.mjs`. Diubah: halaman `tentang`, `messages/{id,en}.json` (`pages.about`), `components/home/props/Plaque.tsx` (impor `CLIENTS`).
- Isi halaman (ID/EN, "kamu", copy draf Claude dari kreatekno.com/about dan `SITE-BRIEF`): hero (kicker "Kami yang di balik layar", H1, lead, 4 fakta plakat Home, Konsultasi gratis + Ketemu langsung, still fasad K5a.6; HP memakai still 9:16 dipotong 4:5); Cerita kami (berdiri 2025, "Lho, kok bisa sih?"); Tim kami (Heru Founder, Wildan dan Andi Co-founder, bio dua kalimat, potret vinyl; HP dan tablet kecil kartu baris, 3 kolom mulai 768 px); Yang kami percaya (navy, 4 nilai); Cara kerja (4 langkah dari copy Home `home.journey`); Trusted By (13 logo + nama, Official Partner Odoo); Kantor (alamat "menyusul", "Link peta menyusul" sampai `NEXT_PUBLIC_MAPS_URL` diisi, Ketemu langsung) dan CTA navy (Konsultasi gratis + Lihat solusi). Tanpa embed peta. Animasi muncul saat scroll hanya dengan CSS `animation-timeline: view()` dan tidak aktif di reduced motion.
- JSON-LD `AboutPage` (mainEntity Organization, `foundingDate` 2025, 3 founder) + `BreadcrumbList`.
- Dicek: `tentang-qa.mjs` 168/168 di dev dan build produksi (port 3200): 360, 375, 768, 1280, 1440 × ID/EN, satu H1, 7 H2, tanpa scroll samping, canonical + hreflang, JSON-LD, potret dan 13 logo termuat dengan alt, tombol WhatsApp per bagian (`about-hero`, `about-office`, `about-cta`), tanpa em dash, tanpa cookie/storage, kartu tidak tersembunyi setelah scroll maupun di reduced motion, axe `main` + footer tanpa pelanggaran serius, pindah bahasa, console bersih; plakat Home tetap 13 logo dan menautkan `/tentang`. Regresi: `privasi-qa.mjs` 160/160, seluruh situs tanpa cookie. Typecheck, ESLint, Prettier, `next build` (lulus). Tiga perbaikan dari cek visual: kartu tim baris di HP (halaman 10.644 → 9.509 px), still hero HP 4:5, tim 3 kolom di tablet supaya Andi tidak sendirian. Screenshot hanya di chat; tangkapan penuh Playwright di 375 px berulang dari atas setelah ±8.200 px (batas alat, halaman dicek lewat viewport).
- Perlu dikonfirmasi tim: bio tiga orang (diringkas dari situs lama, tanpa nama platform), label Founder/Co-founder, apakah Instagram pribadi boleh ditautkan, alamat dan link Maps.
- Belum: review user, tes HP fisik, 14C Artikel. Tidak ada commit/push.

### 2026-11-22 (tahap 14C: Artikel)

- User melanjutkan ke 14C ("Lanjutkan") setelah 14B.
- Route `/artikel/[slug]` ↔ `/en/articles/[slug]` dengan slug per bahasa (`content/articles/slugs.ts`, kunci = buku rak Home: admin, service, team, promo, money). Slug bahasa lain di bawah bahasa ini 404.
- Konten: 10 file MDX (`content/articles/{id,en}/KEY.mdx`, ±650–900 kata ID), draf Claude dengan "kamu", tanpa em dash, tanpa nama platform di teks artikel, tanpa janji waktu. `meta` (judul sama dengan rak Home, ringkasan ≤ 170 karakter, tanggal, 1–3 Solusi terkait) divalidasi zod; slug Solusi dicek ke katalog saat build; waktu baca dihitung dari sumber MDX (200 kata/menit, 2–3 menit). Penulis "Tim Kreatekno".
- Baru: `content/articles/{slugs,schema,index}.ts`, `components/articles/{ArticlesPage,ArticlePage,ArticleCard,ArticleCover,ReadingProgress}.tsx` + `articles.css`, `components/mdx/Editorial.tsx` (`PullQuote`, `Band` pita warna penuh, `Cta` Konsultasi gratis dengan `data-src` `artikel-KEY`), `app/[locale]/(pages)/artikel/[slug]/{page,opengraph-image}.tsx`, `lib/og.ts` (fungsi font OG dipindah dari `app/[locale]/opengraph-image.tsx`), `tools/legal/artikel-qa.mjs`. Diubah: `i18n/routing.ts`, `lib/seo.ts` (`StaticPathname` mengecualikan semua `[slug]`, `articleUrl`, `articleMetadata`, `blogPostingJsonLd`), `app/sitemap.ts` (10 URL artikel dengan hreflang; total 42), `components/layout/LangSwitch.tsx` (artikel dikenali dari slug karena `usePathname` memberi path konkret saat prerender), `components/home/props/MagazineRack.tsx` (tiap buku ke artikelnya), `components/mdx/prose.css` (gaya tautan tidak mengenai `.btn`, daftar bernomor tampil), `components/legal/LegalPage.tsx` (tipe), `mdx-components.tsx`, `messages/{id,en}.json` (`pages.articles`).
- Halaman daftar: hero, artikel pertama lebar, 4 kartu, pita CTA navy; JSON-LD `CollectionPage` + `BreadcrumbList`. Filter kategori dari plan tidak dibuat: tiap artikel awal punya kategori sendiri, jadi filter hanya akan menampilkan satu artikel; ditambah kalau satu kategori punya ≥ 2 artikel.
- Halaman detail: bar progres baca, hero berwarna sampul buku rak (sampul = ilustrasi `RackArt` yang sama), drop cap, pull quote, pita warna penuh, callout, CTA, baris penulis, Solusi terkait (judul dan ringkasan dari katalog Solusi), "Baca juga" 2 artikel; JSON-LD `BlogPosting` (author Organization) + `BreadcrumbList`; gambar OG per artikel (judul, kategori, warna sampul). `image` tidak dimasukkan ke JSON-LD karena URL gambar OG memakai hash build.
- Dicek: `artikel-qa.mjs` 617/617 di build produksi (port 3200): daftar 5 viewport × ID/EN, tiap artikel di 375 dan 1440 (admin di 5 viewport) × ID/EN; satu H1, tanpa scroll samping, canonical + hreflang ke slug terjemahan, og:type article dan gambar OG `image/png`, JSON-LD, drop cap, pita selebar layar, progres baca 0 → 1, 2 Solusi terkait dan 2 artikel lain (semua 200), CTA per artikel, tanpa em dash dan nama platform di teks artikel, pindah bahasa ke slug terjemahan, slug bahasa lain 404, rak Home ID/EN menautkan tiap buku, sitemap, axe tanpa pelanggaran serius, tanpa cookie, console bersih. Regresi: `tentang-qa.mjs` 168/168, `privasi-qa.mjs` 160/160, seluruh situs tanpa cookie. Typecheck, ESLint, Prettier, `next build`. Perbaikan dari tes dan cek visual: teks tombol CTA di artikel tidak terbaca (warna tautan prosa), nomor daftar hilang, rumus progres baca, kartu "Baca juga" dan sampul hero HP diperkecil, pindah bahasa EN → ID tetap di slug EN.
- Temuan, tidak diubah: (1) ringkasan katalog Solusi yang tampil di "Solusi terkait" menyebut WhatsApp dan Google Sheets (copy Solusi lama); (2) og:image Home dan artikel ID memakai path `/id/...` yang dialihkan 307, artikel EN memakai path internal `/en/artikel/...` (keduanya tetap 200); (3) di detail Solusi EN, tombol EN menunjuk `/en/solusi/...` (perilaku lama LangSwitch untuk halaman dinamis); (4) di dev server muncul peringatan Next "URL data during prerendering" untuk `params` di `/artikel/[slug]` dan `/solusi/[slug]`, tidak muncul di build produksi.
- Belum: review user dan tim untuk isi 5 artikel ID/EN, tes HP fisik. Tidak ada commit/push.

### 2026-11-22 (perbaikan: world Home tidak siap setelah navigasi dari halaman lain)

- Laporan user (belum ada issue GitHub): dari Artikel/Tentang/Solusi, klik logo ke Home, world tidak pernah siap dan loader tidak muncul sampai reload manual.
- Reproduksi (build produksi port 3300, Playwright, `data-mode` di `#beranda`): Artikel 20 dtk → logo: `stills` dalam 500 ms, canvas tidak pernah dibuat, `html[data-booting]` tidak dipasang, loader tersembunyi. Artikel 3 dtk → logo: world live tapi tanpa loader dan scroll tidak dikunci. Home → Artikel → Home: state kunjungan lama (`mode="live"`, loader 100%) ikut kembali walau world sudah di-dispose.
- Penyebab: (1) batas boot `BOOT_LIMIT_MS - performance.now()` dihitung dari awal dokumen, jadi setelah > 15 dtk di halaman lain timer fallback langsung jatuh ke stills; (2) skrip inline `bootLock` tidak dijalankan React pada navigasi client-side, jadi tidak ada kunci scroll dan loader; (3) Next 16 (`cacheComponents`) menyimpan Home yang ditinggalkan lewat React Activity, efek jalan lagi saat kembali tapi state React kunjungan sebelumnya tetap.
- Perbaikan: skrip inline menandai `window.__takeInline`; kalau tidak ada (datang dari halaman lain), `HomeTake` memanggil `bootLock(BOOT_LIMIT_MS, from)` dari efeknya dan batas boot dihitung dari saat take dipasang (`bootLock` mendapat parameter `from`, default 0 sehingga load langsung tidak berubah). Cleanup efek mengembalikan `mode`, `live`, HUD dan bar loader ke awal. File: `components/home/{bootLock.ts,HomeStage.tsx,HomeTake.tsx}`.
- Dicek (build produksi, SwiftShader headless): Artikel→Home 3 dan 20 dtk (pc), Tentang→Home 20 dtk (hp), Solusi→Home 20 dtk (tablet 820×1180), Kebijakan Privasi→Home, Artikel→Home (hp), Home→Artikel/Tentang/Solusi→Home (pc/hp/tablet), `/en/articles`→`/en` (hp, pc): semua mengunci scroll dengan loader terlihat, lalu `live`, scroll jalan setelahnya, console tanpa error. Load langsung `/` tetap terkunci dari skrip inline lalu live. Typecheck, ESLint, Prettier lulus. Screenshot hanya di chat.
- Belum: tes HP fisik user, issue GitHub, commit/push.

### 2026-11-23 (riset template n8n.io untuk rak Solusi)
- Riset saja, tanpa perubahan kode. Katalog template n8n.io ditelusuri lewat `search_templates` (n8n-mcp, cermin katalog n8n.io) dengan kata kunci WhatsApp, invoice, inventory, review, expense, instagram, real estate, meeting, onboarding, resume, payment reminder.
- Hasil: referensi untuk 8 Solusi berstatus `ide` (mis. 3979 stok + persetujuan, 14313 pengingat tagihan bertahap, 4966 bot SOP dari Google Docs, 4028 carousel, 6679 laporan dari Sheets, 6112 agregasi ulasan) dan 5 kandidat Solusi baru: catat nota/pengeluaran lewat chat (5201, 4136, 4020), balas komentar IG + DM (5941, 3896), faktur pemasok ke Sheets dengan validasi (4247, 4452), layanan SDM lewat chat + saring CV (4975, 6680), onboarding klien baru (3958, 4448).
- Catatan: 6474 (booking + bayar Xendit) memakai community node GOWA dan template Rapiwa memakai API WhatsApp tidak resmi, jadi hanya referensi alur. Slug baru butuh perubahan `SlugSchema`, `catalog.ts` EN, item, dan pemetaan kartu.
- Belum: user memilih kandidat; belum dicek di situs n8n.io langsung (database template n8n-mcp bisa tertinggal beberapa minggu).

### 2026-11-23 (plan S8: Solusi dari template n8n.io)

- Permintaan user: pelajari semua workflow n8n.io yang diusulkan dan buat plan untuk menjadikannya halaman Solusi. Plan di `docs/plans/solusi/PLAN-KATALOG-N8N.md`; indeks di `PLAN-SOLUSI.md` (S8) dan baris tahap 12.
- Dipelajari: 30 template dari API publik n8n.io (diunduh ke scratchpad, diringkas per node, tidak diimpor atau dijalankan).
- Temuan: 5941 hanya membalas komentar walau deskripsinya menyebut DM; DM dari komentar lewat API resmi Meta dibatasi 1 pesan per komentar dalam 7 hari; WhatsApp Business melarang asisten AI serbaguna sejak 15 Jan 2026 (bot fungsi bisnis tetap boleh); jendela 24 jam berlaku untuk semua pesan terjadwal; UU PDP Pasal 10 untuk keputusan otomatis (saring CV dikeluarkan, cuti diputuskan atasan); template banyak memakai layanan di luar `apps` kita dan beberapa community node.
- Keputusan user: 5 slug baru (`catat-pengeluaran`, `balas-komentar`, `faktur-pemasok`, `layanan-sdm`, `onboarding-klien`) + cerita Tonton untuk 7 slug lama; workflow nyata jadi sumber utama untuk `asisten-sop`, `carousel-konten`, `berkas-dokumen`; Baca dulu untuk semua, lalu Tonton satu per tahap; label seperti FP1; IG = balasan publik + 1 DM; SDM = cuti + kebijakan tanpa saring CV; urutan Tonton 5 baru dulu.
- Belum: persetujuan plan, N0. Tidak ada kode yang berubah, tidak ada commit/push.

### 2026-11-23 (S8 N0: 5 Solusi baru dari template n8n.io, data dan etalase)

- User menyetujui plan S8 ("Setuju, mulai N0"). Rincian di `docs/plans/solusi/PLAN-KATALOG-N8N.md` bagian 9.
- Baru: 5 item `catat-pengeluaran`, `balas-komentar`, `faktur-pemasok`, `layanan-sdm`, `onboarding-klien` (status `ide`, copy katalog ID, ringkasan EN) dan 5 subplan. Diubah: `schema.ts`, `index.ts`, `catalog.ts`, `kartu.ts` (slug baru dipetakan ke 8 kartu yang ada), `logic.test.mjs`, `etalase-qa.mjs`, `PLAN-SOLUSI.md`.
- Dampak terlihat: etalase 17 kotak di 7 rak, rak teratas sekarang Marketing; Cari 3 halaman. Judul/hasil 3 slug baru dipendekkan karena terpotong di kotak.
- Dicek di build produksi (`next build` lulus setelah diulang; peringatan kerentanan Next.js yang sama, upgrade tidak dijalankan): `etalase-qa.mjs` 114/114 (satu run sebelumnya 113/114: cek reduced motion HP gagal karena jeda 250 ms, lulus saat diulang), `rt1-qa.mjs` 41/41 (17 detail × ID/EN), regresi cerita `og5` 106/106, `fp1` 107/107, `ck1` 114/114, `rk1` 106/106, `bj1` 106/106 (error console hanya 404 analytics Vercel lokal dan GSAP yang sengaja diblokir); `logic.test.mjs` 18/18; typecheck, Prettier; ESLint untuk `content/solusi`. Etalase ID/EN dan detail `catat-pengeluaran` dicek visual (screenshot hanya di chat).
- Belum: review user, N1a. Tidak ada commit/push.

### 2026-11-23 (S8 N1a: copy Baca ID/EN 5 Solusi baru)

- User menyetujui N0 ("Sesuai, mulai N1a"). Keputusan: klien contoh set A (kedai kopi, toko hijab online, toko bangunan, jaringan minimarket, agensi pemasaran digital); email sambutan onboarding berupa draf yang dicek staf. Rincian di `docs/plans/solusi/PLAN-KATALOG-N8N.md` bagian 10.
- Diubah: 5 item S8 (copy ID/EN lengkap seperti FP1), `catalog.ts`, `SolutionDetail.tsx` (ikon aplikasi mengikuti taksonomi; Instagram, Gmail dan Drive sebelumnya tampil sebagai ikon tabel), `logic.test.mjs`, `etalase-qa.mjs`, 5 subplan. Baru: `tools/solusi/s8-qa.mjs`. Judul `balas-komentar` tanpa janji waktu.
- Dicek di build produksi (`next build` lulus setelah diulang; peringatan kerentanan Next.js yang sama, upgrade tidak dijalankan): `s8-qa.mjs` 550/550, `rt1-qa.mjs` 41/41, `etalase-qa.mjs` 114/114, `logic.test.mjs` 18/18; typecheck, ESLint, Prettier. Ikon aplikasi di detail dan halaman `balas-komentar` desktop dicek visual (screenshot hanya di chat).
- **Belum lulus: QA cerita** `og5` 74–78/106, `bj1` 80/106, `rk1` 80/106, `ck1` 86/114, `fp1` 77/107; caption dan elemen panggung tertinggal satu adegan saat scroll. Bukan dari perubahan N1a: dengan `SolutionDetail.tsx` versi HEAD hasilnya sama (og5 75/106). Saat itu laptop memakai baterai (`BatteryStatus` 1) dengan beban CPU 50%, dan build 2,5× lebih lambat dari biasanya (10,6 dtk vs 4,0 dtk); di N0 kelima QA ini lulus penuh. Perlu diulang dengan charger terpasang.
- 24 Nov (charger terpasang): QA cerita diulang. Dengan CPU masih 29–56% (proses lain), og5 102/106 lalu 100/106, bj1 101/106, rk1 102/106, ck1 112/114, fp1 107/107; adegan yang gagal berpindah antar run, karena QA memberi jeda tetap 1,1 detik setelah scroll. Dengan CPU 11–15%: **og5 106/106, bj1 106/106, rk1 106/106, ck1 114/114**, fp1 107/107 (error console hanya GSAP yang sengaja diblokir dan 404 analytics lokal). Regresi cerita lulus; QA cerita perlu dijalankan saat mesin sepi.
- Belum: review user, N1b. Tidak ada commit/push.

### 2026-11-24 (S8 N1b: copy Baca ID/EN 7 Solusi lama dari workflow nyata dan template)

- User menyetujui N1a ("Sesuai, mulai N1b"). Workflow nyata dibaca (hanya baca): SOP di `n8n-mcp` (Telegram, jawab dari SOP dengan sumber), carousel di `n8n-kreatekno` dan `n8n-mcp` (bingkai brand, caption, status siap dicek), sub-workflow potong visa di `n8n-kreatekno` (tidak dipakai). Rincian di `docs/plans/solusi/PLAN-KATALOG-N8N.md` bagian 11.
- Keputusan user: `berkas-dokumen` dari template dan jadi `ide` (klien contoh kantor notaris), `asisten-sop` lewat Telegram, klien contoh set A, pengingat tagihan langsung ke pelanggan dengan template pesan yang disetujui.
- Diubah: 7 item (copy ID/EN lengkap), `schema.ts` dan `taksonomi.ts` (aplikasi `telegram`), `RakBox.tsx` dan `SolutionDetail.tsx` (ikon Telegram), `catalog.ts`, `logic.test.mjs`, `etalase-qa.mjs`, `s8-qa.mjs`, 7 subplan, `PLAN-SOLUSI.md`. Judul `carousel-konten` tanpa nama platform. "Sudah berjalan" tinggal 2.
- Temuan keamanan pada workflow klien agen perjalanan masih terbuka; rincian hanya di chat, tidak dicatat di repo publik.
- Dicek di build produksi (charger terpasang, CPU 5–27%): `s8-qa.mjs` 1320/1320 (12 slug × ID/EN × 5 viewport), `rt1-qa.mjs` 41/41, `etalase-qa.mjs` 114/114, cerita `og5` 106/106, `bj1` 106/106, `rk1` 106/106, `ck1` 114/114, `fp1` 107/107 (error console hanya GSAP yang sengaja diblokir dan 404 analytics lokal); `logic.test.mjs` 19/19; typecheck, ESLint, Prettier. Ikon Telegram di detail `asisten-sop` dicek visual (screenshot hanya di chat).
- Belum: review user, rencana tahap Tonton N2 (`catat-pengeluaran`). Tidak ada commit/push.


### 2026-11-24 (S8 N2: storyboard Tonton Catat Pengeluaran)

- User menyetujui N1b ("Sesuai, mulai N2"). Mesin cerita FP1/CK1 dipelajari (9 adegan, 6 node rel, panggung pastel, film GSAP). Riset awal tahap tanpa temuan baru.
- Keputusan user: data contoh set usulan (Rina, Cabang Sudirman, Toko Sumber Makmur, total Rp186.500, rekap Rp642.500), langkah "Dicek" menampilkan nota lolos dan nota buram yang diminta kirim ulang, langkah 1 menampilkan tiga ikon cara kirim.
- Draf rel (6 node) dan 9 adegan ditulis di `docs/plans/solusi/PLAN-CATAT-PENGELUARAN.md` bagian 4, beserta rencana file dan cek.
- Belum: review storyboard user, implementasi. Tidak ada kode yang berubah, tidak ada commit/push.

### 2026-11-24 (S8 N2: cerita Tonton Catat Pengeluaran diimplementasi)

- User menyetujui storyboard ("Sesuai, implementasi"). Cerita CP1 "satu nota berjalan": 9 adegan, rel 6 node, panggung siang. Rincian di `docs/plans/solusi/PLAN-CATAT-PENGELUARAN.md` bagian 4.5.
- Baru: `cerita/catat-pengeluaran.ts`, `PanggungNota.tsx`, `ceritaFilmNota.ts`, gaya `cp-*`, `tools/solusi/cp1-qa.mjs`. Diubah: `cerita/schema.ts` (`NotaCeritaSchema` dengan aturan silang angka), `cerita/index.ts`, `ceritaTiming.ts`, `CeritaScroll.tsx`, `logic.test.mjs`.
- Dicek di build produksi: `cp1-qa.mjs` 107/107, regresi cerita `og5`/`bj1`/`rk1` 106/106, `ck1` 114/114, `fp1` 107/107, `rt1` 41/41, `etalase` 114/114, `s8` 1320/1320; `logic.test.mjs` 20/20, typecheck, ESLint, Prettier. Satu perbaikan dari cek visual (thumbnail nota di chat). Bundle client tanpa zod.
- Belum: review user, tes HP Android, N3 (`balas-komentar`). Tidak ada commit/push.
- 24 Nov: atas permintaan user ("push dulu ke main") pekerjaan S8 N0–N2 di-commit ke `main` sebagai `42427ff` dan di-push (memicu deploy Vercel). Push pertama ditolak karena `origin/main` punya `adc4001` (perbaikan boot Home); commit S8 di-rebase di atasnya, konflik PLAN.md (dua entri log di akhir) diselesaikan dengan menyimpan keduanya. PLAN.md di-stage sebagai HEAD + entri S8 saja; perubahan lama yang belum di-commit (`.claude/launch.json`, format tabel dan entri log sesi sebelumnya di PLAN.md, `site/AGENTS.md`, `tools/hash_*.png`) tidak ikut. Nama workflow klien dan rincian temuan keamanan disamarkan di dokumen sebelum commit karena repo publik.

### 2026-11-24 (rencana: halaman depan Artikel jadi meja perpustakaan 3D dengan Andi)

- Permintaan user: halaman depan Artikel dijadikan 3D seperti halaman depan Solusi; meja penjaga perpustakaan dengan Andi sebagai pustakawan, etalase berisi buku-buku artikel.
- Dibaca: bagian PLAN.md yang relevan (keputusan, tahapan, tahap 14, log Solusi S3–S5b, Andi tahap 7, rak K7 #33), PLAN-SOLUSI.md 3–5, kode `world/solusi`, `sets/toko.ts`, `SolusiPage.tsx`, `Etalase.tsx`, `ArticlesPage.tsx`, `andi.png`. `/solusi` dan `/artikel` dibuka di dev server (screenshot hanya di chat).
- Riset: three.js tetap 0.186.1 (changelog r188+ tidak ditemukan, dicek ulang di P0); pola aksesibilitas kanvas = daftar HTML asli + lapisan 3D + versi tanpa 3D, sama dengan etalase Solusi; tidak perlu library baru.
- Keputusan user: kardigan pustakawan (rambut dan headphone tetap), buku sampul menghadap depan, satu mode Tanya pustakawan lewat kartu peminjaman (kata kunci + topik), set navy seperti toko, detail artikel tetap editorial, copy draf Claude direview.
- Plan di `docs/plans/artikel/PLAN-PUSTAKA.md` (P0–P5); baris tahap 16 ditambah.
- Belum: persetujuan plan, implementasi. Tidak ada kode, dependensi, commit atau push yang berubah.

### 2026-11-24 (Pustaka P0: audit rilis, baseline Solusi, batas modul bersama)

- User menyetujui plan Pustaka ("Setuju, mulai P0"). Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` bagian 6.
- Rilis: three r187 (30 Okt) mengubah PMREM dan scissor/viewport; wiki 187 → 188 menambah specular dari `HemisphereLight` pada `MeshStandardMaterial`, yang dipakai toko, jadi three tetap 0.186.1. Next.js 16.4.3 terkena advisory keamanan 3 Nov (perbaikan di 16.4.5); tidak diubah, diusulkan sebagai pekerjaan terpisah.
- Baru: `tools/pustaka/solusi-baseline.mjs` (record/compare angka dan piksel toko Solusi di 11 viewport, reduced motion). Dua rekaman identik; celah bibir 8,000 px di semua viewport. `etalase-qa.mjs` 114/114.
- Temuan: `s5-final.mjs` usang sejak S8 (mengharapkan 12 Solusi) dan `s4-final.mjs` gagal acak karena waktu tunggu di SwiftShader; halaman diprobe dan berperilaku benar. Skrip tidak diubah.
- Keputusan teknis: meja pustaka memakai komposisi dan kamera toko apa adanya; `kamera`, `rak`, `kotak` pindah ke `world/meja/` dengan opsi; pengendali tokoh ke `world/meja/tokoh.ts`. Pemindahan baru di P3/P4 dengan syarat baseline identik.
- Belum: review user, P1. Kode situs tidak berubah. Atas permintaan user ("commit dan push dulu p0 + Next.js upgrade ke main"), P0 di-commit ke `main` dan di-push bersama upgrade Next.js 16.4.5 (hanya file P0 dan entri log Pustaka; entri log lama yang belum di-commit tidak ikut).

### 2026-11-24 (upgrade keamanan Next.js 16.4.3 → 16.4.5)

- Alasan: rilis keamanan Next 3 Nov (16.4.5) memperbaiki 7 advisory moderat dengan rentang `<= 16.4.4`: GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-vvgp-ww4w-46vf, GHSA-rhh4-g77r-r9qj (cache `use cache`), GHSA-pc58-hwjq-p385 (self-hosted forwarding), GHSA-f3mh-rxg3-f5g2 (cookie Edge), GHSA-7qx7-33qx-rqx2 (SVG Image Optimization). Advisory September/Oktober (GHSA-h694-7cp9-m8p3 `< 16.3.8`, GHSA-vcvr-r3jv-pc5j `< 16.3.6`, dan yang `<= 16.4.0`) tidak mengenai 16.4.x terbaru. Tidak ada advisory untuk 16.4.5 per 24 Nov. 16.4.4 dan 16.4.6 hanya bug fix (16.4.6: kompresi otomatis respons route handler, GC Turbopack dev).
- Keputusan user: 16.4.5 (bukan 16.4.6). `next`, `@next/mdx`, `eslint-config-next` dipasang persis 16.4.5; lockfile hanya mengubah 13 paket `next`/`@next/*` 16.4.3 → 16.4.5. `next upgrade --agent=security` yang disarankan build tidak dijalankan. Aturan 8 `CLAUDE.md` diperbarui.
- `npm audit`: advisory `next` hilang (8 → 7 moderat). Sisa 7 adalah rantai `minimatch` (GHSA-g3hv-75wg-m249) lewat `typescript-eslint` di `eslint-config-next`, dev-only, di luar lingkup.
- Dicek (build produksi port 3100, worktree): `next build` lulus tanpa peringatan keamanan, tabel route identik dengan 16.4.3 (75 halaman statis/SSG/PPR); typecheck, ESLint lulus; Prettier lulus dengan `--end-of-line auto` (worktree di-checkout CRLF, git menormalkan ke LF). `artikel-qa.mjs` 617/617 (sebelum 617/617); `etalase-qa.mjs` 114/114 (sebelum 114/114; tiga run pertama 113/114 dengan cek hover/fokus jeda 450 ms yang berpindah-pindah, lalu 114/114 dua kali saat CPU turun); `tools/pustaka/solusi-baseline.mjs compare` 16.4.3 vs 16.4.5 di 11 viewport: identik dalam toleransi. Home: load langsung `live`, scroll jalan; Artikel → logo → Home terkunci dengan loader lalu `live` dalam ±2,5 dtk. Error console hanya 404 analytics Vercel lokal. Screenshot hanya di chat.
- Belum: tes HP fisik. Atas permintaan user ("commit dan push dulu p0 + Next.js upgrade ke main"), di-commit ke `main` setelah P0 Pustaka lalu di-push (memicu deploy Vercel).

### 2026-11-24 (Pustaka P1: halaman Artikel sebagai perpustakaan, HTML tanpa 3D)

- User memulai P1 ("Mulai P1"). Riset: `<search>` Baseline widely available, jumlah hasil lewat `role="status"`. Keputusan user: semua kata cocok urutan bebas, rak digeser di HP, daftar lama diganti rak, dua tombol hero. Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` bagian 7.
- Baru: `lib/articles/search.ts`, `components/articles/PustakaPage.tsx`, `components/articles/pustaka.css`, `tools/pustaka/search.test.mjs`, `tools/pustaka/p1-qa.mjs`. Diubah: `components/articles/ArticlesPage.tsx` (rak menggantikan kartu dan grid), `content/articles/schema.ts` + 10 MDX (`meta.keywords`), `messages/{id,en}.json` (`pages.articles.library`), `tools/legal/artikel-qa.mjs` (selector tautan daftar).
- Dicek di build produksi (port 3200): `p1-qa.mjs` 256/256 tiga kali berturut-turut (360, 375, 768, 1280, 1440 × ID/EN, reduced motion, `#tanya` langsung); `artikel-qa.mjs` 617/617; `search.test.mjs` 8/8; `solusi-baseline.mjs compare` P0 vs sesudah P1 identik (satu rekaman sempat 0,108% piksel di Cari 390×844, rekaman ulang identik, jadi derau); typecheck, ESLint, Prettier (`--end-of-line auto` untuk seluruh `site/`; file yang diubah lulus tanpa opsi), `next build`. Perbaikan dari tes: judul EN panjang terpotong (judul 5 baris, gambar sampul lebih pendek), kontras nomor kartu 4,19 → di atas 4,5, garis kartu yang memotong teks dihapus, fokus judul panel tidak lagi berpindah saat halaman dirender ulang, QA menunggu scroll halus dan hidrasi `#tanya`. Screenshot hanya di chat.
- Belum: review user (tampilan dan copy draf), tes HP fisik, P2 (Andi pustakawan). Tidak ada commit/push.

### 2026-11-24 (Pustaka P1 disetujui, P2 dimulai)

- User menyetujui P1 dengan instruksi "Mulai P2 di sesi baru". P1 belum di-commit (file di `components/articles/`, `lib/articles/`, `content/articles/`, `messages/`, `tools/pustaka/`, `tools/legal/artikel-qa.mjs`).
- P2 (Andi pustakawan) dikerjakan di sesi terpisah; hanya menyentuh `world/cast/andi*.ts`, pose pustakawan, `lab.ts`, alat render dan log.

### 2026-11-24 (Pustaka P2: Andi pustakawan)

- Riset awal tahap: tidak ada rilis three r188 yang ditemukan, tetap 0.186.1; kacamata dari tabung ikut satu `SkinnedMesh`/atlas, tanpa library baru. Keputusan user: kardigan leher V dikancing dari dada, ungu hoodie Andi, kacamata di mata berbingkai bulat-kotak tipis, pose tanpa properti di lab. Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` bagian 8.
- Diubah: `world/cast/andi.ts` (helper `andiHair`, `andiHeadphones`, `andiLegs`, `andiFace`, `ANDI_BODY`, `ANDI_COLLIDERS`, `ANDI_COLORS`), `world/cast/lab.ts` (tabel pose per tokoh, `andiPustakawan` hanya di lab, `&rot` untuk deretan pose). Baru: `world/cast/andiPustakawan.ts`, `world/cast/pustakawanPose.ts` (idle membaca, ready, lift, offer, wave, shrug, nod, stamp), `tools/pustaka/andi-snap.mjs`, `tools/pustaka/andi-poses.mjs`.
- Dicek: Andi Home sebelum/sesudah refactor identik byte-for-byte di 6 render (sheet, face, flat, hemat, K8, potret dpr 2), 15.070 segitiga dan `partTris` sama, jadi lobi K8 dan `public/team/andi.webp` tidak berubah. Andi pustakawan 15.646 segitiga (hemat 9.218), 1 `SkinnedMesh`/material, bangun median 109 ms p95 131 ms di build produksi. Typecheck, ESLint, Prettier, `next build` lulus. Render dan pose hanya di chat.
- Belum: review user, titik tangan ke properti di P3. Solusi dan file P1 tidak disentuh. Tidak ada commit/push.

### 2026-11-24 (Pustaka P2 disetujui, P3 dimulai)

- User menyetujui P2 (Andi pustakawan dan 8 pose) dengan "Setuju, lanjut P3". P1 dan P2 belum di-commit.

### 2026-11-24 (Pustaka P3 langkah 1: modul meja bersama dan greybox perpustakaan)

- Riset awal P3: buku dekor sebagai satu `InstancedMesh`; konteks WebGL bisa hilang kapan saja dan sebaiknya ditangani. Keputusan user: susunan cermin toko, pengendali tokoh dipindah di awal P3, stempel tiap 9–14 detik, tanpa WebGL/konteks hilang kembali ke meja CSS. Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` bagian 9.
- Dipindah: `world/solusi/kamera.ts` → `world/meja/kamera.ts`; pengendali tokoh dari `world/solusi/index.ts` → `world/meja/tokoh.ts` (`createTokoh`). Diubah: `world/solusi/index.ts`, `world/sets/toko.ts` (impor), `world/cast/pustakawanPose.ts` (tangan ke tinggi meja). Baru: `world/sets/pustaka.ts`, `world/pustaka/index.ts`, `tools/pustaka/{solusi-tokoh,p3-shots,p3-fallback}.mjs`. `components/articles/PustakaPage.tsx` dan `pustaka.css` memuat dunia 3D (file P1 yang belum di-commit).
- Dicek di build produksi: Solusi identik (baseline 11 viewport dalam toleransi, urutan pose mode normal sama, `etalase-qa` 114/114); Pustaka bibir 8 px di 11 viewport, 42/36/28 draw call desktop/tablet/HP, tanpa WebGL dan konteks hilang kembali ke CSS tanpa error, `p1-qa` 256/256, `artikel-qa` 617/617, typecheck, ESLint, Prettier, `next build`. Screenshot hanya di chat.
- Belum: review greybox, langkah 2 (material, cahaya, stempel di tangan, tes HP fisik). Tidak ada commit/push.

### 2026-11-25 (Pustaka P3 greybox disetujui, langkah 2 dimulai)

- User menyetujui greybox P3 dengan "Lanjut langkah 2".
- Langkah 2: stempel tiap 9–14 detik (pose baru `stampLift`, stempel di kepalan, cap di kartu peminjaman), buku meluncur antara tangan dan meja, fill hangat untuk wajah Andi yang menunduk, kap lampu meja kubah dengan genangan cahaya, latar hero navy saat 3D siap (axe membaca teks putih di atas latar terang). Alat baru `tools/pustaka/p3-stamp.mjs`. Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` 9.4.
- Dicek di build produksi: 11 viewport bibir 8 px, 48/41/34 draw call desktop/tablet/HP, reduced motion tanpa stempel, fallback lulus, `p1-qa` 256/256 dan `artikel-qa` 617/617 dua kali, Solusi identik, ESLint, typecheck, Prettier, `next build`. Screenshot hanya di chat.
- Belum: review user, tes HP fisik lewat `site-prod-3300`. Tidak ada commit/push.

### 2026-11-25 (Pustaka P3 disetujui)

- User menyetujui P3 (set perpustakaan, stempel, buku, cahaya) dengan "Setuju, P3 selesai". P1–P3 belum di-commit. Berikutnya P4 (rak 3D dan Tanya pustakawan 3D), belum dimulai.

### 2026-11-25 (Pustaka P4 dimulai)

- User memulai P4 ("Mulai P4"). Riset: sinkron kanvas-DOM dan pola aksesibilitas hasil 3D, tidak mengubah plan. Keputusan user: Andi berbalik ke rak mengambil buku, buku berdiri sampul ke depan di meja, hasil kosong = angkat bahu lalu kelima buku. Rincian di `docs/plans/artikel/PLAN-PUSTAKA.md` bagian 10.
- Dipindah ke `world/meja/`: `rak.ts` (opsi `RakOptions`, buku dengan papan dan blok halaman) dan bagian bersama `kotak.ts` (`buildDeskObjects`); kotak bertanda status tetap di `world/solusi/kotak.ts`. Solusi identik (baseline 11 viewport, `etalase-qa` 114/114).
- Baru: `world/pustaka/buku.ts` (buku di meja dengan sampul kanvas dan gambar `RackArt`), rak 3D dan Tanya 3D di `world/pustaka/index.ts` (kamera fokus, Andi berbalik ke rak, buku melayang ke meja, `offer`; kosong = `shrug` lalu kelima buku; "Tanya lagi" = buku pulang ke rak; meja dibersihkan selama buku tersaji), tag nomor dan kartu ringkasan di `PustakaPage.tsx`, CSS 3D di `pustaka.css`, pesan `closeBook` ID/EN, alat `tools/pustaka/p4-shots.mjs` dan `p4-fetch.mjs`. `p1-qa.mjs` kini berjalan tanpa WebGL (versi HTML), `p3-fallback.mjs` menambah cek Tanya tanpa WebGL.
- Dicek di build produksi: `p4-shots` 4 viewport, `p4-fetch`, hero 11 viewport, fallback, `p1-qa` 256/256, `artikel-qa` 617/617 dua kali (setelah label papan rak diberi latar karena axe), Solusi identik, ESLint, typecheck, Prettier, `next build`. Rincian di `PLAN-PUSTAKA.md` 10.3–10.4. Screenshot hanya di chat.
- Belum: review user, tes HP fisik. Tidak ada commit/push.

### 2026-11-26 (Pustaka P4 disetujui, P5 dimulai)

- User menyetujui P4 (rak 3D dan Tanya pustakawan 3D) dengan "Setuju, lanjut P5". P1–P4 belum di-commit.
- P5: keputusan user LCP lewat Playwright + CDP, `s5-final.mjs` dibiarkan. Baru: `tools/pustaka/p5-qa.mjs` (315 cek, 11 viewport), `tools/pustaka/p5-budget.mjs` (JS gzip, waktu bangun Andi, LCP HP); `window.__pustaka.buildMs`; perbandingan `solusi-tokoh.mjs` dinormalkan.
- Hasil: JS dunia 3D 171,9 KB gzip (≤ 230), bangun Andi median 91 ms / p95 106 ms (≤ 150), LCP HP lab median 924 ms (Solusi 1.224 ms), `p5-qa` 315/315, fallback, `p1-qa` 256/256, `artikel-qa` 617/617, Solusi identik (baseline, pose, `etalase-qa` 114/114), Home K7 normal, typecheck, ESLint, Prettier, `next build`. Rincian di `PLAN-PUSTAKA.md` bagian 11.
- Belum: persetujuan akhir dan tes HP fisik. Tidak ada commit/push.

### 2026-11-26 (Pustaka P1–P5 dan skrip regresi s5-final di-commit dan di-push)

- Permintaan user: "commit semua dan push ke main". Ikut: Pustaka P1–P5 (halaman, dunia 3D `world/pustaka`, modul bersama `world/meja`, Andi pustakawan, alat QA `tools/pustaka`), entri log `PLAN.md` yang tertunda sejak 9 Nov, `site/AGENTS.md` (dibuat ulang oleh `next dev`), dan pembaruan `tools/solusi/s5-final.mjs` dari sesi terpisah. Tidak ikut: `tools/hash_*.png` (screenshot render, aturan 3) dan entri `site-copy-v3` di `.claude/launch.json` (path folder salinan lokal).
- Dicek sebelum commit (checkout utama, build produksi port 3200): `p5-qa.mjs` 315/315, `search.test.mjs` + `logic.test.mjs` 28/28, typecheck, ESLint, Prettier (`--end-of-line auto`), `next build`.
- Belum: tes HP fisik Pustaka.

### 2026-11-26 (regresi Solusi: `s5-final.mjs` diperbarui untuk 17 Solusi)

- Masalah yang dicatat di P0 Pustaka (`docs/plans/artikel/PLAN-PUSTAKA.md` 6.2): skrip mengharapkan 12 Solusi dan memakai penantian waktu tetap. Kode situs tidak diubah; yang diubah hanya `tools/solusi/s5-final.mjs`.
- Angka kini dari data: skrip mengimpor `SOLUSI`, `catalogCopy` dan `searchPage` dari `site/` (lewat `register.mjs`) dan menghitung seperti `SolusiPage` untuk locale `id`: 17 Solusi, 3 halaman, halaman 2 berisi 7–12. Istilah Cari untuk 1–6 kotak dipilih dari data (istilah lama didahulukan, lalu kata katalog berurutan): stok, alasan, dokumen, admin, jadwal, kosong. "dokumen" kini 3 kotak, "pemilik" 6, "jadwal" dan "pelanggan" 5.
- Penantian waktu diganti `waitForFunction`: tutup ringkasan hover tanpa batas atas 1 detik (dicek ≥ 240 ms, terukur 272–367 ms); relayout setelah resize menunggu frame `__solusi` baru sesudah timer 250 ms, lalu membandingkan tag dengan v1 (di 1280 × 800 tag sudah dekat v1 sejak 116 ms, jadi jeda 330 ms lama tidak membedakan); kartu 3D dan placeholder HTML dibaca dalam satu poll.
- Temuan saat run pertama: `__solusi.fps` dihitung per jendela ≥ 1 detik, dan tepat setelah navigasi jendela itu masih berisi pemanasan shader dan AO (8,9 fps, padahal halaman yang sudah tenang ±100 fps di Intel UHD). Placeholder kartu yang hidup 1080 ms juga terlewat karena frame pertama terlambat. Cek fps sajian dan kartu kini dimulai setelah `fps ≥ 20`.
- Dicek di build produksi worktree (`next build`, port 3201): **122/122 tiga kali berturut-turut** (sajian 52–60 fps, 32 draw call, 15.646 segitiga; tag 1–6 di 11 viewport menyimpang maks 0,063 px dari v1; console bersih). Prettier lulus.
- Belum: review user; skrip dijalankan dengan GPU (Intel UHD lewat ANGLE D3D11) seperti sebelumnya, belum dicoba di SwiftShader. Atas permintaan user ("commit semua dan push ke main") di-commit dan di-push 26 Nov setelah Pustaka P1–P5.

### 2026-11-27 (S8 N2 direview, storyboard Tonton N3 Balas Komentar)

- User menyatakan N2 sudah direview dan meminta riset serta kelanjutan N3. Status N2 dan S8 diperbarui di plan Solusi.
- Dokumentasi Meta mengonfirmasi satu pesan pribadi per komentar dalam tujuh hari, lalu pesan lanjutan lewat API dalam 24 jam setelah penerima membalas. Template publik dipakai untuk membandingkan pengecekan terjadwal, catatan komentar dan alur balasan. Workflow internal “Instagram Comment → DM” belum dapat dibaca dari sesi ini. [Dokumentasi Meta](https://developers.facebook.com/documentation/instagram-platform/private-replies) · [Riset N3](docs/plans/solusi/PLAN-BALAS-KOMENTAR.md#41-riset-27-nov-2026)
- Draf sembilan adegan mengikuti satu komentar “Harga, Kak?” pada postingan pashmina. Rel enam node memisahkan cek riwayat, saring kata kunci, balasan publik, pesan pribadi, pencatatan dan pengambilalihan staf. Review storyboard adalah tahap berikutnya sebelum implementasi Tonton dan QA browser. [Storyboard N3](docs/plans/solusi/PLAN-BALAS-KOMENTAR.md#43-rel-dan-adegan)

### 2026-11-27 (S8 N3 Tonton Balas Komentar selesai secara teknis)

- User meminta N3 dikerjakan sampai selesai. Tonton ID/EN menelusuri satu komentar melalui sembilan adegan dan enam node rel. Panggung memakai timeline GSAP yang dimuat saat diperlukan serta pose CSS untuk reduced motion dan kegagalan pemuatan.
- Build produksi, TypeScript, ESLint, format berkas N3, logika 21/21, QA N3 130/130, regresi enam cerita 48/48, Baca S8 1.320/1.320, rak Solusi Terkait 41/41, dan etalase 114/114 lulus. `format:check` seluruh situs melaporkan 65 berkas lama di luar perubahan N3.
- Review hasil oleh user dan tes HP fisik masih terbuka. [Hasil N3](docs/plans/solusi/PLAN-BALAS-KOMENTAR.md#45-hasil-implementasi-27-nov-2026)

### 2026-11-27 (S8 N3 direview, storyboard Tonton N4 Faktur Pemasok)

- Setelah membuka preview Balas Komentar, user mengatakan “oke lanjutkan”. N3 dicatat direview dan N4 dimulai.
- Riset memeriksa template pencocokan barang dan persetujuan pemilik, serta pembanding pemeriksaan duplikat berdasarkan isi faktur. Storyboard mengikuti satu faktur toko bangunan dan salinannya. Contoh memuat selisih semen Rp30.000 yang dilihat pemilik sebelum memilih Tolak.
- Hitungan subtotal, total, dan selisih contoh diperiksa. Storyboard menunggu review sebelum implementasi. [Storyboard N4](docs/plans/solusi/PLAN-FAKTUR-PEMASOK.md#43-rel-dan-adegan)

### 2026-11-27 (S8 N4 Tonton Faktur Pemasok selesai secara teknis)

- User meminta lanjut setelah menerima storyboard. Tonton ID/EN mengikuti FP-028 dalam sembilan adegan dan enam node rel, dari lampiran email sampai keputusan Tolak. Selisih harga dan pemeriksaan duplikat ditampilkan di panggung.
- Build produksi, TypeScript, ESLint, format berkas N4, logika 22/22, QA N4 121/121, regresi tujuh cerita 56/56, dan etalase 114/114 lulus. Cek visual dilakukan di desktop dan viewport HP. Kode pemasok dirapikan agar terbaca dalam satu baris.
- Review hasil oleh user dan tes HP fisik masih terbuka. [Hasil N4](docs/plans/solusi/PLAN-FAKTUR-PEMASOK.md#45-hasil-implementasi-27-nov-2026)

### 2026-11-27 (S8 N4 direview, storyboard Tonton N5 Layanan SDM)

- User mengatakan “lanjutkan” saat preview Faktur Pemasok terbuka. N4 dicatat direview dan N5 dimulai.
- Riset memeriksa pemilahan pesan, keputusan atasan, dan kebijakan pemberitahuan. Storyboard mengikuti cuti sehari dari Dina, Cabang Melati. Saldo berkurang dari lima menjadi empat setelah kepala toko menyetujui. Cabang pertanyaan tukar shift menampilkan sumber jawaban dan pengalihan ke SDM ketika jawabannya belum ada.
- Tanggal Kamis, 3 Des 2026 dan hitungan saldo diperiksa. Storyboard menunggu review sebelum implementasi. [Storyboard N5](docs/plans/solusi/PLAN-LAYANAN-SDM.md#43-rel-dan-adegan)

### 2026-11-27 (S8 N5 Tonton Layanan SDM selesai secara teknis)

- User memilih “Setuju, implementasikan N5”. Tonton ID/EN mengikuti cuti Dina dari chat hingga keputusan dan perubahan saldo 5 → 4. Cabang aturan tukar shift menampilkan sumber dan eskalasi ke SDM.
- Build produksi, TypeScript, ESLint, format berkas N5, logika 23/23, QA N5 121/121, regresi delapan cerita 64/64, dan etalase 114/114 lulus. Frame desktop dan HP diperiksa secara visual.
- Review hasil oleh user dan tes HP fisik masih terbuka. [Hasil N5](docs/plans/solusi/PLAN-LAYANAN-SDM.md#45-hasil-implementasi-27-nov-2026)

### 2026-11-27 (S8 N5 direview, storyboard Tonton N6 Onboarding Klien)

- User meminta lanjut dari hasil N5. Review N5 dicatat selesai dan N6 dimulai.
- Riset memeriksa sumber checklist dan sambutan, perbedaan antara memeriksa slot, mengirim undangan, dan menerima respons. Storyboard mengikuti deal Rani pada Jumat, draf yang dicek Nadia, dan undangan untuk Senin pukul 10.00 WITA.
- Hari dan tanggal contoh diperiksa. Usulan copy hasil Baca memperjelas bahwa undangan dikirim di hari deal. Storyboard menunggu review sebelum implementasi. [Storyboard N6](docs/plans/solusi/PLAN-ONBOARDING-KLIEN.md#43-rel-dan-adegan)

### 2026-11-27 (S8 N6 Tonton Onboarding Klien selesai secara teknis)

- User memilih “Setuju, implementasikan N6”. Tonton ID/EN mengikuti OB-024 dari deal sampai undangan dan status Menunggu respons klien. Copy hasil Baca ID/EN di detail dan etalase menyebut undangan pada hari deal.
- Build produksi, TypeScript, ESLint, format berkas N6, logika 24/24, QA N6 126/126, regresi sembilan cerita 72/72, dan etalase 114/114 lulus. Frame desktop dan HP diperiksa secara visual.
- Review hasil oleh user dan tes HP fisik masih terbuka. [Hasil N6](docs/plans/solusi/PLAN-ONBOARDING-KLIEN.md#45-hasil-implementasi-27-nov-2026)

### 2026-11-27 (S8 storyboard Tonton N7 Asisten SOP)

- User meminta lanjut. Riset N7 memakai audit workflow N1b, dokumentasi n8n, dan dua template. Storyboard mengikuti pertanyaan staf baru di klinik gigi contoh, menampilkan judul dan bagian SOP, lalu mengarahkan pertanyaan di luar SOP ke kepala cabang.
- Rancangan catatan di Sheets dilabeli eksplisit. Usulan penyesuaian Baca ID/EN menyamakan jawaban pembuka, langkah terakhir, dan FAQ pertama dengan batas tersebut. Storyboard menunggu persetujuan sebelum implementasi. [Storyboard N7](docs/plans/solusi/PLAN-ASISTEN-SOP.md#73-rel-dan-adegan)

### 2026-11-27 (S8 N7 Tonton Asisten SOP selesai secara teknis)

- User memilih “Setuju, implementasikan N7”. Tonton ID/EN menampilkan jawaban dengan judul dan bagian SOP, arahan untuk menghubungi kepala cabang, dan contoh catatan berlabel Rancangan. Copy Baca ID/EN memakai ketentuan yang sama.
- Build produksi, TypeScript, ESLint, format berkas N7, logika 25/25, QA N7 128/128, regresi sepuluh cerita 80/80, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Review hasil N6 dan N7 masih terbuka. [Hasil N7](docs/plans/solusi/PLAN-ASISTEN-SOP.md#75-hasil-implementasi-27-nov-2026)

### 2026-11-27 (S8 N7 diteruskan, storyboard Tonton N8 Carousel Konten)

- User meminta lanjut setelah preview N7 tersedia. Review N7 ditutup untuk melanjutkan N8. Review N6 masih terbuka.
- Riset N8 memakai audit workflow carousel N1b, dua template pembanding, serta dokumentasi Telegram dan Drive. Storyboard mengikuti satu topik edukasi kopi menjadi lima slide dengan satu bingkai, caption, folder, dan pratinjau di grup marketing. Alur berakhir pada status Menunggu dicek. Storyboard menunggu persetujuan. [Storyboard N8](docs/plans/solusi/PLAN-CAROUSEL-KONTEN.md#73-rel-dan-adegan)

### 2026-11-27 (S8 N8 Tonton Carousel Konten selesai secara teknis)

- User meminta lanjut setelah storyboard siap. Tonton ID/EN memperlihatkan satu topik edukasi di baris CR-028 menjadi lima slide dengan satu bingkai dan satu caption. Tim menerima draf di Drive dan Telegram dengan status Menunggu dicek.
- Build produksi, TypeScript, ESLint, format berkas N8, logika 26/26, QA N8 130/130, regresi sebelas cerita 88/88, dan etalase 114/114 lulus. Ukuran kartu disamakan setelah cek visual di desktop dan viewport HP.
- Review N6 dan N8 masih terbuka. [Hasil N8](docs/plans/solusi/PLAN-CAROUSEL-KONTEN.md#75-hasil-implementasi-27-nov-2026)

### 2026-11-28 (S8 N8 diteruskan, storyboard Tonton N9 Berkas Dokumen)

- User meminta lanjut setelah preview N8 tersedia. Review N8 ditutup untuk melanjutkan N9. Review N6 masih terbuka.
- Riset N9 memakai template 4827, 4868 dan 20432 serta dokumentasi pembaruan baris Sheets. Storyboard mengikuti BD-031 ketika foto KTP perlu dikirim ulang dan KK belum masuk. Kiriman baru memperbarui daftar yang sama, lalu Sari memeriksa data sebelum menandai lengkap. Storyboard menunggu persetujuan. [Storyboard N9](docs/plans/solusi/PLAN-BERKAS-DOKUMEN.md#73-rel-dan-adegan)

### 2026-11-28 (S8 N9 Tonton Berkas Dokumen selesai secara teknis)

- User memilih “Setuju, implementasikan N9”. Tonton ID/EN memperlihatkan foto pengganti dan dokumen yang masih kurang masuk ke folder BD-031. Daftar yang sama naik dari 1 ke 3 dokumen terbaca dan Sari memeriksa data sebelum menandai lengkap.
- Build produksi, TypeScript, ESLint, format berkas N9, logika 27/27, QA N9 135/135, regresi dua belas cerita 96/96, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Review N6 dan N9 masih terbuka. [Hasil N9](docs/plans/solusi/PLAN-BERKAS-DOKUMEN.md#75-hasil-implementasi-28-nov-2026)

### 2026-11-28 (S8 N9 diteruskan, storyboard Tonton N10 Stok Menipis)

- User meminta lanjut setelah preview N9 tersedia. Review N9 ditutup untuk melanjutkan N10. Review N6 masih terbuka.
- Riset N10 memakai template 3979, 11055, dan 18067 serta dokumentasi WhatsApp. Storyboard mengikuti stok minyak goreng 24 → 16, batas minimum 20, peringatan WhatsApp, pemesanan oleh staf, dan pencatatan penerimaan menjadi 56.
- Usulan menyamakan pemicu di Baca dan etalase, menyederhanakan copy hasil, serta menampilkan estimasi dua hari sebagai kartu Rancangan. Storyboard menunggu persetujuan. [Storyboard N10](docs/plans/solusi/PLAN-STOK-MENIPIS.md#73-rel-dan-adegan)

### 2026-11-28 (S8 N10 Tonton Stok Menipis selesai secara teknis)

- User meminta lanjut setelah menerima storyboard dan usulan copy Baca. Tonton ID/EN menampilkan stok 24 → 16 → 56, minimum 20, kartu Rancangan, serta pemesanan ulang oleh Rina. Baca dan etalase memakai pemicu di bawah minimum.
- Build produksi, TypeScript, ESLint, format berkas N10, logika 28/28, QA N10 137/137, regresi tiga belas cerita 104/104, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Review N6 dan N10 masih terbuka. [Hasil N10](docs/plans/solusi/PLAN-STOK-MENIPIS.md#76-hasil-implementasi-28-nov-2026)

### 2026-11-28 (S8 N10 diteruskan, storyboard Tonton N11 Pengingat Tagihan)

- User meminta lanjut setelah preview N10 tersedia. Review N10 ditutup untuk melanjutkan N11. Review N6 masih terbuka.
- Riset N11 memeriksa jadwal, riwayat kirim per tahap, dan syarat izin pelanggan serta template WhatsApp. Storyboard mengikuti AC-028 sampai pembayaran dicatat, lalu memperlihatkan AC-029 yang masih terbuka pada H+30 diteruskan ke pemilik.
- Usulan menyamakan penyerahan H+30 di Baca ID/EN dan memperjelas FAQ WhatsApp. Storyboard menunggu persetujuan. [Storyboard N11](docs/plans/solusi/PLAN-PENGINGAT-TAGIHAN.md#73-rel-dan-adegan)

### 2026-11-28 (S8 N11 Tonton Pengingat Tagihan selesai secara teknis)

- User meminta lanjut setelah menerima storyboard dan usulan copy Baca. Tonton ID/EN menampilkan tiga pengingat AC-028, pencatatan Lunas oleh Lia, dan serah terima AC-029 ke Arif pada H+30. Baca memperjelas H+30 dan syarat pesan WhatsApp.
- Build produksi, TypeScript, ESLint, format berkas N11, logika 29/29, QA N11 135/135, regresi empat belas cerita 112/112, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Review N6 dan N11 masih terbuka. [Hasil N11](docs/plans/solusi/PLAN-PENGINGAT-TAGIHAN.md#76-hasil-implementasi-28-nov-2026)

### 2026-11-28 (S8 N11 diteruskan, storyboard Tonton N12 Ulasan Pelanggan)

- User meminta lanjut setelah preview N11 tersedia. Review N11 ditutup untuk melanjutkan N12. Review N6 masih terbuka.
- Riset N12 memeriksa template pengumpulan, pengelompokan dan ringkasan mingguan serta kebijakan Google Business Profile. Storyboard memakai formulir, chat layanan dan email yang dikelola restoran contoh. Tujuh kiriman menjadi enam catatan unik. Keluhan waktu tunggu Cabang 2 naik dari satu ke tiga.
- Usulan Baca memperjelas izin penggunaan sumber eksternal, rating bila tersedia, dan tindak lanjut staf. Storyboard menunggu persetujuan. [Storyboard N12](docs/plans/solusi/PLAN-ULASAN-PELANGGAN.md#73-rel-dan-adegan)

### 2026-11-28 (S8 N12 Tonton Ulasan Pelanggan selesai secara teknis)

- User meminta lanjut setelah menerima storyboard dan usulan copy Baca. Tonton ID/EN memperlihatkan tujuh kiriman menjadi enam catatan unik, satu catatan belum dibalas, dan perbandingan mingguan yang mendorong Fajar menambah satu staf di Cabang 2. Baca memperjelas rating dan cakupan sumber.
- Build produksi, TypeScript, ESLint, format berkas N12, logika 30/30, QA N12 134/134, regresi lima belas cerita 120/120, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Review N6 dan N12 masih terbuka. [Hasil N12](docs/plans/solusi/PLAN-ULASAN-PELANGGAN.md#76-hasil-implementasi-28-nov-2026)

### 2026-11-28 (S8 N12 diteruskan, storyboard Tonton N13 Rekap Penjualan)

- User meminta lanjut setelah preview N12 tersedia. Review N12 ditutup untuk melanjutkan N13. Review N6 masih terbuka.
- Riset N13 memeriksa rekap dari Sheets, perbandingan periode dan ketentuan pesan WhatsApp. Storyboard menghitung Rp12 juta dari empat baris, membandingkan dengan kemarin dan Kamis sebelumnya, lalu menelusuri pertanyaan Nita tentang penjualan Teh melati Oktober.
- Usulan Baca memperjelas sumber hitungan, periode yang tersedia, dan syarat WhatsApp. Storyboard menunggu persetujuan. [Storyboard N13](docs/plans/solusi/PLAN-REKAP-PENJUALAN.md#73-rel-dan-adegan)

### 2026-11-28 (S8 N13 Tonton Rekap Penjualan selesai secara teknis)

- User memilih “Setuju, implementasikan N13”. Tonton ID/EN memperlihatkan total Rp12 juta, perubahan +20% dan −20% dengan dua tanggal pembanding, serta jawaban Oktober sebanyak 240 karton dari tabel. Baca memperjelas hitungan dan ketentuan WhatsApp.
- Build produksi, TypeScript, ESLint, format berkas N13, logika 31/31, QA N13 134/134, regresi enam belas cerita 128/128, QA 12 detail S8 1.320/1.320, dan etalase 114/114 lulus. Frame desktop dan viewport HP diperiksa secara visual.
- Seluruh 12 cerita S8 tersedia. Review hasil N6 dan N13 masih terbuka. [Hasil N13](docs/plans/solusi/PLAN-REKAP-PENJUALAN.md#76-hasil-implementasi-28-nov-2026)

### 2026-11-28 (Draf refrasa copy Home v4 untuk konversi)

- User meminta copy Home direfrasa lewat skill copywriting-kreatekno. Tujuannya konversi ke Konsultasi gratis, pembacanya campuran tiga tingkat kesadaran, keempat keberatan dipilih, dan tingkat perubahannya sedang.
- Sumber "sebelum" diambil dari `site/messages/id.json` (commit a28680b) dan label "Trusted By" yang ditulis langsung di `Plaque.tsx`. Hasilnya ada di [draf Home v4](docs/drafts/website-home-v4-draf.md): istilah "asisten", "admin" dan "pekerja" diganti, daftar keahlian staf disesuaikan dengan brand, dan elemen kunci diberi dua opsi.
- `cek_gerbang.py` bersih: tidak ada istilah terlarang dan tidak ada frasa yang muncul lebih dari dua kali. `id.json`, `en.json` dan komponen belum diubah, dan panjang teks belum dicek di tampilan. Draf masih menunggu keputusan user.
- Revisi 2: user memilih headline hero opsi B ("Tugas rutin dikerjakan AI, stafmu fokus menumbuhkan usaha."). Deskripsi hero disesuaikan supaya memuat pembeda "AI yang mengikuti cara kerja usahamu". Cek gerbang tetap bersih. Kalimat bukti "13 usaha dan komunitas" di hero tidak dipakai dulu. Label logo klien memakai "Dipercaya oleh". Judul Cara kerja memakai opsi B ("Kamu cukup cerita, sisanya kami kerjakan."). Tentang memakai opsi B, papan kapur opsi A, epilog opsi A, tagline footer opsi B, dan polaroid testimoni menampilkan cuplikan kalimat hasil yang dikutip persis. Cek gerbang bersih. Masih menunggu: persetujuan tiga cuplikan, sapaan footer di halaman Solusi, dan izin memasang draf ke `id.json`.
- Dipasang (revisi 3, persetujuan user "Ya, pasang"): copy v4 masuk ke `site/messages/id.json` dan `en.json` (35 kunci per bahasa). Label logo klien pindah ke `home.about.trusted` ("Dipercaya oleh" / "Trusted by") di plakat Home dan halaman Tentang. Ini menggantikan keputusan 17 Nov bahwa label selalu "Trusted By", atas keputusan user, dan `tools/render/issue34.mjs` ikut diperbarui. Polaroid menampilkan `highlight` (potongan frasa yang dikutip persis, karena kalimat penuh terpotong `line-clamp` di PC), sedangkan versi tumpuk dan dialog tetap menampilkan kutipan lengkap. Judul Layanan 1 dan catatan Use case memakai opsi A karena belum dipilih. `docs/HOME-V1-COPY.md` diberi catatan bahwa v4 berlaku.
- Dicek: typecheck, ESLint dan Prettier file terkait lulus. Alat baru `tools/render/copy-fit.mjs` menyapu seluruh take dan mengukur teks yang keluar dari kotak props (ID/EN, 1280×720, 768×1024, 375×812, 360×740). Hasilnya dibandingkan dengan copy HEAD: tidak ada luberan baru, dan sisa luberan (plakat meja sebelum di HP, ±2 px di beberapa panel) sudah ada sebelumnya. Shot PC K0, K3, K5a.3, K6, K9b, K12 dan HP K0, K6 hanya dikirim di chat. Still K16 PC dan HP (`site/public/stills/*/k16.webp`) dirender ulang karena billboard malam menyimpan headline hero di gambarnya. Still lain hanya menyimpan posisi anchor, jadi tidak perlu dirender ulang. Belum: build produksi dan tes di HP user. Meta SEO (`meta.*`, judul tab masih "Asisten AI & Otomasi WhatsApp") belum disentuh.
- Sweep `copy-fit.mjs` setelah cuplikan dipendekkan: polaroid tidak lagi terpotong di semua viewport, dan tidak ada luberan baru dibanding HEAD. `tools/render/issue34.mjs`: label "Dipercaya oleh" lulus, tapi cek "integrated area order" gagal di id pc. Kotak `about-0` (bawah 412,5 px) dan `about-2` (atas 345,7 px) berukuran tetap dari anchor 3D, bukan dari panjang copy, jadi kegagalan ini kemungkinan sudah ada sejak plakat dipendekkan dan area logo dinaikkan (17 Nov, 6a357fb). Tesnya belum disesuaikan.
- Build produksi (`npm run build`) lulus dan disajikan lewat `site-prod-3300` di `http://192.168.1.5:3300/`. Lewat alamat Wi-Fi, `/`, `/en` dan `/tentang` membalas 200 dan memuat copy v4 serta label "Dipercaya oleh"/"Trusted by". Tes di HP user belum dilakukan.

### 2026-11-28 (Draf refrasa copy Solusi untuk SEO/AEO/GEO)

- User meminta copy halaman Solusi dan semua halaman detail direfrasa lewat skill copywriting-kreatekno. Tujuannya SEO/AEO/GEO, tingkat perubahannya sedang, dan pembacanya tiga tingkat kesadaran. Cakupannya etalase, detail Baca, teks adegan Tonton, dan 24 kartu masalah, hanya copy Indonesia.
- Sumber "sebelum" diekstrak dari `site/messages/id.json`, `content/solusi/{items,cerita}/*.ts`, `kartu.ts` dan `detail-copy.ts` (commit 8f210a1). Hasilnya ada di dua draf: [pilot](docs/drafts/website-solusi-v1-draf.md) (metadata dan etalase, label bersama, kartu, `order-grup`, `cs-klinik`) dan [15 detail lain](docs/drafts/website-solusi-v1-detail-draf.md).
- Keputusan user: nama platform hanya di title tag dan meta description. H1 etalase memakai "Contoh AI untuk pekerjaan rutin usahamu". Bagian "Aplikasi yang dipakai" dan filter "Aplikasi" menjadi pengecualian. Kutipan contoh boleh disunting. Pola pilot dipakai untuk semua solusi.
- Isi: istilah "Anda", "asisten", "admin" dan "tim" diganti. Setiap solusi mendapat title tag dan meta description sendiri (55 sampai 76 karakter dan 149 sampai 164 karakter). Jawaban pembuka dibuat tetap akurat kalau dikutip tersendiri. Kartu masalah tidak lagi memakai kata ganti, karena teksnya disalin ke pesan WhatsApp pengunjung.
- Dicek: `cek_gerbang.py` dijalankan pada kedua draf. Istilah terlarang hanya tersisa di kolom Sebelum dan di metadata yang diizinkan. Frasa berulang yang dilaporkan berasal dari gabungan banyak halaman.
- Belum: file copy live dan skema belum diubah (`seoTitle`/`seoDescription` butuh perubahan kode). Panjang H1 baru belum dicek di kotak rak 3D. Teks panggung Tonton (`stage`) dan copy Inggris belum ditinjau. Draf masih menunggu keputusan user.
- Keputusan lanjutan: H1 baru booking-jasa, carousel-konten dan onboarding-klien memakai opsi A. FAQ 2 riset-konten menyebut sumbernya secara umum. Kata "Chatbot" boleh dipakai di title tag dan meta. Istilah "petugas lapangan" dipakai. Dua usulan FAQ baru dibuang. Masih terbuka: angka "sekitar 120 order", field `seoTitle`/`seoDescription`, dan izin memasang draf ke file live.
- Dipasang (persetujuan user "Ya, pasang"): copy SEO v1 masuk ke `site/messages/id.json` (meta dan etalase Solusi), `content/solusi/detail-copy.ts`, `kartu.ts` (k2, k3, k7, k24), `items/*.ts` (17 solusi) dan teks adegan `cerita/*.ts`. Rail adegan terakhir "Untuk Anda" menjadi "Untukmu". `SolusiCopySchema` mendapat `seoTitle` dan `seoDescription` (opsional), dan `generateMetadata` halaman detail memakainya dengan cadangan ke pola lama. Angka "sekitar 120 order" tetap sebagai contoh. FAQ 1 pengingat-tagihan kembali memakai frasa "izin pelanggan" supaya fakta persetujuan tetap ada.
- Tes `tools/solusi/logic.test.mjs` disesuaikan: order-grup masuk `REWRITTEN`, empat kartu dikecualikan dari paritas sumber, larangan "kamu" dihapus karena suara Solusi sekarang "kamu", dan cerita followup-prospek mencari "staf marketing". Hasilnya 31/31 lulus.
- Dicek: typecheck, ESLint dan Prettier lulus. `npm run build` lulus. `etalase-qa.mjs` di build produksi (port 3100): 114/114 lulus. Di 375, 768 dan 1280 px, 17 kotak rak tidak ada yang terpotong (judul terpanjang 4 baris, sesuai batas clamp). Halaman detail tidak punya scroll horizontal, dan title tag serta meta description baru tampil. Pindai ulang copy ID yang terlihat: tidak ada lagi "Anda", "asisten", "admin", "tim" atau nama platform di mode Baca dan teks adegan.
- Belum: teks panggung Tonton (`stage`) masih memuat nama pengirim "Asisten" dan "Admin", label aplikasi seperti "Sheets · Tabel stok", "Tim marketing", dan rentang tanggal dengan tanda pisah. Copy Inggris belum disentuh. Tanggal `updated` per solusi tidak diubah. Tes di HP user belum dilakukan. Belum di-commit.
- Lanjutan (user "Ya, rapikan"): teks panggung Tonton versi ID dirapikan di 15 file `cerita/*.ts`. Nama pengirim "Asisten" dan "Asisten Order/penjualan/SOP" menjadi "AI", "AI Order", "AI penjualan" dan "AI SOP". Label aplikasi seperti "Sheets · Tabel stok" dan "Telegram · Grup marketing" menjadi nama fungsinya saja ("Tabel stok", "Grup marketing", "Chat"). "Tim marketing", "nomor tim", "Kalender tim", "Kapan tim bisa rapat?", "Delegasi tim" dan "balasan admin" diganti. Rentang minggu menjadi "16 sampai 22 Nov" dan "9 sampai 15 Nov". Copy EN tidak berubah. ID adegan (`tim-menerima`, `draf-ke-tim`) dan enum peran tetap karena tidak tampil.
- Dicek: pindai ulang copy ID yang terlihat bersih. `logic.test.mjs` 31/31 lulus, typecheck, ESLint dan Prettier lulus, build ulang lulus. QA panggung di build produksi: up1 134/134, as1 128/128, ok1 126/126, sm1 137/137, pt1 135/135, serta bj1, og5 dan fp1 tanpa cek gagal. rp1 sempat gagal 1 cek karena mencari frasa lama "jendela layanan 24 jam". Cek itu diperbarui ke frasa FAQ baru, lalu lulus 134/134. Belum: tes di HP user dan commit.

### 2026-11-28 (Draf refrasa copy Artikel untuk SEO/AEO/GEO)

- User meminta copy halaman Artikel dan kelima artikel direfrasa lewat skill copywriting-kreatekno. Tujuannya SEO/AEO/GEO, perubahannya sedang, pembacanya belum sadar punya masalah. Cakupannya halaman Artikel, metadata artikel, dan isi lima artikel ID.
- Sumber "sebelum": `messages/id.json` (`meta.articles`, `pages.articles`, `home.articles`) dan `content/articles/id/*.mdx`. Hasilnya ada di [draf Artikel v1](docs/drafts/website-artikel-v1-draf.md): "asisten AI" diganti "AI", titik koma di daftar dihapus, H1 halaman Artikel dan H1 artikel service baru, pembuka admin dan service dibuka dari situasi sehari-hari, keahlian staf di artikel team diselaraskan dengan brand, dan klaim "AI belajar sendiri" di artikel promo dikoreksi. Usulan field `seoTitle`/`seoDescription` untuk artikel.
- Dicek: `cek_gerbang.py` dijalankan. Temuan "admin" berasal dari frasa "pekerjaan admin" (nama jenis pekerjaan) dan "tim" dari "tim Kreatekno", keduanya boleh. Belum: file live belum diubah. Draf menunggu keputusan user. Copy Solusi yang sudah dipasang juga belum di-commit.
- Dipasang (persetujuan user "Ya, opsi A, pasang"): copy Artikel v1 masuk ke `content/articles/id/*.mdx` (5 artikel, `updated` menjadi 2026-11-28) dan `messages/id.json` (lead, kalimat penulis, judul service di `home.articles`). H1 halaman Artikel memakai kunci baru `pages.articles.heading` ("Artikel AI dan otomasi untuk pemilik usaha"; EN tetap "Articles"), sehingga `title` tetap "Artikel" untuk breadcrumb dan JSON-LD. `articleMeta` mendapat `seoTitle` dan `seoDescription` (opsional), dan `generateMetadata` artikel memakainya. Ukuran H1 pustaka dikecilkan (`pustaka.css`: desktop clamp 2.5 sampai 4.2rem, HP clamp 2.4 sampai 3.6rem) karena H1 sekarang satu baris topik, bukan satu kata.
- Dicek: typecheck, ESLint dan Prettier lulus. `tools/pustaka/search.test.mjs` 8/8 lulus. Build produksi lulus. `p1-qa.mjs` sempat gagal 1 cek di 1280×720 (tombol hero terdorong keluar karena H1 tiga baris di font lama). Setelah ukuran H1 dikecilkan: p1 256/256 dan p5 315/315 lulus. Title tag, meta description, H1 dan breadcrumb artikel dicek di HTML produksi. Belum: tes di HP user dan commit (bersama copy Solusi).

### 2026-11-28 (Tentang diperbarui dari Company Profile Kreatekno 2026; tanpa issue GitHub)

- Permintaan user: perbarui halaman Tentang sesuai `Company-Profile-Kreatekno-2026.pdf` dan ganti fotonya. Jawaban user: foto grup + 3 kartu (potret vinyl dilepas dari halaman ini), sapaan "kamu", masukkan Sekilas + Visi/Misi/5 Nilai, Layanan + legalitas, alamat kantor lengkap; Cara kerja tetap copy Home; EN ikut diterjemahkan.
- Diubah: `messages/{id,en}.json` (`meta.about`, `pages.about`: story baru dengan 6 fakta, ">90%" + sumber BCA Sekuritas, 3 badge legal; tim Wildan Adli Direktur Utama, Riandi Darman Direktur, Heru Nuraditya Komisaris/Founder; Visi, Misi + 4 poin, 5 nilai; 4 layanan tanpa nama platform), `components/about/AboutPage.tsx` + `about.css` (bagian Layanan baru, 8 H2), `lib/site.ts` (alamat default dari lampiran legalitas + kode pos 28284; ikut tampil di footer, Kebijakan Privasi dan JSON-LD), `components/mdx/Contact.tsx` (kode pos), `tools/legal/tentang-qa.mjs` (8 seksi, foto tim, founder Heru Nuraditya, axe menyebut elemen). Baru: `public/team/tim-kreatekno.webp` (sementara dari halaman 9 PDF, 780×700). JSON-LD founder hanya Heru Nuraditya. Foto vinyl lama (`public/team/{heru,wildan,andi}.webp`) tidak dipakai lagi tapi belum dihapus.
- Dicek (build produksi port 3200): `tentang-qa.mjs` 167/168 (satu gagal: logo 0/13 di id 360, bagian logo tidak diubah, perlu diulang), `privasi-qa.mjs` 160/160, tanpa em dash, tanpa scroll samping di 375/768/1280/1440, kontras nomor nilai diperbaiki. Typecheck, ESLint, Prettier lulus. Dev server port 3000 milik sesi lain tidak memuat ulang JSON, jadi cek memakai build produksi. Screenshot hanya di chat.
- Revisi: user memberi foto asli 1600×900 (`D:\Danslab\kreatekno\WhatsApp Image 2026-11-25 at 05.39.04.jpeg`), dipakai sebagai `tim-kreatekno.webp` (50 KB). Foto kini selebar kontainer (1200 px di desktop tanpa upscale) dengan 3 kartu di bawahnya mulai 768 px; di bawah 640 px foto dipotong 4:3 di tengah. Dicek ulang di build produksi: `tentang-qa.mjs` 168/168, 1440 dan 375 dilihat visual, tanpa scroll samping. Typecheck, ESLint, Prettier lulus.
- Revisi 2 (dari user setelah link HP): link peta ("Buka di Maps"/"Link peta menyusul") dan baris sumber di kotak "Mengapa kami ada" dibuang dari halaman Tentang, kunci `office.maps`, `office.mapsPending`, `story.why.source` dihapus dari ID/EN, CSS `.about-source` dihapus. `MAPS_URL` di `lib/site.ts` dibiarkan. Dicek: `tentang-qa.mjs` 168/168, HTML ID/EN lewat Wi-Fi tanpa teks peta dan sumber. Server HP sekarang di port 3302 (3300 dan 3301 dipakai proses lain).
- Belum: review user, tes HP fisik, commit.

### 2026-11-28 (BJ2 Booking Jasa: storyboard approval dan ambil alih)

- User meminta approval dan takeover ditonjolkan di `/solusi/booking-jasa`, lalu memilih opsi B (Tonton 11 adegan). Sebelumnya 16 workflow RHC yang aktif dibaca ulang lewat MCP `n8n-kreatekno` (hanya dibaca). Ada 6 temuan workflow yang dilaporkan di chat dan tidak diubah.
- Riset serah terima ke manusia dan tombol persetujuan. Draf adegan 7 Persetujuan, 8 Ambil alih, 9 Rangkuman, beserta usulan Baca, ada di [BJ2](docs/plans/solusi/PLAN-BOOKING-JASA.md#8-bj2-approval-dan-ambil-alih-ditonjolkan-draf-28-nov-2026-menunggu-persetujuan).
- Keputusan user: urutan Persetujuan → Ambil alih → Rangkuman, klik pertama ditampilkan, skenario tambah cuci karpet, Baca memakai field yang ada.

### 2026-11-28 (BJ2 Booking Jasa: implementasi, commit dan push atas permintaan user)

- Tonton booking-jasa jadi 11 adegan (rel 8 node, 13 layar): Persetujuan (alasan, tekanan Dina berlaku, Rudi mendapat "Sudah diputuskan Dina"), Ambil alih (bubble staf dari HP, "AI diam 30 menit"), Rangkuman (usulan bertombol, baris jadi "Sofa + karpet"). Baca ID/EN diperbarui, termasuk koreksi FAQ booking hari yang sama. Rel `--nw` dibatasi lebar kotak supaya 8 node muat di tablet. Rincian di [BJ2 8.7](docs/plans/solusi/PLAN-BOOKING-JASA.md#87-hasil-implementasi-28-nov-2026).
- Dicek di build produksi (port 3200): `bj1-qa.mjs` 140/140, regresi `og5` 106/106, `ck1` 114/114, `rk1` 106/106, `fp1` 107/107. Typecheck, ESLint, Prettier, `logic.test.mjs` 31/31. Satu-satunya galat konsol berasal dari `/_vercel/insights/script.js` yang 404 di lokal. Frame desktop dan HP adegan 7–9 dicek visual (screenshot hanya di chat), lalu `.bj-req` diturunkan 18 px supaya pil keputusan tidak menempel ke bubble AI.
- Atas permintaan user, semua server Next lokal proyek ini (3000, 3100, 3200, 3300, 3302, 3318–3324) dihentikan. Setelah itu `site-prod-3200` dinyalakan untuk QA.
- Belum: build ulang dan cek visual setelah `.bj-req` diturunkan, QA S8 dan etalase (masih berjalan saat commit), tes di HP user.
- Setelah push: QA S8 1.320/1.320 dan etalase 114/114 lulus. Build ulang, `bj1-qa.mjs` 140/140 di `site-prod-3300`, dan adegan 7 desktop dicek: pil "Sudah diputuskan Dina" tidak lagi menempel ke bubble AI. Belum: tes di HP user.

### 2026-11-29 (Audit performa, loading, Lighthouse dan memori deploy Vercel; tanpa perubahan kode)

- Permintaan dari sesi induk: audit `https://kreatekno-website-3d.vercel.app/` (commit 373d050) dengan chrome-devtools-mcp, lalu laporan. Keputusan user: chrome-devtools-mcp **1.13.0** dipasang di lingkup project (`.mcp.json`, belum di-commit) dengan `--isolated --no-usage-statistics --no-performance-crux --memoryDebugging=true` (library baru, disetujui 29 Nov untuk tool lokal). CrUX dimatikan. HP Fast 4G + CPU 4x untuk 11 halaman, Slow 4G hanya Home, desktop tanpa throttle, 3 run dengan median. Lighthouse 1 run per halaman per perangkat.
- Laporan: [docs/PERF-AUDIT-2026-11.md](docs/PERF-AUDIT-2026-11.md). Alat baru (belum di-commit): `tools/perf-audit/vitals.mjs` (median Web Vitals lewat Playwright, preset throttle DevTools), `trace-breakdown.mjs`, `net-from-trace.mjs`. Hasil mentah di `tools/perf-audit/2026-11-29/` (trace, Lighthouse, heap ±250 MB), jangan di-commit.
- Temuan utama:
  - (1) **Memory leak:** setiap kembali ke Home lewat navigasi di dalam situs, dunia lama ±42 MB tertahan (+88,8 MB setelah 2 siklus tambahan Home ↔ Tonton). Penyebabnya listener `dispose` dari setiap `WebGLRenderer` tertinggal di tekstur bersama `DFG_LUT` milik three r186, ditambah `window.__takeUnlock`.
  - (2) Home HP baru bisa di-scroll di 9,5 s (Slow 4G 12,5 s dari batas 15 s), dengan ±2,5 s main thread menunggu link shader di `render()` pertama walaupun sudah ada `compileAsync`.
  - (3) Skrip Vercel Analytics 404 di semua halaman.
  - (4) Toko Solusi menggambar terus saat diam, dan `setSize` dipanggil setiap frame di 375 px (`Math.round` lawan `Math.floor`).
  - (5) LCP HP 0,99 sampai 1,67 s, desktop 0,33 sampai 0,54 s, CLS 0 di semua halaman. Lighthouse A11y 96 sampai 100, BP 96, SEO 92 (61 di halaman `noindex`).
- Belum: perbaikan kode (sengaja, menunggu keputusan), cek di HP Android user (FPS, panas, memori lewat `chrome://inspect`), skor Lighthouse Performance (tidak tersedia lewat MCP), dan data lapangan.

### 2026-11-29 (Perbaikan T1 audit performa: dunia 3D lama tertahan setelah pindah halaman; belum di-commit)

- Permintaan dari sesi induk: perbaiki T1 di [audit performa](docs/PERF-AUDIT-2026-11.md). Penyebab dicek di kode three r186: `initTexture()` memasang listener `dispose` di setiap tekstur yang di-upload, dan `renderer.dispose()` tidak melepasnya. Tekstur bersama `DFG_LUT` (tingkat modul, tidak pernah di-dispose) jadi menahan semua renderer beserta scene-nya. three 0.187.0 (30 Okt 2026) sudah memperbaikinya lewat `textures.dispose()` di `renderer.dispose()`. Keputusan user: workaround di r186 (opsi A), tanpa upgrade.
- Diubah: `world/core/dfgLut.ts` baru. `noteDFGLUT(renderer, scene)` di awal `dispose()` mencari LUT lewat uniform `dfgLUT` material PBR, dan `releaseDFGLUT()` setelah `renderer.dispose()` men-dispose LUT. Disimpan dalam Set karena heap build produksi sempat memuat dua LUT dengan prototipe berbeda. Dua baris ini dipasang di `dispose()` `world/index.ts`, `world/footer/office.ts`, `world/solusi/index.ts` dan `world/pustaka/index.ts` (`world/cast/lab.ts` alat dev, tidak diubah). `components/home/bootLock.ts`: `unlock()` menghapus `window.__takeUnlock` kalau isinya masih dirinya sendiri. `forceContextLoss()` tidak dipakai karena handler `webglcontextlost` Home bisa memicu fallback.
- Dicek di build produksi lokal (`site-prod-3300`, HP 375×812, tanpa `?hud`, chrome-devtools-mcp). Snapshot di `tools/perf-audit/2026-11-29-t1/` (tidak di-commit):
  - Langkah 4 audit persis (E1 → E3): **+0,73 MB** (sebelumnya +88,8 MB). Heap Tonton setelah GC 43 MB lalu 44 MB (sebelumnya 76 lalu 170 MB).
  - Varian dengan Home live di setiap siklus (scroll ke atas sebelum pindah), setelah helper memakai Set (G1 → G3): **+1,16 MB**. Di G3 ada 1 `DFG_LUT` dengan 1 listener dan 1 WebGL context hidup (footer office). `__takeUnlock` tidak ada lagi di `window` setelah boot.
  - Regresi: Home boot ke live di setiap kunjungan (ulang ±0,2 s), boot lock terpasang lalu dilepas, footer office tampil setelah LUT di-dispose berkali-kali, toko `/solusi` dan Pustaka `/artikel` tampil lewat navigasi di dalam situs. Kembali ke Home dari Pustaka menyisakan 1 WebGL context. Galat konsol hanya 404 Vercel Analytics (T3). Typecheck, ESLint dan Prettier lulus.
- Temuan lain (tidak diperbaiki, sudah ada di deploy 373d050): `router.back()` ke Home memulihkan scroll di dekat footer (±32.400 px di HP), lalu boot tertahan di `boot` dan jatuh ke `stills` di ±13 s. Akibatnya Home tidak pernah live setelah kembali dari halaman lain kalau sebelumnya di-scroll sampai bawah.
- Belum: tes memori di HP Android user (`chrome://inspect`), commit.

### 2026-11-29 (Investigasi: Home tidak live setelah `router.back()` dari halaman lain dengan scroll di footer; tanpa perubahan kode)

- Permintaan dari sesi induk: cari penyebab temuan di entri T1. Diukur di build produksi lokal (`site-prod-3300`, port 3301 karena 3300 terpakai), HP 375×812, Playwright per 0,5 s: Home live → scroll sampai footer (scrollY 32.426) → `router.push("/solusi/order-grup")` → `router.back()`.
- Hasil: scroll dipulihkan di 32.426, take di luar layar (`bottom` −230 px), IntersectionObserver take melapor `false`. Semua langkah boot selesai dalam ±1,4 s (`world:sets` sampai `world:hands`), tetapi `compile`, `blur`, `draw` dan `take:live` tidak pernah datang. Bar tertahan 59%, `data-booting` aktif, lalu `stills` di 15,2 s.
- Penyebab: `HomeTake` memanggil `world.setRunning(false)` saat take tidak terlihat. Di `frame()` (`world/index.ts`) gerbang `if (!needsRender || !running) return` ada sebelum `drawWarm` (penutup `warm()`) dan sebelum `onReady`. `warm()` pertama menunggu `drawWarm`, `warm(true)` terantai di belakangnya, jadi boot tidak bisa selesai selama take di luar layar. Sementara itu boot lock menahan wheel dan sentuhan, sehingga pengunjung juga tidak bisa scroll ke atas untuk membukanya. Dunia tidak menunggu set di posisi akhir.
- Bukti: varian `scrollTo(0,0)` di detik 2,5 → live di 3,0 s. Varian simulasi (IO dianggap terlihat selama `boot`) → live di 2,7 s dengan scroll tetap di footer.
- Usulan (belum diimplementasi, menunggu konfirmasi): di `HomeTake.tsx` saja, `setRunning(visible || current === "boot")`, lalu `setRunning(visible)` di `onReady`. `world/index.ts` tidak disentuh.
- Belum: implementasi, cek scroll ke atas dari footer setelah live (set ujung take), desktop dan tablet.

### 2026-11-29 (Perbaikan: Home live setelah `router.back()` dengan scroll di footer; belum di-commit)

- Disetujui user: usulan dari entri investigasi di atas. Diubah hanya `components/home/HomeTake.tsx`: IntersectionObserver menyimpan `visible` dan memanggil `setRunning(visible || current === "boot")`, lalu `onReady` memanggil `setRunning(visible)`. `world/index.ts` dan perubahan T1 tidak disentuh.
- Dicek di build produksi lokal (`site-prod-3300`, port 3301), urutan yang sama (live → footer → `/solusi/order-grup` → `router.back()`):
  - HP 375×812: live di 3,1 s dan 2,5 s dengan scroll tetap 32.426 (sebelumnya `stills` di 15,2 s). Satu run pertama setelah build 13,8 s karena seluruh boot lambat (`world:sets` 2,9 s, biasanya 0,25 s). Setelah live, take menggambar 0 draw call dalam 2 s di footer (take di luar layar).
  - Tablet 768×1024: live di 4,0 s. Desktop 1440×900: live di 3,6 s. Di dua viewport ini ujung take masih terlihat di atas footer (bottom 289 dan 175 px), jadi take memang menggambar.
  - Visual HP: scroll dari footer ke ujung take menampilkan epilog K16, lalu naik ke kelas dengan copy TV benar.
  - Regresi: kembali dengan scroll di atas, live di 2,0 s (HP) dan 1,8 s (desktop). Kunjungan pertama live di 4,7 s dan 3,8 s.
  - Typecheck, ESLint dan Prettier lulus.
- Belum: tes di HP Android user, commit.

### 2026-11-29 (Audit T4: pembulatan ukuran kanvas di toko Solusi dan Pustaka; tanpa issue GitHub)

- Permintaan user: kerjakan perbaikan bug T4 saja. Pembatasan render saat diam tidak dikerjakan, dan etalase tetap 3D (bukan HTML) atas saran yang disetujui user.
- Diubah: `site/world/solusi/index.ts` dan `site/world/pustaka/index.ts`, fungsi `size()`. Perbandingan `canvas.width/height` sekarang memakai `Math.floor(inner × dpr)`, sama seperti `renderer.setSize`. Sebelumnya `Math.round` tidak pernah cocok di lebar ganjil dengan DPR 1,5 (375 dan 393 px), sehingga `setSize` dipanggil di setiap frame yang digambar.
- Dicek (salinan `site/` di scratchpad dibangun dengan `npm ci` + `next build`, disajikan di port 3410 supaya `.next` server tes HP di 3300 dan 3301 tidak tertimpa; termasuk perubahan T1 dan stills yang belum di-commit). Hitungan diam 3 s dengan `tools/perf-audit/idle-draws.js`, deploy dibanding lokal:
  - HP 375×812: `/solusi` turun dari 162 ke 0 `setSize` (fps idle tetap 27, draw call ±1.550). `/artikel` turun dari 702 ke 0 `setSize`, dari 702 ke 162 clear, dan dari 12.202 ke 2.754 draw call.
  - Desktop 1440×900: `/solusi` 0 `setSize` dan toko tampil normal.
  - Konsol hanya berisi 404 analytics lokal. Typecheck, ESLint dan Prettier lulus.
  - Catatan audit T4 di `docs/PERF-AUDIT-2026-11.md` dikoreksi: di `/solusi` bug ini tidak memaksa render penuh.
- Belum: tes di HP Android user, dan commit (bersama atau terpisah dari T1 dan stills sesuai keputusan user).

### 2026-11-29 (Pemeriksaan dan rencana perbaikan 9 item)

Rencana ini merujuk pada kode di `site/`, HTML dari build lokal yang tersedia, dan pengukuran ulang lintasan burung dengan fungsi Three.js proyek. Percobaan membuka preview lokal terhambat pemuatan modul native SWC dan akses loopback. Perbaikan aplikasi dan verifikasi visual di HP fisik masih tertunda.

#### 1. Burung melompat di Home pada HP

- `world/sets/sky.ts` menghitung batas terbang per burung dan memakai waktu total untuk mengulang posisi dengan modulo. `world/index.ts` menghitung ulang batas dan kecepatan saat ukuran panggung berubah. Titik ulang juga ditentukan dari pusat burung di kamera K0, sehingga sayap dan pergeseran saat kamera turun perlu ikut diperiksa.
- Pada sampling dengan ukuran tetap di enam viewport HP, satu tablet, dan satu desktop, perpindahan ke awal lintasan terjadi di luar frame pada posisi kamera yang diperiksa. Dalam simulasi perubahan tinggi dari 915 ke 855 px pada lebar 412 px sekitar detik 49,25, penghitungan ulang lintasan memindahkan pusat burung kedua dari x ≈ 460 px ke x ≈ 1 px. Dengan perubahan kamera saja, pusatnya masih di luar tepi kanan pada x ≈ 445 px. Pemicu laporan di HP fisik masih perlu dikonfirmasi.
- Rekam posisi burung per frame, waktu render, ukuran panggung, dan posisi scroll saat diam, saat toolbar HP berubah, dan saat maju-mundur K0–K1. Pertahankan posisi lintasan saat menghitung ulang ukuran, lalu izinkan pengulangan ketika seluruh siluet berada di luar kamera aktif. Gunakan proyeksi Three.js untuk mengecek batasnya. [Dokumentasi `Vector3.project`](https://threejs.org/docs/pages/Vector3.html#project)
- Lulus bila lintasan berlanjut mulus selama beberapa siklus pada Android dan Safari iOS, termasuk saat scroll cepat, pergantian orientasi, atau kembali ke tab. Bandingkan dengan baseline desktop dan mode hemat.

#### 2. Logo Dance School dan Kringmie

- `lib/clients.ts` dipakai oleh About dan plakat Home K9b. HTML build ID/EN memperlihatkan 13 logo di masing-masing tempat. Nama yang tersimpan untuk “kringme” adalah “Kringmie”.
- Hapus kedua entri dari daftar bersama. Rapikan baris terakhir pada plakat dan kisi About agar 11 logo tersisa tersebar rapi. Perbarui ekspektasi `tools/render/issue34.mjs` dan `tools/legal/tentang-qa.mjs`. Periksa plakat live, stills dengan overlay HTML, dan tampilan tumpuk pada HP dan desktop.

#### 3. Lencana Official Partner Odoo

- Lencana ada di `AboutPage.tsx` dan footer global `Footer.tsx`. HTML build menunjukkan keduanya di About dan satu lencana footer di halaman lain yang diperiksa.
- Hapus kedua blok, rapikan kisi footer dan bagian “Dipercaya oleh”, lalu bersihkan terjemahan dan referensi aset lencana yang sudah tak dipakai. Periksa ID/EN pada HP dan desktop agar footer dan Kantor mini tetap tersusun rapi.

#### 4. Etalase Artikel

- Pustaka menggunakan kamera bersama dari `world/meja/kamera.ts` dengan proyeksi ulang untuk mengunci bibir meja. Teks hero adalah HTML di atas kanvas. Tombol X berada di posisi tetap di viewport, terpisah dari kartu pinjam.
- Turunkan posisi kamera, setel ulang sudut bidik, dan sesuaikan tata letak hero agar kepala dan bahu Andi berada di atas area tulisan pada HP. Di layar lebar, tempatkan karakter dan judul di area masing-masing. Kalibrasikan kamera dan posisi teks secara bersamaan agar meja tetap masuk frame.
- Tempelkan X di pojok kanan atas kartu pinjam. Saat kartu diganti oleh hasil, tampilkan tindakan tutup pada panel hasil. Uji tombol sentuh, `Escape`, fokus kembali ke pemicu, dan akses ke kontrol formulir saat keyboard HP terbuka. [Panduan keyboard dan tombol tutup W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- Jalankan QA Pustaka dengan dan tanpa WebGL. Bandingkan hero dan alur pencarian pada HP, tablet, dan desktop dalam ID/EN.

#### 5. Etalase Solusi

- Solusi memakai kamera yang sama dengan Pustaka. X pada mode Cari menempel ke viewport, dan gaya `.panel-close` juga dipakai oleh mode Kartu. Set toko sudah punya mesin kasir, rak stok, dan lampu. Papan HTML fallback bertuliskan “Kreatekno Solution Shop” dan set WebGL belum memiliki papan nama.
- Terapkan framing seperti Artikel, lalu ukur dengan tinggi dan pose Heru. Pastikan kepala dan bahu berada di atas tulisan di HP. Tempelkan X pada struk Cari dan sediakan tombol tutup pada panel hasil. Uji struk yang dapat digulir, layar pendek, dan mode Kartu karena berbagi gaya tombol.
- Tambahkan papan “Kreatekno Supermarket” di area kasir dengan bahasa visual papan Perpustakaan. Tampilkan nama yang sama di fallback. Usulan properti awal ialah pemindai barcode dan satu-dua barang kecil. Gunakan antrean pose Heru untuk gerak idle pendek memindai barang, dengan gerak berhenti saat pencarian, kartu, interaksi karakter, panggung keluar layar, atau `prefers-reduced-motion` aktif.
- Ganti “Mulai Cari” dan “Mulai Kartu” di blok “Belum tahu mulai dari mana?” dengan satu `WhatsAppButton` berlabel “Konsultasi gratis” dan sesuaikan teks pengantarnya. Gunakan QA Etalase untuk mengecek kamera, properti, klik WhatsApp, batas performa, serta alur Cari dan Kartu.

#### 6. Teks “angka contoh” dan “kutipan contoh” di detail Solusi

- `SolutionDetail.tsx` menampilkan kedua label dari `detail-copy.ts` di mode Baca. Mode Tonton punya teks serupa di `CeritaScroll.tsx` dan salinan per cerita, sehingga satu perubahan komponen belum mencakup semuanya.
- Hapus frasa yang diminta dan padanan EN. Tinjau asal angka dan kutipan sebelum tayang. Untuk data ilustratif yang belum punya sumber, gunakan deskripsi hasil kualitatif di Baca dan pertahankan konteks “Simulasi alur” untuk data yang diperlukan oleh adegan Tonton. Gunakan angka dan kutipan sebagai bukti hasil jika sumber dan izin publikasinya tersedia.
- Audit 17 detail dalam ID/EN, mencakup Baca dan Tonton, judul hasil, atribusi kutipan, dan celah spasi setelah penghapusan teks.

#### 7. About dimulai dari Sekilas Kreatekno

- Blok “Partner AI untuk UMKM” di `AboutPage.tsx` saat ini memuat H1, gambar fasad, daftar singkat, dan dua CTA. “Sekilas Kreatekno” berada tepat di bawahnya sebagai awal bagian cerita.
- Hapus seluruh blok hero. Jadikan judul bagian Sekilas sebagai H1, atur jarak awal di bawah navbar, dan bersihkan gaya serta salinan khusus hero. Periksa urutan heading, metadata halaman, dan konten pertama pada HP dan desktop di kedua bahasa.

#### 8. CTA “Ketemu langsung”

- Ada dua tombol dengan `intent="meet"`, keduanya di About. Tombol pertama hilang bersama hero dan tombol kedua ada di kartu kantor. Kebijakan Privasi ID/EN juga menyebut tombol tersebut secara eksplisit.
- Hapus CTA kartu kantor, lalu cek pemakaian `WaIntent`, label dan pesan WhatsApp yang terkait sebelum membersihkannya. Selaraskan penyebutan nama tombol di Kebijakan Privasi. Uji semua CTA konsultasi yang terlihat dan cek transisi kartu alamat setelah tombol dihapus.

#### 9. Item navbar “Cara kerja”

- Menu header desktop, menu HP, dan footer memakai `NAV_ITEMS`. Tautannya menuju `/#cara-kerja` yang diproses oleh `HomeTake.tsx`.
- Keluarkan item dari daftar yang dirender header desktop dan menu HP, termasuk daftar menu fallback. Batasi perubahan ke navbar agar footer dan tautan langsung ke beat Home tetap bisa dipakai. Periksa navigasi keyboard, tata letak pada ambang desktop/HP, dan label “How it works” pada versi EN.

Urutan pengerjaan yang diusulkan. Mulai pengukuran HP untuk item 1 sejak awal. Kerjakan perubahan konten dan navigasi item 2, 3, 6, 7, 8, dan 9 dalam satu tahap. Kerjakan item 4 dan 5 bersama karena berbagi kamera serta pola pencarian. Akhiri dengan build produksi dan QA ID/EN pada viewport HP, tablet, dan desktop.

### 2026-11-29 (Perbaikan item 1: lintasan burung Home)

- `site/world/sets/sky.ts` menyimpan jarak terbang setiap burung. Resize menyesuaikan batas dan kecepatan lintasan. Jarak yang sudah ditempuh dan dorongan saat scroll K0–K1 dipertahankan. `site/world/index.ts` menjalankan animasi setelah kamera aktif diperbarui dan membatasi langkah gerak setelah jeda render.
- Burung kembali ke awal lintasan ketika titik sebelum dan sesudah perpindahan beserta sayap berada di luar kamera aktif. Batas lintasan dihitung dengan bidang pandang kamera K0 agar burung yang posisi awalnya terpotong di HP sempit tetap punya lintasan yang sesuai.
- Uji simulasi resize 412×915 → 412×855 pada detik 49,25. Sebelum perbaikan, posisi burung kedua mundur 6,569 m dalam satu frame. Pada versi baru, burung maju 0,011 m. Simulasi 65 detik per skenario di delapan viewport pada 30 dan 20 fps mencakup perubahan tinggi layar, scroll K0–K1 bolak-balik, dan jeda render. Seluruh 381 pengulangan lintasan terjadi di luar bidang pandang.
- Playwright pada Home EN menguji viewport 412×915 dan 375×812 (`?hemat`), masing-masing dengan empat perubahan tinggi, serta desktop 1280×720 (`?hemat`, GPU). Ketiganya lulus scroll turun-naik. Seluruh 13 pengulangan lintasan yang terekam terjadi di luar frame. Preview dev ID mengalami redirect berulang sehingga pengujian browser memakai Home EN, yang memuat dunia 3D yang sama.
- `npm run typecheck`, ESLint dan Prettier untuk kedua berkas kode lulus. Tes di HP fisik masih diperlukan untuk mengonfirmasi gejala awal.

### 2026-11-29 (Perbaikan item 2: logo di About dan papan Home)

- Dance School dan Kringmie dikeluarkan dari `site/lib/clients.ts`, sumber 11 logo di bagian “Dipercaya oleh” pada About dan papan depan kantor Home K9b. Plakat portrait menampilkan 6+5 logo. Untuk plakat desktop dan mode tumpuk, baris terakhir dipusatkan. Baris terakhir About juga dipusatkan pada susunan 2, 3, dan 5 kolom.
- Build produksi, ESLint, Prettier, sintaks kedua skrip QA, dan `git diff --check` lulus. Keempat HTML Home dan About ID/EN dari build memuat 11 logo dan tidak memuat kedua nama yang dihapus. Ekspektasi jumlah dan nama diperbarui pada `tools/render/issue34.mjs` dan `tools/legal/tentang-qa.mjs`.
- Playwright memverifikasi enam kombinasi About (HP, tablet, desktop × ID/EN) dan delapan kombinasi fallback Home (HP dan desktop × stills tanpa WebGL dan mode tumpuk × ID/EN). Baris terakhir terpusat dengan selisih maksimal 0,5 px. Pada delapan kombinasi plakat 3D K9b (empat viewport × ID/EN), semua 11 logo dimuat dan berada di dalam batas panel.
- Preview lokal mengalami redirect berulang dan sesekali reset saat memproses rute yang ditulis ulang oleh proxy. Playwright memakai dokumen HTML yang dihasilkan build pada rute tersebut. Skrip plakat lama masih menandai urutan batas panel desktop dan ukuran teks checklist tablet. Pengukuran A/B menunjukkan batas atas panel logo dan batas bawah panel teks desktop sama persis dengan susunan awal 13 logo, lalu verifikasi difokuskan pada area logo.

### 2026-11-29 (Perbaikan item 4 dan 5: Etalase Artikel dan Solusi)

- Kamera hero kedua etalase turun. Kanvas diberi area sendiri di atas tulisan pada lebar hingga 960 px. Di desktop, tulisan dan karakter berdampingan. Bibir meja tetap 8 px dari tepi area 3D.
- X menempel pada struk Cari atau kartu Tanya pustakawan, lalu berpindah ke panel hasil saat pencarian dijalankan. Fokus kembali ke tombol pembuka saat ditutup. Tombol Escape juga menutup ringkasan terpilih sebelum menutup pencarian. Formulir yang tertutup di dunia 3D dikeluarkan dari urutan Tab.
- Meja Solusi memakai papan “Kreatekno Supermarket” dengan gaya papan Perpustakaan. Heru mengangkat kotak barang, melewatkannya di pemindai, dan meletakkannya kembali saat etalase sedang diam. Pemindai dan kantong belanja terlihat di area kasir. Aksi berhenti saat panggung keluar layar, masuk Cari/Kartu, kasir diklik, atau reduced motion aktif.
- Blok “Belum tahu mulai dari mana?” memakai satu tombol “Konsultasi gratis” yang membuka opsi kontak Solusi, termasuk WhatsApp. Jalur Kartu tetap tersedia di hero. Skrip QA dan render memakai selector baru untuk tombol pencarian ulang dan X.
- Build produksi dengan 75 halaman, TypeScript, ESLint, Prettier, dan sintaks delapan skrip QA lulus. Playwright memeriksa 20 kombinasi hero (dua etalase × ID/EN × lima viewport), 12 alur pencarian termasuk empat fallback tanpa WebGL, dan empat skenario viewport dipendekkan saat formulir digulir. Ukuran terkecil 320×568. Semua hero lulus anggaran < 60 draw call dan < 80 ribu segitiga. Puncak yang teramati 54 draw call dan 28.206 segitiga.
- Di browser, gerak pemindai Heru terlihat dan berhenti saat masuk Cari atau mengaktifkan reduced motion. CTA membuka opsi kontak ID/EN, dan Kartu tetap bisa dibuka dari hero. Render kedua etalase pada 390×844 diperiksa secara visual. Uji memakai HTML build untuk melewati redirect berulang pada preview lokal. HP fisik masih belum diuji.

### 2026-11-30 (Lebar tombol konsultasi etalase Artikel)

- Tombol “Konsultasi gratis” pada bagian bawah Artikel diratakan ke kiri di dalam grid agar lebarnya mengikuti isi seperti di Solusi. Pada viewport 390 px, lebar tombol Artikel turun dari 358 px menjadi 195,52 px.
- Playwright lewat server port 3300 mengukur kedua tombol pada viewport 320, 390, 768, dan 1280 px. Ukurannya sama di tiap bahasa, yaitu 195,52 × 48 px di ID dan 203,42 × 48 px di EN. Build produksi dan Prettier lulus. Server port 3300 dimuat ulang dengan build ini.

### 2026-11-30 (Gerak tangan kasir di atas pemindai)

- Pada lintasan lama, pergelangan terlalu rendah saat Heru menyilang ke pemindai. Uji geometri pada 60 fps mencatat 43 frame dengan tangan, lengan, atau kotak yang berpotongan dengan pemindai.
- Heru sekarang mengangkat tangan dari belakang meja, meraih kotak dari atas, mengangkatnya, memindai, lalu mengembalikannya sebelum menarik tangan. Kotak baru mengikuti tangan setelah diangkat. Lampu menyala saat kotak berada di atas pemindai. Saat Heru disentuh di tengah gerakan, kepala dan wajah bereaksi sementara tangan menyelesaikan urutan.
- Simulasi rig asli pada 12, 20, 30, dan 60 fps memeriksa jaring tangan dan lengan serta batas kotak terhadap pemindai dan permukaan meja. Semua skenario lulus, termasuk sentuhan saat memindai pada 20 dan 60 fps. Celah terkecil antara kotak dan pemindai yang terukur sekitar 37 mm.
- Build produksi, ESLint, dan Prettier lulus. Playwright lewat port 3300 memeriksa urutan gerak di 390×844 dan 1280×720. Sentuhan saat memindai menjaga pegangan kotak, reduced motion mengembalikan Heru ke pose diam, dan mode Cari menyembunyikan properti kasir. Frame pemindaian diperiksa secara visual di kedua viewport. Server port 3300 aktif dengan build terbaru.

### 2026-11-30 (Kasir memindai kotak dengan dua tangan)

- Heru mulai dari pose diam, mengapit sisi kiri dan kanan kotak, mengangkatnya ke pemindai, lalu meletakkannya di depan tas belanja. Kedua telapak dan kotak mengikuti satu lintasan. Setelah dilepas, kotak tetap di tempat hingga halaman dimuat ulang.
- Simulasi pada 12, 20, 30, dan 60 fps memeriksa tangan, lengan, serta kotak terhadap pemindai, meja, dan tas. Seluruh lintasan bebas benturan, termasuk saat Heru disentuh di tengah pemindaian. Jarak terdekat kotak ke bagian atas pemindai sekitar 14 cm saat melintas.
- Build produksi, ESLint, dan Prettier lulus. Playwright pada 390×844 dan 1280×720 memeriksa pegangan, lampu pemindai, penempatan akhir, dan mode Cari. Pengujian juga mengonfirmasi kotak tetap di tempat saat kembali dari Cari dan reduced motion melewati gerakan. Frame pemindaian dan penempatan diperiksa secara visual di kedua viewport. Preview port 3300 aktif.

### 2026-11-30 (Pemulihan gerakan kasir awal)

- Dua revisi gerakan kasir dibatalkan sesuai permintaan. Pose tangan kanan, jeda pengulangan, posisi awal kotak dan tas, serta interaksi sentuhan dipulihkan dari catatan implementasi Etalase Solusi. Kotak kembali ke posisi awal setiap siklus. Lintasan asli juga memulihkan kemungkinan tangan berpotongan dengan pemindai.
- Build produksi, ESLint, dan Prettier lulus. Playwright mengonfirmasi urutan pemindaian dan pengembalian kotak pada 390×844 dan 1280×720. Mode Cari diuji di ukuran HP, sedangkan pengulangan dan reduced motion diuji di desktop. Preview port 3300 aktif.

### 2026-11-30 (Perbaikan item 3, 6, 7, 8, dan 9)

- Lencana Official Partner Odoo dihapus dari Tentang dan footer global. Kisi footer dirapikan agar logo, tautan, kontak, dan kantor mini tetap tersusun.
- Bagian Sekilas Kreatekno menjadi pembuka dan judul utama halaman Tentang. CTA Ketemu langsung dihapus bersama label dan pesan WhatsApp-nya. Penyebutan tombol di Kebijakan Privasi ID/EN disesuaikan. [Panduan hierarki judul W3C](https://www.w3.org/WAI/tutorials/page-structure/headings/)
- Detail Solusi menghapus blok angka dan kutipan contoh di bagian Baca. Ringkasan hasil dan tabel sebelum–sesudah menyampaikan perubahan secara kualitatif. Bagian Tonton memakai konteks simulasi untuk adegan dan angka yang ditampilkan.
- Tautan Cara kerja dihapus dari navbar desktop dan menu HP. Footer tetap dapat membawa pengunjung ke bagian Cara kerja di Home.
- Build produksi 75 halaman, TypeScript, ESLint, Prettier, dan 31 tes logika Solusi lulus. Playwright memeriksa 34 halaman detail, mencakup 17 solusi dalam ID dan EN. Halaman Tentang dan navbar diuji dalam kedua bahasa pada lebar 375, 768, 960, 961, dan 1280 px. Kantor mini footer, tautan konsultasi, penutupan menu dengan Escape, dan kedua halaman Kebijakan Privasi juga diperiksa. Preview port 3300 aktif.

### 2026-12-02 (Foto testimoni Home)

- `main` lokal sudah sinkron dengan `origin/main` di `bbbe1fd`. Foto Abdul Aziz Azhari (Riau Home Cleaning), Wisnu (Nextive Gaming), dan Lily Sofrina (Jafa Indo Corpora) terpasang di polaroid K6, mode tumpuk, dan dialog cerita ID/EN. Ketiga WebP berukuran total sekitar 120 KB.
- Build produksi 75 halaman, TypeScript, ESLint, dan Prettier lulus. Playwright memeriksa ketiga foto beserta nama dan dialog di adegan 3D desktop (ID) dan HP (EN), mode tumpuk desktop dan HP dalam kedua bahasa, serta fallback tanpa WebGL di desktop (EN). Pengujian ID memakai HTML hasil build karena rute `/` pada preview lokal mengembalikan redirect.

### 2026-12-03 (Animasi Reels distributor air)

- Sembilan adegan Three.js memakai karakter Bu Dewi dan Sinta dari website. Sumber animasi, naskah, serta proses render lokal ada di `tools/render/order-film/`. Hasilnya `assets/campaign/dari-owner-ke-ai.mp4`, dengan narasi sintetis bahasa Indonesia dan subtitle.
- Pratinjau sembilan adegan diperiksa. Video akhir 720 × 1280, 24 fps, durasi 69,71 detik. Seluruh 1.673 frame dan audio AAC berhasil didekode. Video tersedia untuk review tim.

### 2026-12-03 (Reels layar penuh)
- Kamera dan overlay diubah untuk kanvas 9:16 penuh. Label Distributor / Pekanbaru dihapus. Pratinjau visual tanpa audio tersedia di `assets/campaign/owner-vertikal-visual.mp4`.
- Sumber render menyiapkan narasi Sulafat per adegan. Audio final menunggu akses Gemini.
- Narasi Sulafat bahasa Indonesia sudah dirender untuk sembilan adegan. MP4 final `assets/campaign/owner-vertikal-sulafat.mp4` berukuran 720 × 1280 dan berdurasi 92,125 detik. Seluruh 2.211 frame dan audio AAC berhasil didekode.

### 2026-12-03 (Skill produksi Reels)

- Aset dan rig yang diperlukan disalin ke repo mandiri `D:/Danslab/kreatekno-reels`. Katalog Codex mengenali `kreatekno-reels` sebagai skill pengguna yang aktif.
- Uji ide laundry dengan dua pelanggan bernama Rina menghasilkan naskah, lima adegan vertikal, suara Indonesia Sulafat, dan MP4 H.264/AAC 720 × 1280 berdurasi 35,96 detik.

### 2026-12-07 (Plan Tentang 3D: museum dengan Wildan; tanpa perubahan kode)

- Permintaan user: hero Tentang berisi Wildan penjaga museum dalam 3D (seperti Andi di Artikel dan Heru di Solusi), section di bawahnya lantai museum dari HTML, acuan artefak "Tentang Kreatekno: Museum v3".
- Dibaca: artefak (hero balkon dengan Wildan CSS, Lantai 4 → 1 dan Lobi, tombol lift; copy-nya sama dengan `pages.about` sekarang), `AboutPage.tsx`, `PLAN-PUSTAKA.md`, `world/meja/`, `cast/wildan.ts`.
- Jawaban user: baju ikut artefak (atasan hitam, lanyard, papan klip), hero balkon, pemandu tanpa mode (menoleh dan menunjuk saat scroll pertama), lantai ikut artefak penuh.
- Riset: three tetap 0.186.1; scroll-driven animations baru Baseline sejak Firefox 159 (dipakai hanya di `@supports`); pola scrollspy dengan `aria-current` dihapus di tautan tidak aktif. Tanpa library baru.
- Dibuat: `docs/plans/tentang/PLAN-MUSEUM.md` (M0–M4), baris tahap 17.
- Belum: persetujuan plan, implementasi.

### 2026-12-07 (Tentang 3D M0: audit dan baseline; tanpa perubahan kode situs)

- Plan Museum disetujui user ("Setuju, mulai M0").
- Rilis: three `latest` 0.187.0 (sudah dikenal), tetap 0.186.1. Next.js 16.4.6 dan 16.5.0 tersedia tanpa advisory baru setelah 16.4.5; tidak diubah.
- Baru: `tools/museum/wildan-home.mjs` (render Wildan Home K8, K9.1, K11, K12 pc/hp, `record`/`compare`). Diubah: `tools/pustaka/p5-budget.mjs` menerima `LCP_PATHS`.
- Dicek (build produksi port 3200): Wildan Home dua run sama dalam toleransi (5/8 identik, sisanya ≤ 0,010%), lab Wildan dua run identik, `solusi-baseline` direkam (bibir 8 px di 11 viewport), `solusi-tokoh` direkam, `etalase-qa` 114/114, `p5-qa` 315/315, `tentang-qa` 178/178, LCP HP lab `/tentang` 912 ms, `/artikel` 1.012 ms, `/solusi` 1.444 ms. Rincian di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 6.
- Belum: review M0, M1.

### 2026-12-07 (Tentang 3D M1: lantai museum HTML dan balkon CSS)

- M0 disetujui ("Setuju, mulai M1"). Keputusan user: lift di bawah 980 px jadi pil horizontal di bawah layar.
- Diubah: `site/components/about/AboutPage.tsx` (balkon + Lantai 4, 3, 2, 1, Lobi + CTA), `about.css` (ditulis ulang, awalan `mu-`), `site/messages/{id,en}.json` (`pages.about.museum`), `tools/legal/tentang-qa.mjs`. Baru: `site/components/about/MuseumLift.tsx`, `tools/museum/m1-shots.mjs`.
- Dicek (build produksi): `tentang-qa` 248/248, Wildan CSS tidak menimpa teks hero di 360–1180 px, LCP HP lab `/tentang` 1.032 ms, typecheck, ESLint seluruh situs, Prettier, `next build`. Rincian di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 7.
- Belum: review user, tes HP fisik (server `site-prod-3300`), commit.

### 2026-12-07 (Museum M2, Wildan penjaga museum)

- M1 disetujui. M2 selesai teknis, menunggu review.
- `site/world/cast/wildan.ts` membagikan badan, wajah, rambut, kaki dan pembuat lanyard. Varian baru `wildanPenjaga.ts` dan `penjagaPose.ts` memuat atasan hitam, kartu dan papan klip di tangan kiri. `lab.ts` mendaftarkan enam pose beserta interaksi klik. `site/world/index.ts` memperbarui cache pose luar setelah kru diposisikan ulang untuk memulihkan frame K11.
- Lab Wildan Home 6/6 byte-identik dengan M0. Home 8/8 lulus (5 identik). Penjaga memakai 14.642 segitiga pada kualitas penuh dan 9.258 pada mode hemat, satu draw call dan satu atlas. Median pembangunan kualitas penuh 89 ms (7 sampel). Build 75 halaman, typecheck, ESLint, Prettier dan QA Tentang 248/248 lulus.
- Sepuluh perbandingan sudut dan pose, ringkasan serta acuan tim ada di scratchpad `m2/`. Detail hasil ada di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 8. Masih menunggu persetujuan model dan kerah bulat, integrasi balkon M3, tes HP fisik.

### 2026-12-07 (Museum M2, perbaikan pinggang, bahu dan tengkuk penjaga)

- Di `site/world/cast/wildanPenjaga.ts`, kelim menutup sabuk hingga bagian atas kaki celana, pangkal lengan membulat di pusat sendi dan belakang rahang memakai warna kulit. Empat sudut, enam pose serta perbandingan sebelum dan sesudah tersedia di scratchpad `m2/` dan `m2/fix/`. Wajah dari depan identik pada potongan kepala yang dibandingkan.
- Build produksi 75 halaman. Enam PNG lab Wildan lama identik byte demi byte dengan M0. Home lulus 8/8 di PC dan HP (5 identik, selisih maksimum 0,00167%). Penjaga memakai 14.834 segitiga pada kualitas penuh dan 9.394 pada mode hemat dengan 1 draw call pada keduanya.
- Typecheck, ESLint seluruh situs dan Prettier pada file penjaga lulus. Pemeriksaan Prettier seluruh situs masih menandai 41 file di luar perbaikan ini. Rincian geometri dan bukti visual ada di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 8.5. Review visual user dan tes HP fisik masih menunggu.

### 2026-12-07 (Museum M3 bagian 1, greybox balkon 3D)

- M2 disetujui, termasuk kerah bulat dengan bidang V. Status M3: **greybox selesai, menunggu review**. Hero Tentang ID dan EN memakai set balkon baru, kamera meja dan pengendali pose idle. Render pertama menggantikan panggung CSS dengan crossfade 300 ms. Fallback tanpa WebGL, kehilangan konteks, reduced motion dan kembali dari lantai HTML sudah dicek.
- Build produksi 75 halaman. Bibir depan pagar 8,000 px pada lima viewport di kedua bahasa. Hero memakai 18 draw call, 16.042 segitiga pada desktop/tablet dan 10.602 pada HP. Empat chunk dunia berjumlah 183,9 KiB gzip. Median pembangunan Wildan 77 ms dan median LCP HP 1.080 ms.
- Baseline Solusi 11 viewport cocok dalam toleransi, Etalase lulus 114/114, Pustaka 315/315. Enam PNG lab Wildan Home identik byte demi byte dan delapan frame Home lulus ambang M0. Bukti visual di scratchpad `m3/`, angka dan hasil regresi selengkapnya di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 9.
- Review ukuran Wildan dan bukaan pagar mendahului gerak scroll, kursor tangan, serta cahaya dan material final. Tes HP fisik menunggu M4.
- Pada build akhir, pose kasir desktop dan HP cocok dengan M0 dan QA Tentang lulus 248/248 menggunakan alat semula. Typecheck, ESLint dan Prettier pada lima file aplikasi lulus. Prettier seluruh situs masih menandai 41 file lama. Server di port 3200 sudah dihentikan.

### 2026-12-08 (Museum M3 bagian 2, gerak dan material)

- User menyetujui greybox balkon beserta skala Wildan dan bukaan pagar. Wildan membaca dan melirik, menoleh lalu menunjuk sekali saat scroll mencapai 12 px, serta bereaksi saat diklik atau disentuh. Reduced motion memakai pose baca diam. Atasan hitam mendapat cahaya tepi dan isi, lampu gantung menerangi dinding, dan material balkon sudah final.
- Build produksi 75 halaman. Di empat render ID/EN, bibir pagar 8,000 px, 18 draw call, 16.042 segitiga di desktop/tablet dan 10.602 di HP. Dunia 184,4 KiB gzip, bangun Wildan median 82 ms, LCP HP lab median 1.136 ms. Server port 3200 sudah dihentikan.
- Regresi bergiliran lulus. Enam PNG lab Wildan identik, Home 8/8, baseline dan pose Solusi cocok, Pustaka 315/315, Etalase 114/114 dan Tentang 248/248. Typecheck, ESLint dan Prettier lulus pada lingkup perubahan aplikasi.
- M3 **selesai teknis, menunggu review** gerak dan keterbacaan bahu pada HP. M4 serta tes HP fisik belum dimulai. Detail di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 10, gambar untuk chat di scratchpad `m3b/`.

### 2026-12-08 (Museum M4, QA dan pengerasan)

- Codex mengerjakan M4 lewat CLI. Kredit workspace Codex habis sebelum laporan akhir, jadi Claude menyelesaikan pemeriksaan dan catatan ini.
- `tools/museum/m4-qa.mjs` baru: 11 viewport ID/EN untuk bibir pagar, Wildan utuh di panggung, lift dan keyboard, axe, reduced motion, tanpa WebGL, kehilangan konteks, pindah rute sebelum dunia siap, dan console. Semua lulus.
- Yang diperbaiki:
  - Posisi Wildan di HP (telapak keluar panggung).
  - Jalur fokus tombol turun dan lift.
  - Kanvas lama yang tersisa saat pindah rute.
  - Label pemilih bahasa: "ID (Bahasa Indonesia)", berlaku di semua halaman.
- Yang dikembalikan: perubahan Codex pada `tools/render/issue34.mjs` (kegagalan lama Home, di luar lingkup) dan salinan binding SWC di `node_modules`. Build tetap lulus tanpa salinan itu.
- Dicek ulang pada build produksi:
  - Tentang 248/248, Privasi 160/160, Pustaka 315/315, Etalase 114/114.
  - Wildan lab 6/6 identik dan Home dalam toleransi.
  - Typecheck, ESLint dan Prettier lulus.
  - LCP HP `/tentang` 1.320 ms dan `/en/about` 1.264 ms. Chunk dunia 184,4 KiB gzip.
- Belum: tes HP fisik, review, commit, dan keputusan perbaikan `site/world/index.ts` (K11). Detail di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 11.

### 2026-12-08 (Museum M4, revisi balkon)

- Rel atas Museum naik ke 1,72 m. Panel navy opak dan tiang relief menutup celana dan kaki dari kamera hero. Fallback CSS memakai rel tinggi, panel solid, dan Wildan dengan papan klip serta pena.
- Wildan menulis dengan ujung pena mengikuti kertas, sesekali melirik, serta kembali menulis setelah scroll pertama atau klik. Pada reduced motion, pose menulis diam. Lab memiliki pose `write`.
- Build produksi 75 halaman selesai dengan cache font lokal dan binding SWC yang diverifikasi. Rincian revisi dan bukti cek ada di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 12.
- QA Museum 242/242 di 11 viewport ID dan EN. Bibir depan 8,000 px di seluruh matriks. Hero 19 draw call dan 16.102 segitiga, atau 10.662 pada mode hemat. Chunk Museum 185,7 KiB gzip. Typecheck, ESLint dan Prettier file revisi lulus.
- LCP HP lab 1.200 ms untuk `/tentang` dan 1.324 ms untuk `/en/about`. Tentang 248/248, Privasi 160/160, Pustaka 315/315 dan Etalase 114/114. Wildan lama identik pada enam PNG lab, dan Home lulus 8/8 dengan selisih maksimum satu piksel.
- Tahap 17 tetap M4 selesai teknis, menunggu tes HP fisik dan review.
- Koreksi pose menulis: papan condong 40° ke pengunjung, pena bergerak di sisi kertas dan kembali lewat sisi itu setelah menunjuk atau bereaksi. Bukti visual dan laporan ada di scratchpad `m4r2/`. Hasil verifikasi dan keterbatasan build dicatat di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 12.1.
- Verifikasi ulang (Claude) dengan build produksi normal:
  - QA Museum lulus di 11 viewport, ID dan EN.
  - Tentang lulus 248/248.
  - Wildan lab identik dengan M0.
  - TypeScript, ESLint dan Prettier lulus.
- User memutuskan rel boleh melintas di belakang tombol CTA hero, jadi tombolnya tetap di tempat.
- Server HP aktif di port 3300. Belum dites di HP fisik dan belum di-commit.

### 2026-12-08 (Museum M4, masukan tes HP fisik)

- User melaporkan balkon Museum memakai fallback CSS di Chrome Android saat Pustaka dan Solusi berhasil merender 3D. Emulasi laptop berhasil menampilkan Museum. Di Chromium, `document.fonts.load()` yang melempar `SyntaxError` mereproduksi kegagalan pada kode lama. Pada kode baru, font papan opsional. Kanvas memakai pola pemasangan Pustaka dan Solusi, dengan coba ulang konteks dan shader serta panel `?debug3d` untuk diagnosis di HP.
- Kap, kabel dan sorot lampu berada di belakang isi pameran. Kap dan kabel dipendekkan dan dipindah ke celah antarpameran. Di HP, lantai dipadatkan lewat grid dua atau tiga kolom tanpa mengubah copy. Tinggi dokumen 375 × 812 berkurang dari 16.277 menjadi 8.332 px pada ID dan dari 16.080 menjadi 8.213 px pada EN. Tablet dan desktop mempertahankan tinggi baseline. Lift mengikuti lantai yang melewati titik tengah layar.
- Build baru dan `next typegen` tertahan pada izin cache binding SWC. Pemeriksaan lokal memakai cache produksi sebelumnya dengan kode Museum terbaru. Temuan, pengukuran, QA dan rincian tes ulang HP dicatat di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 13. Bukti ada di scratchpad `m4r3/`.
- Museum lulus 242/242, Tentang 248/248, Privasi 160/160, Pustaka 315/315, dan Etalase 114/114. Enam PNG Wildan identik dengan M0. Median LCP HP lab 1.832 ms (ID) dan 1.804 ms (EN). TypeScript langsung, ESLint dan Prettier kode lulus. Server QA port 3200 sudah dihentikan.
- Belum ada build produksi baru atau tes ulang di HP fisik. Penyebab spesifik pada perangkat user masih terbuka. Tidak ada commit atau push.
- Verifikasi ulang (Claude) atas masukan tes HP, dengan build produksi normal:
  - Museum lulus di 11 viewport (pada server hangat; pada server dingin hanya ada peringatan preload CSS global di 1920).
  - Tentang 248/248, Privasi 160/160, Pustaka 315/315 dan Etalase 114/114 lulus.
  - Wildan lab identik dengan M0.
  - LCP HP: `/tentang` 968 ms dan `/en/about` 948 ms.
  - TypeScript, ESLint dan Prettier lulus, dan `?debug3d` menampilkan "ready".
  - Server HP aktif di port 3300. Menunggu tes ulang di HP fisik.
- M4r4: tata letak HP Tentang mencapai 11.660 px ID dan 11.468 px EN pada 375 × 812. Kartu panjang menjadi satu kolom dan pintu Lobi mendapat baris sendiri. QA Tentang lulus 248/248, Museum lulus setelah pengulangan 1.024 px, dan lampu lolos pemeriksaan 320–1.440 px. Build baru tertahan izin SWC, server 3200 sudah berhenti, dan tes HP fisik menunggu. Rincian di `docs/plans/tentang/PLAN-MUSEUM.md` bagian 13.1.
- Verifikasi M4r4 (Claude, build produksi normal): Museum lulus di 11 viewport, Tentang 248/248, Wildan lab identik, LCP HP `/tentang` 960 ms dan `/en/about` 996 ms (median), typecheck/ESLint/Prettier lulus. Tinggi HP 375 sekitar 14 layar. Server HP 3300 aktif, menunggu tes ulang.

### 2026-12-08 (Navigasi dan footer)

- Menu "Layanan" dihapus dari nav header (desktop dan menu HP). "Layanan" dan "Cara kerja" dihapus dari daftar "Halaman" di footer. `NAV_ITEMS` kini Solusi, Artikel, Tentang; kunci pesan `nav.services` dan `nav.how` dibiarkan.
- Dunia 3D footer memakai kursor tangan (`cursor: pointer`) di atas kanvas, karena klik di lantai mengirim tokoh ke titik itu. Tidak dipasang saat reduced motion karena klik tidak berefek di sana.
- Dicek: build produksi, header dan footer di `/tentang`, kursor kanvas, Tentang 248/248, Privasi 160/160, typecheck, ESLint, Prettier untuk file yang diubah. Belum di-commit.

### 2026-12-11 (Tentang, siklus tatapan dan tulisan Wildan)

- Di hero Museum, Wildan memegang papan dengan pena terangkat dan mengikuti mouse selama pose `glance`. Setelah jeda acak 6 sampai 10 detik, ia menunduk dan menulis selama 2,5 detik. Klik dan panduan lift mengembalikannya ke `glance` dengan jeda baru. Reduced motion tetap memakai pose `write` statis.
- Playwright pada dev server `/tentang` merekam siklus lengkap di desktop 1120 × 760 dan emulasi HP sentuh 390 × 844. Jarak ujung pena dari kertas dalam koordinat model adalah 0,025 saat diam dan minimal 0,0006 selama siklus. Di desktop, gerak kepala dan mata, kursor hover, klik saat menulis, reaksi poke, urutan look dan point, serta reduced motion lulus pemeriksaan.
- TypeScript, ESLint, Prettier kode dan format entri ini lulus. Prettier untuk seluruh `PLAN.md` masih memberi peringatan yang juga muncul pada versi sebelum perubahan. Cache build lokal `.next` dibangun ulang dengan font proyek dari cache dan pemuatan SWC untuk ekstraktor opsional ditunda. Di konsol browser, hanya permintaan skrip debug Vercel Analytics yang gagal karena pembatasan jaringan. Belum diuji di HP fisik.

### 2026-12-18 (Perbandingan rak Solusi)

- Membandingkan etalase 3D di `/solusi` dan rak HTML/CSS “Solusi terkait” di detail Order Grup dengan Playwright pada lebar 1440 dan 390 px. Keduanya memakai kotak 216 × 305 px. Pada 390 px, lebar bagian dalam rak masing-masing 370 dan 338 px. HTML 17 detail Indonesia memuat dua rekomendasi per rak.
- Pemeriksaan memakai HTML dan aset build lokal karena `next start` gagal memuat modul native SWC. Belum diuji di HP fisik. Tidak ada perubahan aplikasi.

### 2026-12-18 (Prototipe rak CSS Solusi untuk review)

- Sesuai persetujuan user, prototipe di `tools/solusi/rak-css/` membandingkan rak 3D dan CSS dengan satu sakelar. Jalankan `node tools/solusi/rak-css/preview.mjs` setelah build situs, buka `http://127.0.0.1:3375/solusi`. Preview memakai HTML dan aset build lokal karena server dev mengalami redirect berulang. Gaya diterapkan ke tujuh tingkat agar beban scroll bisa dibandingkan. Tidak ada perubahan di `site/` atau library baru.
- Mengikuti [web.dev](https://web.dev/articles/animations-guide) dan [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-blend-mode), gradien statis mengikuti warna tim. Gerak memakai transform, kotak naik 6 px dan bayangan menyempit 25%. Hanya di preview, `display: contents` membuat renderer melewati rak CSS. Hero tetap dirender seperti biasa.
- `node tools/solusi/rak-css/check.mjs` lulus pada 1440×900, 820×1180 dan 390×844 di laptop. Baris Marketing pada DPR 1 saat diam, hover atau digeser memiliki selisih absolut rata-rata per kanal 0,422–0,515 dari 255. Sebanyak 1,10–1,53% piksel berbeda lebih dari 10 pada setidaknya satu kanal. Posisi kotak, fokus keyboard, scroll horizontal, reduced motion, tautan detail dan jumlah kotak dicek. Tampilan HP DPR 2 diperiksa secara visual. Screenshot hanya di chat.
- Dua pengukuran per mode saat scroll, masing-masing 60 interval requestAnimationFrame. Panggilan gambar WebGL rak turun dari 7–13 menjadi 0. Laju callback desktop 43–48 menjadi 115–117 per detik, tablet 42–56 menjadi 111–148, emulasi HP 180 menjadi 166–180. Hasil lab belum mengukur FPS HP fisik. Sintaks JavaScript dan Prettier prototipe lulus.
- Menunggu review sebelum migrasi permanen dan penyamaan gaya Solusi Terkait. Belum ada commit atau push.

### 2026-12-18 (Migrasi permanen rak Solusi ke HTML/CSS)

- Setelah persetujuan user, etalase dan Solusi Terkait memakai gaya kotak, papan dan bayangan yang sama di `toko.css`. Bingkai ringkas di detail dan dua rekomendasinya tetap ada. Bayangan dibatasi selebar slot agar tidak menambah panjang scroll. Selektor [`:has()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has) hanya memeriksa tautan anak langsung.
- Renderer Solusi tidak lagi membuat, menggambar atau membuang rak 3D. Renderer Artikel tetap memakai `buildRakPass` dengan konfigurasi buku. Hero, Cari dan Kartu tidak diubah. Alat pembanding di `tools/solusi/rak-css/` kini menerima path build sebelum migrasi dan memakai port 3376. Tidak ada sakelar di situs.
- Build produksi 75 halaman, typecheck, ESLint dan Prettier berkas kode yang diubah lulus. QA etalase 114/114 dan RT1 41/41 lulus, termasuk ID/EN, geser, hover, fokus, Cari, Kartu, kontras dan fallback tanpa WebGL. Skrip S5 lama disesuaikan dan dicek sintaksnya. Rak Artikel tetap menggambar lima buku, enam draw call. Saat hanya rak Solusi terlihat, nol draw call dan nol segitiga. Tanpa JavaScript seluruh 17 kotak tersedia.
- Playwright membandingkan build sebelum dan sesudah di 1440×900, 820×1180 dan 390×844. Tinggi bingkai dan lebar scroll tetap. Galat absolut rata-rata per kanal pada baris Marketing saat diam, hover atau digeser 0,423–0,515 dari 255. Tampilan etalase desktop dan HP serta detail Order Grup HP diperiksa di chat.
- Preview lokal port 3375 menyajikan HTML dan aset build langsung karena `next start` mengembalikan redirect 307 berulang pada rute lokal. Middleware lokal dan HP fisik belum terverifikasi. Belum ada commit, push atau deploy.

### 2026-12-18 (Preview lokal untuk tes rak)

- Server preview build produksi dijalankan kembali sebagai proses latar di `127.0.0.1:3375`. Etalase ID/EN, detail Order Grup dan CSS rak merespons HTTP 200. Terhitung 17 kotak di etalase dan dua di detail. Hanya untuk laptop lokal, tanpa pengujian middleware atau HP fisik.

### 2026-12-18 (Akses preview Solusi dari Wi-Fi)

- Preview port 3375 juga berjalan di alamat Wi-Fi laptop dengan akses dibatasi ke subnet Wi-Fi yang sama. Dari laptop, halaman Solusi dan detail Order Grup merespons HTTP 200 lewat IP Wi-Fi. Aturan firewall tidak diubah. Koneksi dari HP fisik belum terverifikasi.

### 2026-12-18 (Rencana P6 rak Artikel)

- Draf [P6 di PLAN-PUSTAKA](docs/plans/artikel/PLAN-PUSTAKA.md#12-p6-migrasi-rak-buku-ke-htmlcss) mengikuti pilihan user agar semua perangkat mendapat tampilan rak 3D saat ini melalui HTML/CSS. Andi, buku dinding dan buku hasil Tanya di meja tetap 3D.
- Playwright mengukur lima buku, bingkai, posisi dan 6 draw call rak pada 1440×900, 820×1180 dan 390×844. Hover naik 6 px, geser HP 230 px. Tampilan HP dibandingkan dengan versi tanpa WebGL. Ilustrasi buku di meja bergantung pada SVG sampul di rak.
- Menunggu review rencana. Belum membuat prototipe, mengubah kode Artikel atau menguji di HP fisik.

### 2026-12-18 (Pustaka P6.1, pembanding rak Artikel)

- User menyetujui P6 dan meminta P6.1. [Prototipe pembanding](docs/plans/artikel/PLAN-PUSTAKA.md#124-hasil-p61) di `tools/pustaka/rak-css/` memakai snapshot HTML dan aset build di luar repo. Server lokal dan Wi-Fi port 3377 aktif saat pemeriksaan. Tidak ada perubahan aplikasi pada tahap ini.
- Perbandingan 20 kondisi lulus. Tata letak dicek di 11 viewport, rak 3D memakai 6 draw call dan versi CSS 0. Sintaks skrip dan Prettier prototipe lulus. Render hanya di chat.
- Belum diuji dari HP fisik. Menunggu review sebelum migrasi permanen. Belum ada commit atau push.

### 2026-12-18 (Pustaka P6.2, migrasi permanen rak Artikel)

- User menyetujui P6.2. [Rak Artikel](docs/plans/artikel/PLAN-PUSTAKA.md#125-hasil-p62) memakai HTML/CSS pada ID dan EN. Renderer rak dan modul bersama yang sudah tidak dipakai dilepas. Skrip P4/P5 membaca DOM. Andi dan buku di meja tetap 3D.
- Build 75 halaman, typecheck, ESLint, Prettier dan perbandingan terhadap prototipe CSS pada 20 kondisi lulus. Bagian tes rak P5 lulus pada lebar 1440 dan 390 px. Navigasi tanpa WebGL dan tanpa JavaScript diperiksa di emulasi HP. Ilustrasi Tanya satu dan lima buku terkonfirmasi di desktop. Screenshot hanya di chat.
- Preview statis port 3375 merespons melalui localhost dan IP Wi-Fi dari laptop. Middleware Next.js dan HP fisik belum diuji. Menunggu review sebelum regresi lengkap dan pemeriksaan anggaran P6.3. Belum ada commit atau push.

### 2026-12-18 (Pustaka P6.3, regresi dan performa rak Artikel)

- [Hasil P6.3](docs/plans/artikel/PLAN-PUSTAKA.md#126-hasil-p63). Tes P1 kini memeriksa sampul CSS tanpa WebGL. Alat baru `tools/pustaka/rak-css/scroll.mjs` mengukur interval frame rak lama dan baru. Tidak ada perubahan kode aplikasi pada P6.3.
- Build 75 halaman, typecheck, ESLint, Prettier, pencarian 8/8, P1 256/256, P3, P5 315/315, Artikel 617/617, etalase Solusi 114/114 pada pengulangan, 44 kondisi tanpa JS atau WebGL dan 20 perbandingan visual terhadap 3D lulus. Server Next.js produksi port 3300 di IP Wi-Fi mengatasi pengalihan lokal untuk pengujian. Pengguna mengonfirmasi HP fisik lancar dan tampilan sesuai.
- Rak 6 menjadi 0 draw call, JS dunia 170,4 KB gzip, median LCP lab 1.432 dan 1.196 ms. Waktu bangun Andi p95 186 ms pada tes awal melampaui target 150 ms, 104 ms pada pengulangan. Interval frame p95 membaik di kedua layar, jeda panjang desktop bervariasi. Belum ada pengukuran FPS di HP fisik. Menunggu review akhir. Belum ada commit, push atau deploy.

### 2026-12-18 (Persetujuan migrasi rak Solusi dan Artikel)

- Pengguna menyetujui P6.3 dan meminta commit dan push kedua migrasi ke `main`. Cakupan mencakup rak Solusi, Solusi terkait dan Artikel, penghapusan renderer rak bersama, skrip pembanding dan pengujian, serta dokumentasi.
- Sebelum commit, HEAD lokal dan `origin/main` sama di `2a2694c`. Berkas lain di luar migrasi dan screenshot lokal dikecualikan. Hasil deploy produksi belum diperiksa.

### 2026-12-19 (Pemeriksaan redaksi Kebijakan Privasi)

- Halaman publik ID dan EN merespons HTTP 200. Keduanya menampilkan tanggal berlaku 22 November 2026 sekaligus catatan bahwa kebijakan belum berlaku. Email dan alamat sudah tampil lengkap. Tidak ditemukan penanda sementara lain pada teks halaman.
- Ringkasan perlu membedakan data yang dikirim saat menghubungi tim dari statistik kunjungan dan catatan server. Status `draft` di MDX mengatur catatan dan `noindex` pada kedua bahasa. Sitemap mengikuti status ID.
- Hanya pemeriksaan redaksi. Belum ada konfirmasi status final atau tanggal berlaku dari tim. Isi halaman dan pengaturan publikasi tidak diubah.

### 2026-12-19 (Finalisasi Kebijakan Privasi ID dan EN)

- Atas persetujuan pengguna, kedua dokumen berstatus `final`. Catatan draf tidak lagi tampil. Poin kedua ringkasan menjelaskan informasi yang diberikan saat menghubungi tim. Tanggal berlaku tetap 22 November 2026 dan tanggal pembaruan menjadi 19 Desember 2026.
- Tes privasi kini memastikan catatan draf dan larangan indeks tidak muncul. Kedua URL masuk sitemap. Build lokal 75 halaman, typecheck, ESLint, Prettier dan Playwright 170/170 lulus di localhost pada lima ukuran layar per bahasa. Tampilan HP ID dan desktop EN diperiksa secara visual.
- Pengguna menyetujui commit dan push ke `main` untuk kedua dokumen, tes privasi dan log terkait. Sebelum commit, isi perubahan sudah diperiksa. Hasil deploy produksi belum diperiksa.

### 2026-12-21 (Pemeriksaan bahasa awal berdasarkan negara)

- Simulasi lokal pada `site/proxy.ts` dengan negara ID, SG, US dan tanpa header negara, masing-masing lima URL. Beranda `/` selalu ID, `/en` selalu EN, `/id` diarahkan kembali ke `/` (307). Kedua URL Solusi mengikuti bahasa tautan. Tidak ada cookie yang dibuat.
- [Vercel](https://vercel.com/docs/headers/request-headers#x-vercel-ip-country) menyediakan kode negara berdasarkan IP. [Google](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) menyarankan agar kedua bahasa dapat diakses lewat URL masing-masing. Jika beranda memilih bahasa otomatis, pilihan ID dari luar Indonesia perlu URL yang tetap membuka ID agar tidak kembali ke EN.
- Tombol ID/EN tersedia di desktop dan menu HP. Kebijakan Privasi final menyatakan tidak ada cookie atau penyimpanan data di browser. Pemeriksaan saja, tanpa perubahan aplikasi atau pengujian lintas negara di produksi.

### 2026-12-21 (Implementasi bahasa awal berdasarkan negara, opsi A)

- Atas pilihan pengguna, hanya `/` yang membaca `x-vercel-ip-country`. Indonesia dan negara yang tidak terdeteksi diarahkan ke `/id`, negara lain ke `/en` (307 tanpa cache, parameter URL dipertahankan). Tautan beranda, tombol bahasa, canonical, hreflang dan sitemap menggunakan URL bahasa yang tetap. Alamat halaman lain tidak berubah. Membuka `/` lagi mengulang deteksi.
- Build lokal 75 halaman, typecheck dan ESLint lulus. Tes baru `tools/legal/language-qa.mjs` mencakup enam kondisi header dan empat alur Playwright di 390×844, 768×1024 dan 1440×900. Pindah bahasa, muat ulang, navigasi lewat footer dan logo, serta membuka domain lagi lulus tanpa cookie atau penyimpanan browser. Seluruh 54 URL sitemap lulus uji HTTP lokal dengan simulasi negara yang berbeda dari bahasa URL.
- Prettier lulus pada file kode yang diubah. Pemeriksaan menyeluruh menandai 40 file lama di luar perubahan ini. Belum diuji dengan IP lintas negara di Vercel atau pada HP fisik.
- Pengguna menyetujui commit dan push ke `main` untuk perubahan bahasa, tes dan log ini. Sebelum push, HEAD lokal dan `origin/main` sama di `5a45fd1`. Beranda produksi lama merespons 200 di `/` dan menggunakan `/` sebagai alternatif ID. Status Vercel dan perilaku domain produksi diperiksa setelah push.

### 2026-12-28 (Tinjauan audit teknis Heru 25 Desember dan usulan perbaikan)

Pengguna meminta penjelasan dan rencana. Draf ini mencakup 14 poin audit. Keputusan 21 Desember tentang bahasa beranda tetap berlaku sampai pengguna menyetujui perubahan. Belum ada perubahan aplikasi, pengaturan akun, atau rilis.

#### Hasil pemeriksaan

- Di produksi dari satu koneksi, `/` memberi 307 ke `/en`. Beranda `/id` dan `/en` memberi 200. Kode memilih tujuan berdasarkan negara. [Google menjelaskan risiko perayapan berdasarkan lokasi](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages). Hasil pencarian Indonesia dan URL pilihan Google belum diverifikasi di Search Console.
- Semua 10 URL artikel campuran dari audit memberi 404. Pada kedua versi artikel tentang pelatihan staf, header HTTP `Link` produksi mengganti folder bahasa tetapi mempertahankan slug asal. Contohnya, versi Inggris menunjuk `/artikel/training-staff-to-work-with-ai` sebagai terjemahan ID. HTML build lokal sudah memakai pasangan yang benar dari `site/content/articles/slugs.ts`. Header adalah salah satu sumber tautan rusak. Asal penemuan tiap URL oleh Google belum diketahui.
- Di produksi, `/about` memberi 308 ke `/tentang`, `/id/solusi` dan `/en/solusi/cs-klinik` memberi 307. Rute khusus `/en/solusi/hasil` memberi 307 ke `/en/solutions/results`. Aturan umum untuk satu slug berisiko mengarahkannya ke `/en/solutions/hasil`.
- Skrip standar `/_vercel/insights/script.js` memberi 404. Komponen Analytics dan pelacakan klik kontak sudah ada. Status di dasbor Vercel belum diperiksa.
- Dari 54 halaman yang boleh diindeks pada build lokal 21 Desember, 42 belum memuat gambar OG dan Twitter. Semua 17 detail Solusi EN menerbitkan tautan `/en/solusi/…` di HTML awal, dengan deskripsi 241–429 karakter. Ada 17 judul lebih panjang dari 65 karakter. Daftar dan detail Solusi belum memuat BreadcrumbList.

#### Urutan yang diusulkan

Berhenti untuk review setelah setiap tahap. Periksa kembali dokumentasi dan keputusan terkait sebelum implementasi. Tidak perlu library baru.

1. **URL dan bahasa (1, 2, 3, 6).** Usulan untuk satu rilis setelah persetujuan pengguna. Sajikan Indonesia di `/` (200) untuk semua negara, arahkan `/id` ke `/` (308), pertahankan `/en` (200) dan pilihan manual tanpa cookie. Hapus pengecualian beranda di `site/proxy.ts` dan `site/i18n/navigation.ts`. Konfigurasi `as-needed` dan `localeDetection: false` sudah ada. Selaraskan logo, tombol bahasa, canonical, og:url, hreflang, x-default, sitemap, dan JSON-LD. Jika deteksi negara dipertahankan, jangan pasang 308 dari `/id` ke `/` karena bisa memicu pengalihan berulang.
   - Gunakan peta lima pasangan slug untuk 10 pengalihan 308 langsung ke artikel dengan bahasa sesuai folder. Hentikan [header alternatif otomatis next-intl](https://next-intl.dev/docs/routing/configuration#alternatelinks-hreflang) khusus detail artikel bila tidak bisa menerjemahkan slug. Pertahankan HTML dan sitemap yang konsisten. [Google menerima ketiga metode sebagai padanan](https://developers.google.com/search/docs/specialty/international/localized-versions). Pertahankan header preload.
   - Buat pengalihan permanen terbatas di `site/next.config.ts` untuk alias tetap. Dahulukan hasil pencarian dan pasangan slug artikel yang perlu diterjemahkan. Hindari pola yang menangkap gambar OG. Perbaiki `LangSwitch.tsx` dengan templat `/solusi/[slug]` dan parameter slug eksplisit saat prarender.
   - Perbarui `tools/legal/language-qa.mjs`. Uji build produksi dan preview sebelum rilis karena [308 dapat disimpan oleh browser](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects). Periksa 54 URL sitemap, pasangan bahasa dua arah di HTML dan HTTP, 10 pengalihan sekali jalan ke 200, URL lama WordPress, parameter kampanye, hasil pencarian, gambar OG, dan slug fiktif yang harus tetap 404. Simulasikan beberapa negara dan preferensi bahasa. Periksa HTML awal dan navigasi setelah JavaScript aktif pada HP, tablet, desktop.
2. **Pengukuran (4).** Periksa status proyek dan permintaan skrip aktual di produksi. Jika belum aktif, setelah disetujui aktifkan [Web Analytics](https://vercel.com/docs/analytics/quickstart) menjelang deploy yang disetujui. Verifikasi skrip, kunjungan di dasbor, dan dukungan paket untuk peristiwa klik kontak. Jika sudah aktif, telusuri alasan skrip gagal sebelum mengubah kode.
3. **Judul dan tampilan tautan (5, 7, 11, 12).** Pisahkan label dari H1 kedua beranda di `HomeStage.tsx`. Pertahankan penanda CSS yang dibaca adegan 3D. Tinjau 17 deskripsi Solusi EN dan 17 judul usulan terhadap isi halaman. Gunakan akhiran `| Kreatekno` satu kali. Jaga H1 konten dan aturan nama platform. Batas panjang adalah target editorial. Sediakan gambar 1200 × 630 untuk 34 detail Solusi dan delapan halaman umum dengan pola OG proyek. Periksa OG dan Twitter pada 54 halaman, respons gambar, keterbacaan judul panjang dan pratinjau berbagi.
4. **Data terstruktur dan aksesibilitas (8, 9, 10, 13).** Gunakan `breadcrumbJsonLd` untuk 36 halaman Solusi dengan judul dan URL per bahasa. Ambil kontak dari `site/lib/site.ts`. Konfirmasi jam kerja, zona waktu, profil resmi tambahan dan atribusi lima artikel sebelum publikasi. [Schema.org menandai ProfessionalService sebagai usang](https://schema.org/ProfessionalService). Evaluasi LocalBusiness jika sesuai dengan operasional kantor. Pertahankan penulis organisasi selama atribusi tim akurat. Samakan nama dan peran yang terlihat dengan JSON-LD. Validasi markup. Periksa pembacaan foto pada kartu dan dialog testimoni. Hindari pengulangan nama dan jabatan yang sudah dibaca dari keterangan.
5. **Header keamanan (14).** Tinjau kebutuhan penyematan situs dan izin perangkat. Uji nosniff, Referrer-Policy, SAMEORIGIN dan Permissions-Policy di preview. Periksa header aktual, tipe berkas, Home 3D, Tentang, tautan konsultasi, Analytics dan fallback. CSP di luar cakupan usulan ini.

Untuk tiap tahap kode, jalankan typecheck, ESLint, Prettier pada perubahan, build dan tes terkait. Sesudah rilis yang disetujui, cek ulang respons produksi dan sitemap. Gunakan inspeksi URL di Search Console untuk membandingkan halaman yang dirayapi dengan hasil uji langsung sebelum meminta pengindeksan ulang. Tes browser baru, akses dasbor, perubahan pengaturan, komunikasi ke tim, commit, push, dan deploy belum dilakukan.

### 2026-12-28 (Audit teknis Heru, Tahap 1, URL dan bahasa)

- Pengguna menyetujui Indonesia di `/` untuk semua negara dan Inggris di `/en`. Keputusan ini menggantikan deteksi negara 21 Desember. Implementasi lokal hanya untuk poin 1, 2, 3 dan 6. Menunggu review.
- Hapus pengecualian bahasa di proxy dan navigasi. Beranda Indonesia, x-default dan URL bisnis mengacu ke akar domain. Sitemap, canonical, og:url, logo dan breadcrumb mengikuti alamat baru. Di detail artikel, [alternateLinks otomatis](https://next-intl.dev/docs/routing/configuration#alternatelinks-hreflang) dimatikan karena tidak menerjemahkan slug. HTML dan sitemap tetap memuat pasangan ID dan EN. Tombol bahasa detail Solusi memakai templat rute dan parameter slug eksplisit sejak HTML awal.
- [Pengalihan 308 Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) memakai lima pasangan slug untuk sepuluh artikel campuran dan alias berawalan bahasa. Rute hasil Solusi EN didahulukan dari slug umum. `/about` disamakan dengan 308 produksi ke `/tentang`. Gambar OG Home dan Artikel memakai rute internal tanpa pengalihan. Tidak ada library baru.
- Build produksi 75 halaman, typecheck, ESLint, Prettier untuk kode dan tes yang diubah, serta `git diff --check` lulus. `tools/legal/language-qa.mjs` lulus pada 12 kombinasi negara, bahasa browser dan cookie, 54 URL sitemap, 76 pengalihan satu langkah dengan parameter, 12 gambar OG dan empat slug tidak dikenal (404). Pemeriksaan tambahan atas URL bisnis dan tautan HTML pada 54 halaman serta 16 breadcrumb lulus.
- Playwright 390×844, 768×1024 dan 1440×900 lulus untuk pindah bahasa ID → EN → ID pada Home, Solusi Klinik dan artikel pelatihan, muat ulang, footer dan logo tanpa cookie atau penyimpanan browser. `tools/legal/artikel-qa.mjs` 617/617 lulus, kini bisa dijalankan tanpa menyimpan gambar. Render 3D mode live Home ID pada viewport HP dan EN pada desktop diperiksa di chat.
- Preview memakai `npm run start -- --hostname localhost --port 3300` dari `site/`. Saat server diikat ke `127.0.0.1`, normalisasi hostname internal ke `localhost` memicu pengalihan berulang. Server uji itu sudah dihentikan. Seluruh hasil di atas memakai hostname `localhost`. Belum diuji di HP fisik, Vercel atau Search Console. Belum ada commit, push, deploy atau aktivasi Analytics.

### 2026-12-28 (Audit teknis Heru, Tahap 2, pemeriksaan Web Analytics)

- Pengguna menyetujui Tahap 1. Commit dan push menunggu semua tahap selesai. Tidak ada deploy terpisah untuk Analytics.
- Playwright di produksi memuat `/en` dengan status 200. Skrip yang diminta oleh `@vercel/analytics/next` 2.0.1 di `/f05645dadd2793c0/script.js` memberi 404. [Panduan Vercel](https://vercel.com/docs/analytics/quickstart) menjelaskan bahwa rute pelacak tersedia sesudah aktivasi dan deployment berikutnya.
- Pengujian lokal kedua bahasa pada Home dan Solusi menghasilkan empat pageview, dua `whatsapp_click` dan enam `solutions_contact_click` di antrean SDK, masing-masing sekali per tindakan. Membuka modal belum mencatat klik kanal. Navigasi eksternal dicegah. [Custom Events](https://vercel.com/docs/analytics/custom-events) tersedia di Pro dan Enterprise. Penerimaan data oleh Vercel belum diverifikasi.

### 2026-12-28 (Audit teknis Heru, Tahap 2, aktivasi Web Analytics)

- Setelah pengguna login dan meminta aktivasi, domain `kreatekno.com` dan `www.kreatekno.com` diverifikasi di proyek `kreatekno-website-3d`. Web Analytics diaktifkan pada paket Hobby yang sudah ada tanpa upgrade. [Dasbor proyek](https://vercel.com/kreatekno/kreatekno-website-3d/analytics) menampilkan opsi Disable Web Analytics, 0 pengunjung dan 0 tampilan halaman.
- Paket Hobby menampilkan kuota 50.000 peristiwa per bulan, riwayat 30 hari dan tanpa Custom Events. Klik konsultasi khusus tidak tersedia di dasbor paket ini. Perlu meninjau kesesuaian deskripsi statistik klik dalam Kebijakan Privasi saat review.
- Setelah aktivasi, skrip produksi pada deployment lama masih merespons 404. Setelah deployment gabungan, periksa ulang URL skrip aktual, respons halaman dan masuknya kunjungan ke dasbor. Tidak ada perubahan kode aplikasi, commit, push atau deployment pada tahap ini.

### 2026-12-28 (Audit teknis Heru, Tahap 3, H1 dan pratinjau tautan)

- Pengguna menyetujui Tahap 2 dan tetap memakai Hobby. Implementasi lokal poin 5, 7, 11, 12. Label Home dipisah dari satu H1 per bahasa sesuai [panduan judul Google](https://developers.google.com/search/docs/appearance/title-link). Penanda untuk billboard dan teks di dalam adegan dipertahankan.
- Tujuh judul artikel dan sepuluh judul Solusi mengikuti usulan Heru dengan akhiran satu kali, panjang akhir 45–55 karakter. Akhiran judul detail Solusi EN disamakan menjadi `| Kreatekno`. Deskripsi 17 detail Solusi EN menjadi 123–142 karakter, sama pada meta description, Open Graph dan Twitter. Pemeriksaan HTML terhadap ekspor menemukan tepat tiga penyesuaian yang disetujui pengguna, yaitu judul “Chatbot WhatsApp Klinik Aktif 24 Jam”, deskripsi klinik EN yang menyebut alur pertanyaan medis sebagai rancangan dan deskripsi SOP EN yang menyebut arahan kepada staf tentang siapa yang bisa dihubungi.
- [Next.js opengraph-image](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image) menggunakan templat `site/lib/preview-card.tsx`, merek proyek dan judul setiap halaman. Build membuat 34 gambar detail Solusi dan delapan gambar umum berdasarkan halaman dan bahasa. Rute gambar dikecualikan dari proxy bahasa dan pengalihan slug. Tidak ada library baru.
- Build produksi lulus 117/117 termasuk gambar. Typecheck, ESLint, Prettier pada perubahan dengan `--end-of-line auto` dan `git diff --check` lulus. Playwright Artikel 617/617, QA bahasa pada tiga viewport, 12 kombinasi permintaan beranda, 76 redirect dan empat URL tidak dikenal lulus. Seluruh 54 halaman sitemap memiliki URL gambar berbeda untuk tiap halaman, sama antara OG dan Twitter, HTTP 200 langsung, PNG 1200 × 630. Seluruh 42 gambar baru ditinjau secara visual di chat.
- Saat pengujian browser bersamaan, HP masuk mode gambar diam dan satu tes desktop timeout. Pengulangan terpisah menunjukkan 3D aktif untuk ID dan EN pada 390×844 dan 1440×900. Posisi piksel yang dibulatkan dan ukuran label serta H1 di keempat kondisi sama dengan pengukuran sebelum perubahan. Render HP ID dan desktop EN diperiksa di chat.
- Preview lokal di `http://localhost:3300/`. Belum diuji pada HP fisik, di produksi atau saat tautan dibagikan melalui WhatsApp. Menunggu review Tahap 3. Belum ada commit, push atau deploy.

### 2026-12-28 (Audit teknis Heru, Tahap 4, data terstruktur dan aksesibilitas)

- Pengguna menyetujui Tahap 3 dan mengonfirmasi layanan daring, tatap muka dengan janji terlebih dahulu, tanpa jam buka untuk publik. [ProfessionalService](https://schema.org/ProfessionalService) yang usang dilepas. Semua halaman memakai satu identitas `Organization` di `/#organization` dengan alamat perusahaan, nomor telepon, email dan Instagram sebagai satu-satunya profil resmi. Kontak tetap mengacu pada `site/lib/site.ts`.
- Pengguna mengonfirmasi Tim Kreatekno sebagai penulis resmi kelima artikel. Atribusi yang terlihat di kedua bahasa dipertahankan. Penulis dan penerbit di [BlogPosting](https://developers.google.com/search/docs/appearance/structured-data/article) tetap merujuk ke organisasi yang sama.
- [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) tersedia pada 2 katalog dan 34 detail Solusi dengan URL dan judul per bahasa. Tautan katalog pada detail EN sekarang bertuliskan “Solutions”. Satu elemen `main` pada layout membungkus `article` detail. Tabel perbandingan diberi nama dari judul dan bisa difokuskan untuk [menggeser dengan keyboard](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow).
- Sebelum perbaikan, saat fokus masuk ke dialog Wisnu, nama yang tersedia masih Abdul Aziz. Kini dialog dibuka sesudah isi yang dipilih dirender. Foto tambahan hanya dirender saat ada cerita yang dipilih. Nama, jabatan dan usaha tersedia di keterangan kartu dan dialog. [Panduan W3C](https://www.w3.org/WAI/tutorials/images/decorative/) mendukung `alt=""` untuk menghindari pembacaan berulang. Isi kutipan tetap.
- FAQ Home dan keterangan kantor di Tentang dalam ID dan EN mengikuti revisi yang disetujui pengguna. Pertemuan tatap muka dan kunjungan kantor perlu janji lewat chat. Kebijakan Privasi sudah menyebut penjadwalan tatap muka sehingga tidak diubah.
- Uji cepat dengan keyboard menemukan fokus sempat kembali ke kartu sebelumnya ketika kejadian penutupan dialog terlambat. Pemulihan fokus sekarang menghormati pilihan pengguna yang sudah berpindah.
- Build produksi 117/117, typecheck, ESLint, Prettier pada perubahan dan `git diff --check` lulus. Selama tahap ini QA Artikel 617/617, QA bahasa dengan 3 viewport, 76 redirect dan pratinjau tautan lulus. `tools/legal/structured-qa.mjs` memeriksa 54 halaman sitemap, dua FAQ Home, breadcrumb 36 halaman Solusi, atribusi di 10 halaman artikel, respons keyboard pada tabel dan fokus dialog serta keterangan testimoni dalam dua bahasa.
- Di HP 390×844, tombol panah menutupi akhir baris FAQ. Padding kanan jawaban ditambah pada tampilan potret adegan. Seluruh 8 jawaban ID (390×844) dan 8 EN (360×800) terbuka tanpa luapan, berjarak 14–18 piksel dari navigasi. Teks kantor diperiksa di kedua bahasa pada 390 dan 1440 piksel. Axe pada sampel detail Solusi semula menandai tabel pada layar 390 piksel. Setelah perbaikan, tidak ada temuan pada sampel 390, 768 dan 1440 piksel. Satu tekanan panah kanan menggeser tabel 40 piksel di HP.
- Preview lokal di `http://localhost:3300/`. Belum ada pengujian dengan pembaca layar atau HP fisik. Validasi publik di Google Rich Results Test dan Schema.org menunggu rilis. Tahap 5 belum dimulai. Belum ada commit, push atau deploy. Menunggu review Tahap 4.

### 2026-12-28 (Audit teknis Heru, Tahap 5, header keamanan)

- Pengguna menyetujui Tahap 4 dan mengonfirmasi tidak ada situs atau subdomain lain yang perlu menyematkan Kreatekno. Kode situs tidak meminta akses kamera, mikrofon atau geolokasi. Sebelum perubahan, empat header belum ada di preview lokal dan kebijakan browser mengizinkan penggunaan tiga API tersebut jika izin perangkat diberikan.
- Di `site/next.config.ts`, [headers Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers) untuk `/:path*` memasang `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, dan `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Sesuai cakupan poin 14, CSP tidak ditambahkan. Aturan redirect, proxy, paket Hobby dan konfigurasi Vercel tetap.
- Uji iframe dengan dua server loopback sebelum perubahan memuat halaman Kebijakan Privasi di kedua origin. Sesudah perubahan, origin yang sama tetap memuat halaman, sedangkan port berbeda ditolak browser karena [SAMEORIGIN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options).
- `tools/legal/headers-qa.mjs` lulus di build produksi lokal. Empat header terverifikasi pada 54 halaman sitemap, HEAD beranda, 404, sitemap, robots, logo, 24 JS, 9 CSS dan 3 font WOFF2. Tipe berkas sesuai. Tiga API perangkat diblokir oleh kebijakan browser. Klik konsultasi diuji dengan intersepsi lokal tanpa membuka layanan eksternal. Referer hanya origin, parameter kampanye tidak ikut.
- Catatan 308 di Next.js 16.4.5 lokal. Untuk redirect konfigurasi, `next/dist/server/lib/router-utils/resolve-routes.js` mengembalikan `resHeaders: null`. Respons antara `/id` tidak membawa empat header. Pengalihan satu langkah tetap ke `/` dengan empat header pada dokumen tujuan. Periksa kembali respons Vercel sesudah deploy.
- Home dan Tentang 3D aktif di desktop ID 1440×900 dan HP simulasi EN 390×844. Fallback Home ID tanpa WebGL memuat gambar diam di 390×844. Render diperiksa di chat. Build produksi 117/117, typecheck, ESLint, Prettier pada perubahan dan `git diff --check` lulus. QA bahasa lulus untuk tiga viewport, 12 kombinasi permintaan beranda, 54 URL dan pratinjau tautan, 76 redirect dan 4 slug fiktif.
- `/_vercel/insights/script.js` diminta browser dan merespons 404 di `next start` sebelum dan sesudah perubahan. [Vercel](https://vercel.com/docs/analytics/quickstart) menyediakan rute Analytics setelah deploy. Belum diuji di produksi atau HP fisik. Setelah rilis perlu cek header, skrip dan kunjungan dasbor, pratinjau berbagi serta validasi data terstruktur publik. Preview di `http://localhost:3300/`. Menunggu review Tahap 5. Belum ada commit, push atau deploy.

### 2026-12-28 (Rilis gabungan audit teknis Heru, Tahap 1–5)

- Pengguna menyetujui Tahap 5 serta commit dan push gabungan ke main. Sebelum rilis, HEAD lokal dan main GitHub sama di `535d35a`. Perubahan hanya mencakup implementasi di site, QA terkait di tools/legal dan catatan audit ini. Berkas kampanye, konfigurasi lokal, screenshot dan pengukuran lama tetap di luar commit.
- Verifikasi sesudah deploy mencakup versi yang aktif, respons domain produksi, URL dan bahasa, pratinjau tautan, data terstruktur, header keamanan, adegan 3D dan Web Analytics. Hasil pemeriksaan produksi dilaporkan di chat.
