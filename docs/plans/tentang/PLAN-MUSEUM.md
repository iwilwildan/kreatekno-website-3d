# Tentang 3D: museum Kreatekno dengan Wildan (Museum)

_Disusun 7 Des 2026 dari permintaan user, artefak acuan "Tentang Kreatekno: Museum v3" dan jawaban interview hari yang sama. M0 sampai M3 disetujui. User menyetujui tempo gerak dan cahaya M3 pada 8 Desember 2026. Hasil QA M4 ada di bagian 11._

Permintaan user: halaman Tentang dijadikan museum. Hero berisi Wildan penjaga museum dalam 3D (Three.js), seperti Heru kasir di Solusi dan Andi pustakawan di Artikel. Section di bawahnya adalah lantai-lantai museum, dibuat dengan HTML biasa.

## 1. Keputusan (jawaban user 7 Des)

| Topik | Keputusan |
| --- | --- |
| Lingkup | `/tentang` dan `/en/about`. Hero 3D, lantai HTML. Halaman lain tidak berubah |
| Wildan | Badan, wajah, rambut (quiff, jenggot) sama persis dengan `cast/wildan.ts` (pola `andiPustakawan.ts`). Baju ikut artefak: atasan hitam, lanyard ungu dengan kartu, papan klip di tangan kiri. Celana dan sepatu putih tetap |
| Hero | Balkon seperti artefak: Wildan di balik pagar balkon, lampu gantung ungu, dua spanduk (biru, hijau), papan KREATEKNO MUSEUM. Pagar menggantikan bibir meja, jadi `world/meja/kamera.ts` (bibir 8 px) dipakai |
| Interaksi | Pemandu tanpa mode: idle melihat papan klip, napas, kedip, kepala ikut kursor, reaksi diklik. Saat pengunjung mulai scroll, Wildan menoleh ke bawah dan menunjuk ke lantai berikutnya (sekali, seperti `look` di artefak). Tanpa mode baru |
| Lantai | Ikut artefak penuh: Lantai 4 Sekilas + Mengapa kami ada; Lantai 3 Legal + Tim (foto grup asli + 3 kartu); Lantai 2 Visi, misi, nilai; Lantai 1 Layanan + Cara kerja; Lobi Dipercaya oleh + Kantor + CTA. Label lantai, lampu sorot, vitrin, plakat emas, bingkai, tombol lift di kanan |
| Copy | Copy `pages.about` sekarang dipakai apa adanya (sama dengan artefak). Teks baru hanya label lantai, papan museum, label tombol lift (ID/EN), draf Claude, direview di akhir tahap |

## 2. Temuan riset (7 Des)

- **three.js:** tetap 0.186.1. Tidak ditemukan rilis baru yang dibutuhkan halaman ini; alasan menahan versi (PMREM r187, specular cahaya hemisfer r188) tetap berlaku karena museum memakai cahaya dan material yang sama dengan toko. Dicek ulang di [rilis GitHub](https://www.github.com/mrdoob/three.js/releases) dan [Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide) di awal M0.
- **Animasi muncul saat scroll:** CSS scroll-driven animations (`animation-timeline: view()`) baru Baseline "newly available" sejak Firefox 159, 27 Okt 2026 ([web.dev Oktober 2026](https://web.dev/blog/web-platform-10-2026), [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)). Browser HP lama belum tentu punya, jadi dipakai hanya sebagai tambahan di dalam `@supports`, dengan `about-reveal` (IntersectionObserver) yang sudah ada sebagai dasar, dan mati di reduced motion.
- **Tombol lift (scrollspy):** tautan anchor ke id section di dalam `<nav>` berlabel, `aria-current` dicerminkan dari keadaan visual dan dihapus (bukan `"false"`) di tautan yang tidak aktif, IntersectionObserver dengan margin tengah layar ([Chrome scrollspy guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/scrollspy)). Artefak menulis `aria-current="false"`; di situs diperbaiki.
- **Library baru:** tidak perlu.

## 3. Yang dipakai ulang

| Bagian | Di Museum |
| --- | --- |
| `world/pustaka/index.ts` (kanvas fixed di-scissor ke hero, loop 30 fps diam, WebGL2 sendiri, context lost, dispose) | `world/museum/index.ts` baru dengan struktur sama, tanpa rak dan mode |
| `world/meja/kamera.ts` | Dipakai tanpa perubahan; tinggi pagar balkon disamakan dengan bibir meja (0,88 m) dan permukaan (1,06 m) |
| `world/meja/tokoh.ts` (pose, blend, napas, kedip, kepala ikut kursor, reaksi klik, hitbox) | Dipakai dengan tabel pose penjaga |
| `cast/wildan.ts` | Direfactor jadi helper (warna, badan, wajah, rambut, kaki) tanpa mengubah hasil, seperti `andi.ts` di P2 Pustaka |
| Stage CSS `no3d`, crossfade 300 ms, reduced motion, tanpa WebGL | Sama; hero CSS dari artefak jadi versi tanpa 3D |
| `about.css`, `about-reveal`, `tentang-qa.mjs` | Diubah untuk lantai; QA diperluas |

## 4. Tahapan

Tiap tahap berhenti untuk review; screenshot hanya di chat.

### M0. Audit dan baseline

1. Cek ulang rilis three.js dan Next.js (tanpa upgrade kecuali disetujui).
2. Baseline regresi Solusi dan Pustaka (`solusi-baseline`, `etalase-qa`, `p5-qa`) dan Home K7–K12 (Wildan Home), karena `wildan.ts`, `meja/` dan `tokoh.ts` dipakai bersama.
3. Ukur Tentang sekarang (`tentang-qa.mjs`, LCP HP lab) sebagai pembanding.

### M1. Lantai HTML dan hero tanpa 3D

1. `AboutPage` disusun ulang: hero balkon (kicker, H1 = subtitle sekarang, lead, Konsultasi gratis; stage CSS: lampu, spanduk, papan KREATEKNO MUSEUM, Wildan CSS, pagar, petunjuk scroll), lalu Lantai 4, 3, 2, 1, Lobi dengan label lantai, lampu sorot, vitrin dan plakat emas (fakta), bingkai (legal), foto tim + 3 kartu, kartu visi/misi melengkung, 5 nilai, 4 layanan, 4 langkah cara kerja, dinding logo, kantor, CTA.
2. Tombol lift: `<nav>` berlabel, 6 tautan (balkon, 4, 3, 2, 1, L), `aria-current` hanya di lantai aktif, tersembunyi di hero dan saat CTA terlihat. Di HP: posisi dan ukuran diputuskan di review M1 (usulan: pil horizontal kecil di bawah layar).
3. Satu H1, H2 per lantai, JSON-LD `AboutPage` dan `BreadcrumbList` tetap, `#lantai-*` sebagai anchor.
4. Copy baru ID/EN di `messages` (`pages.about.museum.*`).
5. Cek: Playwright 360/375/768/1280/1440 × ID/EN, keyboard, axe, kontras teks di atas navy, tanpa scroll samping, tanpa em dash, reduced motion, build statis.

### M2. Wildan penjaga museum

Status 7 Des 2026: **disetujui**, termasuk kerah bulat dengan bidang V.

1. Refactor `cast/wildan.ts` jadi helper bersama; render lab Wildan Home sebelum/sesudah harus identik byte-for-byte (alat seperti `andi-snap.mjs`).
2. `cast/wildanPenjaga.ts`: atasan hitam (detail kerah ditanyakan di awal M2), lanyard ungu dan kartu putih, papan klip; tanpa kemeja ungu.
3. Pose di lab (`?lab=wildanPenjaga&pose=...`): `idle` (membaca papan klip), `look` (menoleh ke bawah), `point` (menunjuk ke bawah), `wave`, `nod`, reaksi diklik.
4. **Berhenti untuk review di chat:** depan, ¾, samping, belakang berdampingan dengan `wildan.png`. Target ≤ 16 ribu segitiga, 1 draw call.

### M3. Set balkon dan hero 3D

M3 disetujui pada 8 Desember 2026, termasuk greybox, tempo gerak dan cahaya balkon.

1. Greybox `sets/museum.ts`: dinding navy berpilar, pagar balkon (rel lavender, tiang), lampu gantung ungu, dua spanduk, papan KREATEKNO MUSEUM (kanvas, font halaman), lantai bawah samar di balik pagar. Skala Wildan supaya kepala dan bahu sebesar Heru dan Andi di layar. **Review greybox** desktop, tablet, HP.
2. `world/museum/index.ts`: kanvas di-scissor ke hero, kamera hero bersama, pengendali tokoh, kursor tangan di atas Wildan, crossfade dari hero CSS, WebGL2 di try/catch, context lost kembali ke hero CSS.
3. Gerak: idle papan klip, menoleh dan menunjuk saat scroll pertama, cahaya dan material final, reduced motion (tanpa gerak baru).

### M4. QA dan pengerasan

- Playwright 11 viewport: kamera, bibir pagar 8 px, Wildan di layar, tombol lift dan `aria-current`, keyboard, axe, reduced motion, tanpa WebGL, context lost, keluar route sebelum mount, console bersih.
- Anggaran (sama dengan Pustaka): chunk world Museum ≤ 230 KB gzip dengan three bersama, < 60 draw call, < 80 ribu segitiga, bangun Wildan ≤ 150 ms di GPU laptop, LCP HP lab < 2,5 s.
- Regresi: Solusi, Pustaka, Home K7–K12, `tentang-qa`, `privasi-qa`.
- Typecheck, ESLint, Prettier, `next build`; tes HP fisik lewat `site-prod-3300`.

**Selesai bila** `/tentang` dan `/en/about` tampil sebagai museum dengan Wildan di balkon dan lima lantai HTML di desktop, tablet dan HP (juga tanpa WebGL dan reduced motion), Solusi, Pustaka dan Home tidak regresi, dan user menyetujui.

## 5. Risiko

| Risiko | Mitigasi |
| --- | --- |
| Refactor `wildan.ts` menggeser Wildan di Home | Render sebelum/sesudah identik byte-for-byte; regresi Home K7–K12 |
| Atasan hitam di latar navy tidak terbaca | Rim light dan fill seperti Andi, cek siluet di greybox |
| Halaman Tentang memanjang dan berat | Lantai tetap HTML statis, gambar logo `sizes` kecil, 3D hanya di hero dan di-scissor |
| Tombol lift menutupi isi di HP | Diputuskan di review M1, diuji 360 px |

## 6. Hasil M0 (7 Des)

### 6.1 Rilis library

| Library | Temuan | Keputusan |
| --- | --- | --- |
| three | `latest` di npm 0.187.0 (30 Okt), sudah dikenal sejak P0 Pustaka (PMREM, scissor/viewport). Belum ada r188 di npm | Tetap **0.186.1** |
| Next.js | Situs 16.4.5. Sesudahnya rilis 16.4.6 (9 Nov) dan 16.5.0 (2 Des). Advisory keamanan terakhir yang tercatat di GitHub semuanya ditambal di 16.4.5 (3 Nov); tidak ada advisory baru sesudahnya | **Tidak diubah.** Upgrade bisa diusulkan terpisah, tidak dibutuhkan Museum |

### 6.2 Baseline regresi (build produksi, port 3200, SwiftShader)

Hasil rekaman ada di scratchpad sesi (bukan repo). Screenshot hanya di chat.

| Yang direkam | Alat | Hasil |
| --- | --- | --- |
| Wildan Home K8, K9.1, K11, K12 (pc 1280×720, hp 450×800) | `tools/museum/wildan-home.mjs` (baru; `record` / `compare`, SHA-256 + draw call + segitiga, toleransi 0,1% piksel > 8/255) | Dua run: 5 dari 8 frame identik byte-for-byte, 3 berbeda di bawah toleransi (pc K8 0,000%, pc K9.1 0,001%, hp K9.1 0,010%). Draw call/segitiga sama. Alat dipakai sebagai regresi di M2 |
| Wildan di lab (sheet, wajah, flat, hemat, pose K8, potret dpr 2) | `tools/pustaka/andi-snap.mjs OUT wildan` | Dua run **identik** byte-for-byte; ini bukti utama refactor `wildan.ts` di M2 |
| Solusi 11 viewport | `solusi-baseline.mjs record` | Bibir 8,000 px di semua viewport; hero 42 draw call / 27.232 segitiga (≥ 768 px, 1024×1366: 37.678), HP 37 / 12.356; Cari "dokumen" 3 kotak. Angka berbeda dari P0 Pustaka (30 dc) karena pekerjaan toko sesudahnya; rekaman ini baseline baru |
| Pose kasir Solusi (mode normal) | `solusi-tokoh.mjs record` | Terekam |
| Etalase Solusi | `etalase-qa.mjs` | 114/114 |
| Pustaka | `p5-qa.mjs` | 315/315 |
| Tentang sekarang | `tentang-qa.mjs` | 178/178 |

Console di semua alat hanya 404 analytics lokal (sudah dikenal).

### 6.3 Anggaran pembanding (lab HP: 390×844, CPU 4×, 4G lambat, 5 kali, median)

| Ukuran | Hasil |
| --- | --- |
| LCP `/tentang` (tanpa 3D) | 912 ms (896–1.100) |
| LCP `/artikel` | 1.012 ms |
| LCP `/solusi` | 1.444 ms |
| Chunk dunia Pustaka + three | 172,3 KB gzip |
| Bangun Andi di halaman | median 89 ms, p95 107 ms |

`p5-budget.mjs` kini menerima `LCP_PATHS` (default tetap `/artikel,/solusi`). Di Git Bash perlu `MSYS_NO_PATHCONV=1`, karena tanpa itu `/tentang` diubah jadi path Windows.

### 6.4 Catatan untuk M1–M3

- Target Museum mengikuti Pustaka: LCP HP `/tentang` tetap < 2,5 s (sekarang 0,9 s, jadi hero CSS harus tetap jadi elemen LCP sebelum 3D dimuat), chunk dunia ≤ 230 KB.
- `wildan-home` dan `andi-snap … wildan` diulang setelah refactor `wildan.ts` di M2; Solusi dan Pustaka diulang setelah `meja/` disentuh di M3.

## 7. Hasil M1 (7 Des)

### 7.1 Keputusan user di awal M1

| Topik | Keputusan |
| --- | --- |
| Lift di HP dan tablet | Di bawah 980 px tombol lift menjadi pil horizontal di tengah bawah layar (6 tombol 40 px). Di desktop pil tegak di kanan. Muncul setelah balkon, hilang saat CTA penutup terlihat |

Mengikuti artefak (tanpa ditanyakan ulang, sesuai keputusan "ikut artefak penuh"): H1 menjadi tagline `story.subtitle` dengan kicker "Sekilas Kreatekno"; `story.p2` pindah ke papan dinding Lantai 4 dengan H2 tersembunyi "Sekilas Kreatekno"; ikon nilai diganti nomor emas di plakat; CTA penutup menjadi section sendiri setelah Lobi.

### 7.2 Yang dibangun

- **`AboutPage.tsx`** disusun ulang: balkon (hero navy, Wildan CSS, lampu, dua spanduk, papan KREATEKNO MUSEUM, pagar, panah turun), lalu Lantai 4 (papan dinding, vitrin plakat kuningan, poster >90%), Lantai 3 (dokumen legal berbingkai kayu, foto tim berbingkai, 3 stand), Lantai 2 (prasasti visi dan misi, 5 plakat nilai di atas tumpuan), Lantai 1 (4 etalase layanan dengan benda CSS, 4 panel cara kerja), Lobi (dinding logo, papan kantor kayu, pintu kaca), CTA. Anchor per bahasa: `balkon`, `lantai-4` … `lobi` (ID) dan `balcony`, `floor-4` … `lobby` (EN). Font mono JetBrains Mono dimuat di halaman ini seperti Pustaka.
- **`MuseumLift.tsx`** (client): `<nav>` berlabel, `aria-current="true"` hanya di lantai yang melintasi tengah layar (atribut dihapus di tautan lain), `inert` saat tersembunyi, Wildan CSS menoleh dan melambai sekali saat scroll pertama (tidak di reduced motion). Klik tombol lift dan panah balkon meluncur halus ke lantainya (instan di reduced motion), memperbarui hash dan memindahkan fokus ke lantai itu. Gulir halus sengaja tidak dipasang di `html`, karena membuat find-in-page, Back dan scroll skrip ikut lambat (ketahuan dari QA: logo lazy tidak termuat dan lift membaca posisi di tengah gulir).
- **`about.css`** ditulis ulang dengan awalan `mu-` (kelas `.frame`, `.card`, `.tag` dipakai global oleh etalase dan pustaka). Hero bertumpuk (balkon di atas, copy di bawah) sampai 900 px; 901–1180 px Wildan digeser ke kanan dan diperkecil supaya tidak pernah di belakang teks; tombol hero selebar layar hanya ≤ 560 px. Label poster "Mengapa kami ada" `#fff1b8` (emas `#f3dc78` di ungu hanya 4,36:1 untuk teks 12 px). Animasi muncul tetap `about-reveal` (scroll-driven dalam `@supports`, mati di reduced motion).
- **Copy baru** `pages.about.museum.*` ID/EN: papan MUSEUM, label stage, nama lift, Lantai/Floor, Lobi/Lobby, Balkon/Balcony, panah turun, label tiap lantai.
- **Alat:** `tools/legal/tentang-qa.mjs` diperbarui (H1 tagline, 10 H2, urutan lantai, foto dan logo di kelas baru, tombol WhatsApp `about-hero` + `about-cta`, lift: 6 tautan, tersembunyi di balkon, tampil di Lantai 3 dengan satu `aria-current`, tegak/horizontal sesuai lebar dan di dalam layar, lompat ke Lantai 1, tersembunyi di CTA; axe dijalankan dengan reduced motion karena axe membaca warna kartu yang sedang beranimasi sebagai pudar). Baru: `tools/museum/m1-shots.mjs` (screenshot per benda pajangan; screenshot satu halaman penuh Chromium mengulang potongan hero di halaman sepanjang ini).

### 7.3 Dicek (build produksi)

- `tentang-qa.mjs` **248/248** (ID/EN × 360, 375, 768, 1280, 1440): satu H1, tanpa scroll samping, kanonik dan hreflang, JSON-LD, tanpa em dash, tanpa cookie/storage, reveal tidak menyembunyikan isi, axe tanpa pelanggaran serious/critical, console bersih, lift, plakat Home K9b.
- Wildan CSS tidak menimpa H1 atau lead di 360, 768, 820, 1024, 1180 (dicek dengan rect), tanpa scroll samping.
- LCP HP lab `/tentang` median **1.032 ms** (M0: 912 ms; target < 2,5 s).
- Typecheck, ESLint seluruh situs, Prettier, `next build`. Screenshot hanya di chat.

### 7.4 Belum

- Review user dan tes HP fisik (`site-prod-3300`).
- Wildan CSS tetap sederhana (rambut quiff dan jenggot dari bentuk CSS); Wildan sebenarnya dibuat di M2 dan tampil di M3.

## 8. Hasil M2

### 8.1 Tokoh dan pose

Wildan Home (1,77 m) dan penjaga museum memakai spesifikasi badan dan wajah yang sama, termasuk lukisan goatee, geometri dan tekstur quiff, celana, sabuk serta sepatu. Di lab, penjaga memakai atasan hitam berlengan panjang dengan bidang V abu gelap, lanyard ungu dan kartu putih bertanda bulatan ungu seperti artefak. Papan cokelat dengan kertas krem dan penjepit logam mengikuti tulang tangan kiri pada semua pose.

Buka `/?lab=wildanPenjaga&pose=all` untuk melihat enam pose. `idle` membaca papan, `look` menoleh ke bawah, `point` mengarahkan tangan kanan ke lantai berikutnya, `wave` melambai, dan `nod` mengangguk. Pose `click` juga bisa ditinjau langsung. Klik pada tokoh menampilkan reaksi sesaat, lalu mengembalikannya ke pose sebelumnya.

### 8.2 Anggaran tokoh

Pada pengukuran awal M2, kualitas penuh memakai **14.642 segitiga** dan mode hemat **9.258 segitiga**. Keduanya memakai **1 draw call** untuk tokoh, satu SkinnedMesh, satu material dan satu tata letak atlas untuk warna dan kekasaran. Pengukuran draw call memakai satu tokoh tanpa lantai atau pass bayangan. Atlas warna berukuran 1024 × 1024 px pada kualitas penuh dan 512 × 512 px pada mode hemat. Hasil setelah perbaikan visual ada di bagian 8.5.

Median waktu pembangunan kualitas penuh **89 ms** di Edge dengan SwiftShader, dari tujuh pemuatan lab terpisah (99, 89, 88, 68, 78, 160, 123 ms). Angka ini mengukur panggilan `buildMember` sebelum render pertama.

### 8.3 Review visual

Semua gambar review ada di scratchpad sesi, subfolder `m2/`. Gambar perbandingan menempatkan Wildan Home di kiri dan penjaga di kanan.

- Sudut pandang: `depan.png`, `tiga-perempat.png`, `samping.png`, `belakang.png`.
- Pose: `idle.png`, `look.png`, `point.png`, `wave.png`, `nod.png`, `click.png`.
- Ikhtisar dan acuan tim: `ringkasan.png`, `acuan-turnaround.png`.

Pertanyaan review: apakah kerah bulat sederhana dengan bidang V abu gelap sudah sesuai? Artefak menentukan bentuk dan warna bidang V, tetapi potongan kerah di sekitar leher kurang jelas. Integrasi hero balkon dan gerak saat pengunjung mulai menggulir masuk M3. Tes HP fisik masih menunggu.

### 8.4 Verifikasi produksi

- Enam PNG Wildan lama di lab (sheet, wajah, flat, hemat, K8, potret DPR 2) identik byte demi byte dengan M0, termasuk SHA-256 dan statistik geometri.
- Home lulus 8/8 untuk K8, K9.1, K11 dan K12 di PC dan HP. Sebanyak 5/8 PNG identik byte demi byte. Pada sisanya, persentase piksel yang melampaui 8/255 adalah pc K8 0,00011%, pc K9.1 0,00152%, hp K9.1 0,00972%. Ambang M0 ialah 0,1%. Draw call dan segitiga cocok di seluruh frame.
- Sebelum perbaikan, dua rekaman langsung K11 sesekali kehilangan Bu Dewi di pintu (4,897% piksel di HP, 2,155% di PC). Penempatan ulang kru di ruangan sekarang membatalkan cache pose luar di `site/world/index.ts`. Dengan demikian, frame berikutnya menempatkan Bu Dewi kembali di pintu sesuai baseline.
- Reaksi klik diuji pada tokoh dan latar. Klik pada tokoh menampilkan pose reaksi lalu mengembalikan pose semula.
- Build menghasilkan 75 halaman. Typecheck, ESLint dan Prettier lulus untuk kode M2. QA Tentang lulus 248/248 pada kedua bahasa dan lima lebar layar. Pada percobaan sebelumnya, beberapa pemeriksaan membaca logo atau posisi lift sebelum siap.

Bukti lab ada di `m2/lab/`, Home di `m2/home-k11/`, metrik di `m2/budget.json`, dan QA di `m2/tentang-qa/report.json`.

### 8.5 Perbaikan visual penjaga, 7 Desember 2026

- **Pinggang.** Kelim lama berhenti di dalam sabuk putih pada ketinggian 0,79 m. Kelim baru melewati sabuk dan menutup bagian atas kaki celana hingga 0,742 m di ruang model. Pada render depan dan belakang 520 × 840 px, tepi bawah hitam kini berada pada satu baris piksel di seluruh 116 kolom tengah yang diukur (sebelumnya naik-turun 4 px).
- **Bahu.** Pangkal lengan lama berupa tutup pendek yang berputar dengan lengan atas. Saat lengan terangkat, tutupnya terlihat terpisah dari badan baju. Pangkal baru berbentuk setengah bola dengan pusat tepat di sendi, dan potongan bahu mengikuti lengkungnya sampai ke dada.
- **Tengkuk.** Proyeksi tekstur wajah memakai koordinat x dan y yang sama untuk dagu dan belakang rahang. Bidang belakang rahang penjaga sekarang memakai warna kulit dari atlas dan mengikuti tulang kepala. Pada area bercak yang sama di render belakang, jumlah piksel gelap turun dari 298 ke 0. Potongan kepala dari tampak depan identik piksel demi piksel.

Empat sudut, enam pose dan `ringkasan.png` sudah diperbarui di scratchpad `m2/`. Di `m2/fix/`, `pinggang-depan.png`, `pinggang-belakang.png`, `bahu-belakang.png` dan `tengkuk-belakang.png` menampilkan potongan sebelum dan sesudah dari kamera yang sama. Sambungan kedua bahu dan tengkuk juga diperiksa di keenam pose dari belakang pada kualitas penuh dan hemat (`enam-pose-belakang-penuh.png` dan `enam-pose-belakang-hemat.png`).

Di build produksi, penjaga memakai **14.834 segitiga pada kualitas penuh** dan **9.394 pada mode hemat**, masing-masing **1 draw call**. Enam PNG lab Wildan Home identik byte demi byte dengan M0. Delapan frame Home lulus pembanding M0 dengan statistik render yang sama. Lima PNG identik. Pada tiga sisanya, selisih di atas 8/255 terjadi pada 1 piksel di PC K8, 14 di PC K9.1, dan 6 di HP K9.1 (maksimum 0,00167% terhadap ambang 0,1%). Bukti rekaman ulang ada di `m2/fix/lab/`, `m2/fix/home/` dan `m2/fix/budget.json`.

## 9. Hasil M3 (greybox)

**7 Desember 2026. Status M3: greybox selesai, menunggu review.**

### Balkon dan kamera

Hero ID dan EN memakai satu set balkon. Dinding navy memiliki pilar dan ceruk galeri bawah. Di depannya ada dua spanduk, lampu gantung ungu, papan nama bertekstur kanvas dengan font mono halaman, serta rel lavender dengan tiang. Tepi depan berada pada y = 0,88 m dan z = 0. Puncak rel belakang berada pada y = 1,06 m. Jarak antara kedua rel memberi ruang untuk melihat tiang dan lantai bawah.

Wildan membaca papan klip dengan model dan kerah yang disetujui di M2. Pada posisi yang sama dengan dua tokoh lain, tinggi nominal setelah penskalaan adalah 3,22 untuk Wildan (1,77 × 1,82), 3,19 untuk Heru dan 3,21 untuk Andi. Lampu isi dan cahaya tepi sementara memisahkan atasan hitam dari dinding navy. Di lebar 900 px ke bawah, kamera mengikuti baris panggung di atas teks.

Modul 3D diminta setelah hero HTML mendapat kesempatan tampil. Render pertama memicu crossfade 300 ms. Saat reduced motion aktif, Wildan tetap dalam pose baca dan perpindahan terjadi langsung. Kanvas fixed hanya menggambar bagian panggung yang terlihat. Saat WebGL2 tidak tersedia atau konteks hilang, pengunjung melihat balkon CSS. Listener dipasang langsung pada kanvas sesuai [dokumentasi MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event).

### Pengukuran pada build produksi

| Ukuran | Hasil | Target |
| --- | --- | --- |
| Draw call hero | 18 di kelima viewport, ID dan EN | < 60 |
| Segitiga hero | 16.042 di 1440, 1024 dan 768 px. Kualitas hemat 10.602 di 390 dan 360 px | < 80.000 |
| Celah bibir pagar ke bawah panggung | 8,000 px pada 10 tangkapan | 8 px |
| Seluruh impor dinamis dunia Museum, gzip | 188.263 byte (183,9 KiB) untuk empat chunk, termasuk Three.js dan kode tokoh bersama. Chunk khusus Museum 9.224 byte | ≤ 230 KiB |
| Pembangunan Wildan, GPU laptop | Median 77 ms dari tujuh pemuatan (73–83 ms, Intel UHD lewat ANGLE/D3D11) | ≤ 150 ms |
| LCP lab HP `/tentang` | Median 1.080 ms pada 390×844, CPU 4× dan 4G lambat. Lima sampel 1.080, 1.184, 1.148, 1.016 dan 996 ms. M0 mencatat 912 ms | < 2.500 ms |

Pada sepuluh tangkapan, elemen LCP tercatat sebagai H1 atau paragraf pembuka hero. Kanvas berhenti menggambar saat keluar viewport dan tampil kembali saat pengunjung kembali ke balkon.

Build menghasilkan 75 halaman. Typecheck dan ESLint lulus. Kelima file aplikasi yang dibuat atau diubah lulus Prettier. Pemeriksaan seluruh situs mencatat 41 file lama, sama seperti pada M2. Di 390×844, mematikan WebGL sejak awal dan menghilangkan konteks setelah render keduanya mengembalikan tampilan CSS. Dua cuplikan panggung setelah mengaktifkan reduced motion identik.

### Regresi terhadap M0

- **Solusi.** Baseline 11 viewport cocok dalam toleransi untuk angka dan 33 tangkapan hero, Etalase dan Cari. Bibir meja tetap 8,000 px. Etalase lulus 114/114. Perbandingan pose kasir pada 1440×900 dan 390×844 cocok dengan M0 saat dijalankan tersendiri. Pada run awal bersamaan dengan pengujian lain, urutan sampel pose desktop dan durasi reaksi klik berbeda.
- **Wildan lama.** Keenam PNG lab identik byte demi byte. Delapan frame Home cocok untuk draw call dan segitiga. Lima PNG identik dan tiga frame (PC K8, PC K9.1 dan HP K9.1) berada di bawah ambang 0,1% piksel M0.
- **Pustaka.** QA produksi lulus 315/315 di 11 viewport.
- **Tentang.** `tools/legal/tentang-qa.mjs` lulus 248/248 pada build akhir, dengan skrip dan ambang M2. Pada run awal yang berjalan bersama tes lain, 242/248 lulus. Pemeriksaan foto dan lift saat itu membaca keadaan sebelum siap. Server produksi port 3200 dihentikan setelah verifikasi.

### Bukti visual dan pertanyaan review

Sepuluh PNG hero tersedia di scratchpad sesi dalam `m3/`, dengan pola `id-LEBARxTINGGI.png` dan `en-LEBARxTINGGI.png`. Ukurannya 1440×900, 1024×768, 768×1024, 390×844 dan 360×740. Versi tanpa WebGL ada di `id-390x844-tanpa-webgl.png`. Gambar hanya untuk review di chat.

Apakah ukuran kepala dan bahu Wildan serta bukaan antara rel sudah pas di desktop dan HP? Gerak menoleh dan menunjuk saat scroll, kursor tangan, cahaya dan material final menunggu keputusan review. Tes HP fisik masuk M4.

## 10. Hasil M3 (gerak dan material)

Pada 8 Desember 2026, user menyetujui komposisi greybox, ukuran Wildan dan bukaan rel. Kamera, skala serta geometri balkon mengikuti hasil persetujuan itu.

Wildan membaca papan klip, bernapas, berkedip dan sesekali mengangkat pandangan. Pada desktop kepalanya dapat mengikuti kursor. Saat scroll pertama mencapai 12 px, pengendali tokoh menampilkan pose menoleh selama 0,85 detik dan menunjuk selama 1,35 detik, lalu membaur kembali ke pose baca. Ketukan atau klik pada permukaan tokoh yang terlihat memicu reaksi kaget selama 0,85 detik. Rel dan tiang di depan tokoh menutup area klik. Reaksi ini dekoratif. Tautan lift, navigasi keyboard dan deskripsi panggung tetap tersedia di HTML.

Satu pemicu di `MuseumLift` memilih animasi CSS atau 3D sesuai kesiapan dunia saat pengunjung menggulir. Pada reduced motion, pose baca diam. Saat panggung keluar layar atau tab tersembunyi, pekerjaan render berhenti. Cahaya tepi lavender dan cahaya isi dari depan kanan memperjelas bahu hitam. Lampu gantung ungu menerangi dinding dengan cahaya hangat. Dinding dan kain memakai permukaan kasap, rel memakai lapisan satin, dan tulisan papan memakai material kanvas bersama Pustaka dan Solusi.

### Pengukuran produksi

| Ukuran | Hasil | Anggaran |
| --- | --- | --- |
| Draw call | 18 di empat tangkapan hero | < 60 |
| Segitiga | 16.042 desktop dan tablet, 10.602 HP | < 80.000 |
| Empat chunk dunia, termasuk Three.js | 188.875 byte gzip (184,4 KiB), termasuk 9.836 byte khusus Museum | ≤ 230 KB |
| Bangun Wildan di laptop | Median 82 ms dari tujuh pemuatan, rentang 79–96 ms, Intel UHD melalui ANGLE/D3D11 | ≤ 150 ms |
| LCP lab HP, 390×844, CPU 4× dan 4G lambat | Median 1.136 ms. Lima sampel 1.208, 1.100, 1.128, 1.200 dan 1.136 ms | < 2.500 ms |
| Bibir pagar | 8,000 px pada empat tangkapan hero | 8 px |

Idle terukur 29,45 fps selama dua detik di desktop. Hitungan panggilan gambar berhenti saat panggung keluar layar dan saat uji simulasi tab tersembunyi. Menggulir kembali ke balkon mengaktifkan render. Klik latar dan pagar tidak memicu reaksi. Klik dada di desktop dan tap di emulasi HP memicu reaksi dan kembali ke idle. Pada reduced motion, potongan gambar panggung identik sebelum dan sesudah tap. Scroll kedua tidak memutar panduan lagi. Fallback tanpa WebGL menoleh satu kali.

### Regresi dan bukti review

Semua QA berjalan bergiliran pada build produksi yang menghasilkan 75 halaman. Enam PNG lab Wildan lama identik byte demi byte dengan M0. Home lulus 8/8 dengan draw call dan segitiga yang sama. Lima frame identik, selisih terbesar pada tiga lainnya 0,010% piksel (ambang 0,1%). Baseline Solusi cocok di 11 viewport dan 33 tangkapan. Urutan pose serta reaksi kasir desktop dan HP cocok. Pustaka lulus 315/315, Etalase 114/114 dan Tentang 248/248. Typecheck, ESLint dan Prettier lulus untuk lingkup perubahan aplikasi. Server produksi port 3200 sudah dihentikan.

Bukti ada di scratchpad sesi `m3b/`. Empat render hero ialah `id-1440x900.png`, `id-768x1024.png`, `id-390x844.png` dan `en-1440x900.png`. Urutan dan interaksi ada di `01-idle.png`, `02-menoleh.png`, `03-menunjuk.png`, `04-idle-kembali.png`, `05-klik.png`, `06-reduced-motion.png`. Ringkasan visual untuk chat ada di `urutan-gerak.png`.

**M3 disetujui pada 8 Desember 2026.** User menerima tempo menoleh dan menunjuk serta cahaya pada bahu Wildan. Tes HP fisik menunggu tahap M4.

## 11. Hasil M4 (8 Des)

M4 dikerjakan Codex lewat CLI dan berhenti di tengah karena kredit workspace Codex habis. Laporan akhirnya tidak terbit, jadi pemeriksaan terakhir dan catatan ini diselesaikan Claude pada build produksi yang sama.

### 11.1 QA Museum

`tools/museum/m4-qa.mjs` (baru) memeriksa 11 viewport (1920×1080 sampai 360×740) dalam ID dan EN. Yang diperiksa:
- bibir pagar 8 px, dan Wildan utuh di panggung tanpa menimpa teks hero;
- tombol lift, `aria-current`, urutan Tab, dan fokus setelah lompat lantai;
- axe dan reduced motion;
- tanpa WebGL dan kehilangan konteks (`WEBGL_lose_context`);
- pindah rute sebelum dunia siap;
- console bersih.

Hasil akhir: semua cek lulus di 11 viewport.

Temuan yang diperbaiki Codex tanpa mengubah desain M3:
- Di 390×844, telapak Wildan keluar dari batas panggung sekitar 54 px. Posisi tokoh di HP disesuaikan.
- Tombol turun di HP hilang dari urutan Tab, dan lift sulit dijangkau dari lantai. Jalur fokus diperbaiki.
- Next menyimpan kanvas lama saat pengunjung pindah rute sebelum 3D siap. Masa hidup kanvas diperbaiki.
- axe menandai nama aksesibel pemilih bahasa di desktop karena teks yang terlihat ("ID") tidak ada di namanya. Label `LangSwitch` kini "ID (Bahasa Indonesia)" dan "EN (English)". Perubahan ini berlaku di semua halaman.

Perapian oleh Claude:
- **Peringatan shader:** QA menganggap peringatan kompilasi shader dari driver Direct3D (X4122, pembulatan angka di HLSL; program tetap ter-link) sebagai error console. Peringatan ini kini diabaikan khusus untuk log `THREE.WebGLProgram`.
- **Tes Home `issue34.mjs`:** Codex sempat melonggarkan tes ini, padahal kegagalannya ("integrated area order") sudah tercatat sejak 17 Nov. Perubahan itu dikembalikan karena di luar lingkup Museum.
- **File SWC sementara:** Codex menyalin binding SWC ke `site/node_modules/@swc/core` untuk mengatasi masalah cache build. File itu dihapus, dan build berhasil tanpa file tersebut.

### 11.2 Anggaran (build produksi)

| Ukuran | Hasil | Target |
| --- | --- | --- |
| Chunk dunia termasuk Three.js | 188.873 byte gzip (184,4 KiB) | ≤ 230 KB |
| Draw call / segitiga hero | 18 / 16.042 (HP 10.602) | < 60 / < 80.000 |
| Bangun Wildan | median 82 ms (M3), tidak berubah di M4 | ≤ 150 ms |
| LCP lab HP `/tentang` | median 1.320 ms | < 2.500 ms |
| LCP lab HP `/en/about` | median 1.264 ms | < 2.500 ms |

### 11.3 Regresi (dijalankan ulang oleh Claude, bergiliran)

- `m4-qa` lulus di 11 viewport, ID dan EN.
- Tentang 248/248, Privasi 160/160, Pustaka p5-qa 315/315 dan Etalase 114/114.
- Wildan lab 6/6 identik byte dengan M0, dan Home lulus dalam toleransi.
- Baseline Solusi cocok di 11 viewport (dari run Codex).
- Typecheck, ESLint dan Prettier lulus untuk file yang diubah, dan `next build` menghasilkan 75 halaman.

### 11.4 Belum

- Tes HP fisik lewat `site-prod-3300`.
- Review user dan commit.
- Keputusan user tentang perbaikan 2 baris `site/world/index.ts` dari M2 (cache pose Bu Dewi di K11).
- Kegagalan lama `issue34.mjs` "integrated area order" di Home tetap ada dan di luar lingkup Museum.

## 12. Revisi balkon (8 Des)

Rel atas naik dari 1,06 m ke 1,72 m di ruang set. Panel navy opak menutup badan di bawah pagar, dengan tiang lavender sebagai relief. Bibir depan tetap pada y = 0,88 m dan z = 0. `pinHeroLip` tetap mematok bibir depan pada 8 px dari dasar panggung. Kamera dan transform Wildan memakai nilai M4. Fallback CSS memasang panel dan bibir depan pada posisi layar yang sepadan serta menampilkan Wildan dengan papan klip dan pena.

`write` menjadi pose awal di hero dan lab. Tangan kiri menyangga papan dan lengan kanan mengikuti bidang kertas. Satu putaran goresan berlangsung 0,82 detik, lalu diulang. Wildan mengangkat pena dan melirik sekitar satu detik setelah 5–9 detik menulis. Scroll pertama masih memicu menoleh 0,85 detik, lalu menunjuk 1,35 detik. Pergelangan saat menunjuk dinaikkan 0,10 m di ruang tokoh agar tangan terlihat di atas rel. Reaksi klik berlangsung 0,85 detik. Sesudah masing-masing gerak, Wildan kembali menulis. Reduced motion memakai pose `write` diam.

Pena menambah 48 segitiga ke skinned mesh Wildan dengan atlas yang sama. Panel menambah satu draw call dan 12 segitiga. QA Museum memeriksa sisi atas pagar terhadap bagian celana di bawah kelim, kedalaman cakupan panel ke bawah, serta opasitas panel 3D dan CSS.

QA Museum lulus **242/242** pada 11 viewport dalam ID dan EN. Bibir depan terukur **8,000 px** di seluruh matriks. Selisih posisi tepi atas 3D dan CSS paling jauh 0,70 px. Wildan utuh di dalam panggung dan berada di luar teks hero. Bagian celana di bawah kelim berada setidaknya 3,40 px di bawah tepi atas rel pada sampel pose awal ID. Dalam 77 frame gerak pada 1440×900, tidak terdeteksi penetrasi garis tengah pena ke volume dalam papan. Gambar panggung reduced motion identik setelah tap dan jeda lebih dari sembilan detik.

| Anggaran | Hasil produksi |
| --- | ---: |
| Wildan penuh dan hemat | 1 draw call · 14.882 / 9.442 segitiga |
| Hero penuh dan hemat | 19 draw call · 16.102 / 10.662 segitiga |
| Empat chunk Museum termasuk Three.js | 190.207 byte gzip (185,7 KiB) |
| LCP HP lab `/tentang` | 1.200 ms, median lima kunjungan |
| LCP HP lab `/en/about` | 1.324 ms, median lima kunjungan |

Tentang lulus 248/248, Privasi 160/160, Pustaka 315/315, dan Etalase 114/114. Enam PNG lab Wildan lama identik byte demi byte dengan M0. Home cocok 8/8 dengan statistik render yang sama. Enam PNG identik dan dua lainnya masing-masing berbeda satu piksel di atas 8/255. Typecheck, ESLint dan Prettier pada file revisi lulus. Pengecekan Prettier seluruh situs melaporkan 41 file lama di luar perubahan ini. Laporan dan 18 tangkapan layar review tersedia di scratchpad sesi, folder `m4r/`.

Build default di sesi sandbox tertahan pada izin cache SWC dan akses Google Fonts. Build produksi lokal memakai binding SWC yang sudah tersedia di scratchpad dan diverifikasi identik dengan payload paket, serta 13 WOFF2 dari cache Next.js lokal melalui mekanisme mock respons font. Font mentah di keluaran build cocok dengan cache, termasuk tiga subset Latin yang dipreload.

### 12.1 Pose menulis

Tepi atas papan kini condong ke arah pengunjung. Kemiringan pitch **40° dari vertikal** (40,12° terukur setelah roll kecil) membuat kamera hero menangkap punggung cokelat dan penjepit. Tangan kiri menyangga sisi bawah papan. Kertas menghadap ke atas dan ke arah Wildan; pena di tangan kanan menyusuri kertas dari balik papan. Kepala sedikit menunduk mengikuti goresan.

Pergelangan dan ujung pena bergerak relatif terhadap papan saat Wildan menoleh, menunjuk, bereaksi saat diklik, dan kembali menulis. Saat kembali dari samping, ujung pena menuju sisi kertas sebelum mencapai tepi papan. Satu siklus goresan tetap 0,82 detik, dengan lirikan sekitar satu detik setelah 5–9 detik menulis. Reduced motion menahan pose menulis.

Uji persilangan segitiga pada 5.280 frame mencakup model penuh dan hemat, putaran goresan, lirikan, scroll, serta klik dari kedua arah dan di tengah gestur pada 12, 20, 30, dan 60 fps. Tidak terdeteksi tembus pada tangan, lengan baju, pena, papan, badan, atau lanyard dan kartu dalam pasangan yang diuji. Jarak ujung pena ke kertas pada target pose menulis sekitar 0,61 mm di ruang tokoh. Reduced motion di browser mempertahankan gambar panggung yang identik setelah tap dan jeda 9,5 detik.

Wildan memakai 14.882 segitiga pada kualitas penuh dan 9.442 pada mode hemat, dengan satu draw call untuk masing-masing. Hero pada 1440×900 dan 390×844 memakai 19 draw call dan masing-masing 16.102 dan 10.662 segitiga. Bibir depan terukur 8,000 px pada kedua ukuran. Enam PNG Wildan versi Home identik dengan M0. Tentang lulus 248/248 pada pengulangan. TypeScript langsung, ESLint, dan Prettier lulus untuk lingkup revisi.

Build produksi dan `next typegen` tertahan pada izin cache binding SWC. Uji browser memakai cache Next.js dari sesi sebelumnya dengan modul Museum dari kode revisi. QA Museum lulus 220/242, termasuk semua pemeriksaan fungsional. Sebanyak 22 pemeriksaan konsol gagal karena lingkungan uji memuat Three.js dari bundel cache dan modul Museum yang baru. Bukti lab, hero, dan interaksi ada di scratchpad `m4r2/`.

Status tahap 17 tetap **M4 selesai teknis, menunggu tes HP fisik dan review**. Pertanyaan review: apakah tinggi rel dan lama lirikan sekitar satu detik terasa pas pada layar HP?

### 12.2 Verifikasi ulang dengan build produksi normal (8 Des)

Build produksi di luar sandbox Codex lulus. Pada build itu:

- QA Museum lulus di semua 11 viewport, ID dan EN.
- Peringatan konsol "Three.js dobel" yang muncul di uji Codex tidak muncul lagi. Begitu juga peringatan preload CSS global yang sempat terlihat sekali di 1920 dengan server dingin.
- Tentang lulus 248/248.
- Enam PNG Wildan lab identik byte demi byte dengan M0.
- TypeScript, ESLint dan Prettier lulus untuk lingkup Museum.

Keputusan user: rel atas yang baru melintas di belakang tombol "Konsultasi gratis" hero pada desktop dan tablet. User memilih membiarkannya, dan tombol tidak dipindah.

## 13. Masukan tes HP (8 Des)

Di Chrome Android fisik, balkon Museum menampilkan fallback CSS sementara Pustaka dan Solusi menampilkan dunia 3D. Pada Chrome laptop dengan emulasi 375 × 812, Museum lama siap merender. Di viewport yang sama, kabel dan kap lampu setelah kartu layanan melintasi tombol “Lihat solusi”. Dokumen ID setinggi 16.277 px.

### Balkon 3D

- Kode lama menunggu modul Museum dan `document.fonts.load()` dalam satu `Promise.all`. Jika `load()` ditolak atau melempar `SyntaxError`, konteks WebGL2 belum diminta dan hero tetap memakai CSS. Uji Playwright dengan `SyntaxError` paksa mereproduksi keadaan itu. Pustaka menggambar papan dengan monospace sambil menunggu font dekoratif. Kegagalan font terbukti dapat memicu gejala tersebut. Penyebab pada perangkat user masih perlu dibuktikan.
- Museum sekarang menggambar papan memakai monospace dan menggantinya ketika font halaman siap. Kanvas tetap dipasang langsung pada `body`, mengikuti Pustaka dan Solusi. Jalur WebGL2 mencoba pengaturan lama dahulu, lalu mencoba ulang dengan preferensi GPU default dan tanpa antialias jika konteks pertama ditolak. DPR dibatasi anggaran viewport dan renderbuffer GPU.
- Papan kanvas 1.024 × 300 memakai pembuat dan material yang juga dipakai Pustaka dan Solusi. Atlas warna Wildan hemat berukuran 512 × 512. WebGL2 mendukung tekstur NPOT ini, dan Three membaca matriks tulang dari tekstur kecil. Pena menambah satu tulang tanpa memperbesar array uniform vertex. Three memilih presisi yang tersedia. Museum menambah satu point light terhadap tiga directional light Pustaka. Jika program pertama gagal, Museum menyimpan log shader dan mencoba ulang tanpa point light. CSS baru disembunyikan setelah ada panggilan gambar dan pemeriksaan WebGL frame pertama lulus.
- Buka `/tentang?debug3d` atau `/en/about?debug3d` untuk melihat tahap terakhir dan error pertama. Panel menyimpan informasi yang sama di `window.__museumDebug` selama halaman aktif. Jika kegagalan terulang, tangkapan layar panel, model HP, dan versi Chrome diperlukan untuk mengisolasi penyebab perangkat.

Rujukan teknis. [MDN tentang FontFaceSet.load](https://developer.mozilla.org/en-US/docs/Web/API/FontFaceSet/load) · [MDN tentang praktik WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Lantai dan tombol

Kap, kabel, serta sorot lampu memakai lapisan di belakang isi setiap pameran. Panjang kabel dan posisi kap pada pameran susulan mengikuti ruang antarpameran. Tombol “Lihat solusi” tetap berada setelah empat layanan. Pengukuran pada HP, tablet, dan desktop memeriksa kotak kap dan kabel serta hit test terhadap tombol.

Pada lebar sampai 760 px, grid fakta, legal, tim, nilai, dan langkah kerja memakai dua kolom, sedangkan logo klien memakai tiga. Dua kartu layanan yang lebih panjang memakai satu baris penuh dengan rincian dua kolom. Jarak dan ornamen dipadatkan, termasuk navigasi footer khusus pada rute Tentang yang sedang terlihat. Isi dan urutan copy ID/EN dipertahankan. Lift menentukan lantai aktif dari titik tengah viewport. Tes balapan navigasi di M4 sekarang menahan frame awal pemasangan kanvas karena font sudah opsional. `tools/legal/tentang-qa.mjs` dipakai tanpa perubahan pada sesi ini.

| Viewport dan bahasa | Balkon | Lantai 4 | Lantai 3 | Lantai 2 | Lantai 1 | Lobi | Dokumen |
| ------------------- | -----: | -------: | -------: | -------: | -------: | ---: | ------: |
| 360 × 740 ID        |    810 |    1.114 |    1.231 |    1.394 |    1.975 |  888 |   8.496 |
| 360 × 740 EN        |    756 |    1.069 |    1.270 |    1.417 |    1.988 |  888 |   8.465 |
| 375 × 812 ID        |    792 |    1.092 |    1.186 |    1.350 |    1.955 |  866 |   8.332 |
| 375 × 812 EN        |    758 |    1.048 |    1.242 |    1.375 |    1.860 |  866 |   8.213 |
| 390 × 844 ID        |    796 |    1.069 |    1.186 |    1.350 |    1.922 |  866 |   8.290 |
| 390 × 844 EN        |    761 |    1.004 |    1.202 |    1.324 |    1.837 |  843 |   8.045 |
| 414 × 896 ID        |    803 |    1.023 |    1.162 |    1.262 |    1.816 |  811 |   7.964 |
| 414 × 896 EN        |    743 |      979 |    1.140 |    1.220 |    1.782 |  789 |   7.741 |

Angka dalam piksel CSS. Tinggi dokumen mencakup CTA penutup dan footer. Di 375 × 812, tinggi ID berkurang 7.945 px (49%) menjadi 10,3 layar. Tinggi lantai dan dokumen pada 768 × 1024 dan 1.440 × 900 sama dengan baseline dalam kedua bahasa.

### Verifikasi dan status

- Build produksi baru dan `next typegen` tertahan oleh izin cache binding native SWC. Uji di port 3200 memakai build produksi sebelumnya dengan CSS, komponen, dan modul Museum terbaru. Pengulangan QA Museum memakai Three.js dari bundel yang sama dengan halaman lain, sehingga peringatan duplikasi dari percobaan cache pertama hilang.
- QA Museum lulus 242/242 pada 11 viewport ID dan EN. QA Tentang lulus 248/248, Privasi 160/160, Pustaka 315/315, dan Etalase 114/114. Enam PNG Wildan lab identik byte demi byte dengan M0. Geometri lampu, hit test tombol, copy, dan ukuran teks serta tap dicek hingga 320 px. TypeScript langsung, ESLint, dan Prettier untuk kode yang diubah lulus.
- Median LCP HP lab 1.832 ms pada `/tentang` dan 1.804 ms pada `/en/about`, dengan lima kunjungan per rute. Satu sampel EN mencapai 2.516 ms. Bukti dan 32 screenshot review tersedia di scratchpad `m4r3/`. Server QA port 3200 dihentikan.
- Build baru, tes ulang Chrome Android fisik, dan review kepadatan kartu masih diperlukan. Jika balkon tetap memakai CSS di HP, gunakan `/tentang?debug3d` dan catat model HP serta versi Chrome.

### 13.1 Target 14 layar dan pintu Lobi

Menindaklanjuti masukan tes HP 8 Desember, tata letak di bawah 768 px menambah ruang dari Balkon sampai Lobi. Padding kartu isi naik dari 8 ke 16 px, jarak antar pameran menjadi 52 px, dan line-height sebagian besar paragraf menjadi 1,6. Jarak judul, bidang antarlantai, serta padding CTA penutup juga bertambah. Copy dan urutan baca tetap sama.

- Empat kartu layanan dan empat langkah Cara kerja menjadi satu kolom, bersama profil tim, kartu nilai, serta daftar misi dan rincian layanan. Kartu legal ikut menjadi satu kolom karena deskripsi dua kartu pertama pada 375 px rata-rata sekitar dua kata per baris dalam ID dan kurang dari empat dalam EN.
- Papan fakta tetap dua kolom, dinding logo tetap tiga. Tautan ringkas di footer tetap memakai dua kolom pada HP.
- Kartu kantor mengisi lebar Lobi. Pintu berada di bawahnya dan sebelum CTA penutup, rata tengah, dengan rasio 2:3 dan lebar 120–160 px. Pintu tetap dekoratif dan di luar urutan fokus. Keempat ornamen layanan juga memakai baris sendiri di atas teks, dengan lebar visual sekitar 87–99 px.

| Viewport dan bahasa |    Balkon |      Lantai 4 |      Lantai 3 |      Lantai 2 |      Lantai 1 |        Lobi |        Dokumen |
| ------------------- | --------: | ------------: | ------------: | ------------: | ------------: | ----------: | -------------: |
| 360 × 740 ID        | 810 → 900 | 1.114 → 1.476 | 1.231 → 1.751 | 1.394 → 1.969 | 1.975 → 3.272 | 888 → 1.300 | 8.496 → 11.835 |
| 360 × 740 EN        | 756 → 842 | 1.069 → 1.448 | 1.270 → 1.777 | 1.417 → 1.943 | 1.988 → 3.221 | 888 → 1.274 | 8.465 → 11.700 |
| 375 × 812 ID        | 792 → 904 | 1.092 → 1.450 | 1.186 → 1.760 | 1.350 → 1.969 | 1.955 → 3.118 | 866 → 1.308 | 8.332 → 11.660 |
| 375 × 812 EN        | 758 → 844 | 1.048 → 1.422 | 1.242 → 1.785 | 1.375 → 1.892 | 1.860 → 3.093 | 866 → 1.282 | 8.213 → 11.468 |
| 390 × 844 ID        | 796 → 882 | 1.069 → 1.425 | 1.186 → 1.768 | 1.350 → 1.918 | 1.922 → 3.016 | 866 → 1.316 | 8.290 → 11.485 |
| 390 × 844 EN        | 761 → 847 | 1.004 → 1.376 | 1.202 → 1.763 | 1.324 → 1.892 | 1.837 → 3.011 | 843 → 1.291 | 8.045 → 11.311 |
| 414 × 896 ID        | 803 → 889 | 1.023 → 1.352 | 1.162 → 1.751 | 1.262 → 1.892 | 1.816 → 2.939 | 811 → 1.267 | 7.964 → 11.265 |
| 414 × 896 EN        | 743 → 851 |   979 → 1.301 | 1.140 → 1.751 | 1.220 → 1.892 | 1.782 → 2.883 | 789 → 1.267 | 7.741 → 11.092 |

Angka dalam piksel CSS, M4r3 → M4r4. Dokumen mencakup CTA penutup dan footer. Di 375 × 812, ID mencapai 14,4 layar dan EN 14,1 layar. Tinggi masing-masing lantai dan dokumen sama dengan M4r3 pada 768 × 1024 dan 1.440 × 900 dalam ID dan EN.

- Regresi Tentang lulus 248/248. QA Museum lulus 240/242 pada putaran pertama. Timeout lift dan peringatan preload CSS terjadi pada ID 1.024 × 1.366. Pengulangan kedua bahasa pada ukuran itu lulus 22/22. Skrip QA repo tetap dipakai langsung. Panel `?debug3d` mencapai `ready` di kedua bahasa pada 390 × 844.
- Kap dan kabel diperiksa pada setiap lebar bulat 320–1.440 px dalam ID dan EN, tanpa tabrakan. Hit test tombol “Lihat solusi”, reflow, ukuran teks, serta target sentuh Museum dan footer lulus pada matriks M4r3. Hasil axe bersih pada QA Museum dan Tentang.
- Build baru dan `next typegen` tertahan izin cache SWC. QA port 3200 memakai build produksi M4r3 dan stylesheet Museum revisi. `tsc --noEmit`, ESLint komponen Museum, dan Prettier stylesheet lulus. Server 3200 sudah berhenti. Laporan dan 15 screenshot review ada di scratchpad `m4r4/`. Build baru dan tes ulang di HP fisik masih terbuka.
