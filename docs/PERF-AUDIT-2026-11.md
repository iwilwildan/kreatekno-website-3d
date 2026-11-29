# Audit performa, loading, kualitas dan memori: November 2026

_Diukur 29 Nov 2026 pada deploy Vercel `https://kreatekno-website-3d.vercel.app/` (commit `373d050`). Alat: chrome-devtools-mcp 1.13.0 (trace, insight, Lighthouse, heap snapshot) dan skrip Playwright 1.64.1 (`tools/perf-audit/vitals.mjs`) untuk median 3 run. Sesi ini tidak mengubah kode situs; laporan ini berisi temuan dan saran._

## 1. Ringkasan eksekutif

- **Masalah terbesar adalah memori, bukan loading.** Setiap kali pengunjung kembali ke Home lewat navigasi di dalam situs, dunia 3D Home yang lama tidak pernah dilepas dari memori: ±42 MB per kunjungan. Pola yang sama berlaku untuk mini office di footer. Setelah 3 siklus Home → Tonton → Home, heap JS naik **+88,8 MB** (E1 → E3). Di HP murah, ini bisa membuat tab crash setelah beberapa kali bolak-balik. Penyebabnya tekstur bersama `DFG_LUT` di three r186. Setiap renderer memasang listener `dispose` di tekstur itu dan tidak pernah melepasnya (bagian 4).
- **LCP semua halaman lolos anggaran di profil HP Fast 4G** (0,99 sampai 1,67 s, target < 2,5 s). Desktop berada di 0,33 sampai 0,54 s. CLS 0,000 di semua halaman. Hanya Home di Slow 4G yang sedikit lewat batas (LCP 2,65 s).
- **Waktu sampai Home bisa di-scroll yang lama.** Di HP (CPU 4x, Fast 4G), dunia baru siap di **9,5 s** (median) dan scroll terkunci sampai saat itu. Di Slow 4G angkanya 12,5 s, dekat batas boot 15 s yang akan memindahkan Home ke versi still. TBT Home ±4 s, dengan long task terpanjang 1,6 s. Sekitar 2,5 s di antaranya adalah main thread yang menunggu link program shader di `render()` pertama walaupun `compileAsync` sudah dipanggil.
- **Lighthouse:** Accessibility 96 sampai 100, Best Practices 96, SEO 92. Ketiganya dipengaruhi temuan yang sama di semua halaman: skrip Vercel Analytics membalas 404 (analytics tidak merekam apa pun), canonical `kreatekno.com` tidak cocok dengan header `Link` hreflang `vercel.app`, dan nama aksesibel tombol bahasa (desktop). SEO 61 di `/solusi/hasil` dan `/kebijakan-privasi` disengaja karena `noindex`.
- **Toko 3D di etalase Solusi terus menggambar saat diam**, di desktop maupun HP (1.520 sampai 2.240 draw call per 3 detik tanpa input). Di layar 375 px, `setSize` juga dipanggil setiap frame karena pembulatan ukuran kanvas tidak cocok.

## 2. Cakupan dan metode

| | |
| --- | --- |
| Halaman (11) | `/`, `/en`, `/solusi`, `/en/solutions`, `/solusi/hasil`, `/solusi/order-grup`, `/solusi/booking-jasa`, `/artikel`, `/artikel/pekerjaan-admin-yang-bisa-dikerjakan-ai`, `/tentang`, `/kebijakan-privasi` |
| HP murah (`hp-f4g`) | 375×812, DPR 2, mobile + touch, CPU 4x, Fast 4G (preset DevTools: 9 Mbps turun, 1,5 Mbps naik, latensi 165 ms) |
| HP Slow 4G (`hp-s4g`) | Sama, Slow 4G (1,6 Mbps, 750 kbps, 562,5 ms). Hanya Home ID |
| Desktop (`desk`) | 1440×900, DPR 1, tanpa throttle |
| Run | 3 run per halaman per profil, cache dingin (context baru), angka di tabel adalah **median**. Lighthouse 1 run per halaman per perangkat (sesuai keputusan user) |
| Browser | Chrome 158 stable, mode headed (WebGL memakai GPU) di laptop RTX 3050 |
| Pilihan MCP | `--isolated --no-usage-statistics --no-performance-crux --memoryDebugging=true`. CrUX dimatikan, jadi tidak ada data lapangan |

Definisi angka:

- **LCP, FCP, CLS** diambil dari PerformanceObserver, mengikuti cara web-vitals (CLS dihitung dari session window terbesar).
- **TBT (perkiraan)** adalah jumlah (durasi − 50 ms) long task setelah FCP sampai akhir pengukuran (±4,5 s setelah load, atau setelah dunia Home siap).
- **INP (lab)** adalah durasi event terlama dari satu tap atau klik di H1 ±1,5 s setelah halaman siap. Ini proksi kesibukan main thread, bukan INP lapangan.
- **Siap** adalah tanda `take:live` di `HomeTake.tsx`: dunia Home tampil dan scroll dibuka.

## 3. Tabel metrik (median 3 run)

### 3.1 HP murah, Fast 4G, CPU 4x

| Halaman | LCP | FCP | TTFB | CLS | TBT* | Task terlama | INP lab | Siap (3D) | Transfer | JS | Request |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home ID | 1.452 | 1.452 | 248 | 0,000 | **4.027** | **1.615** | 184 | **9.452** | 1.179 KB | 521 KB | 94 |
| Home EN | 1.492 | 1.492 | 247 | 0,000 | 3.441 | 1.502 | 176 | 8.163 | 1.179 KB | 521 KB | 94 |
| Solusi | 1.268 | 1.268 | 247 | 0,000 | 858 | 820 | 64 | - | 782 KB | 457 KB | 41 |
| Solutions EN | 1.332 | 1.332 | 249 | 0,000 | 901 | 772 | 48 | - | 783 KB | 457 KB | 41 |
| Solusi hasil | 1.132 | 1.132 | 250 | 0,000 | 1.183 | 577 | 40 | - | 800 KB | 471 KB | 45 |
| Order Grup (Tonton) | 1.616 | 1.616 | 246 | 0,000 | 281 | 537 | 24 | - | 745 KB | 370 KB | 44 |
| Booking Jasa (Tonton) | 1.668 | 1.668 | 248 | 0,000 | 248 | 591 | 24 | - | 717 KB | 340 KB | 42 |
| Artikel (Pustaka 3D) | 988 | 988 | 249 | 0,000 | 1.298 | 1.131 | 40 | - | 808 KB | 467 KB | 47 |
| Artikel detail | 1.012 | 1.012 | 248 | 0,000 | 324 | 390 | 24 | - | 597 KB | 266 KB | 40 |
| Tentang | 1.096 | 1.096 | 246 | 0,000 | 374 | 424 | 16 | - | 604 KB | 265 KB | 38 |
| Kebijakan Privasi | 996 | 996 | 248 | 0,000 | 253 | 264 | 24 | - | 598 KB | 266 KB | 41 |

Waktu dalam ms. Transfer dan JS adalah byte terkompresi di jaringan. *TBT perkiraan, lihat bagian 2.

### 3.2 Desktop, tanpa throttle

| Halaman | LCP | FCP | TTFB | CLS | TBT* | Task terlama | INP lab | Siap (3D) | Transfer | JS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home ID | 508 | 508 | 129 | 0,000 | 1.442 | 548 | 32 | 4.293 | 1.078 KB | 521 KB |
| Home EN | 536 | 536 | 125 | 0,000 | 1.421 | 589 | 32 | 3.874 | 1.078 KB | 521 KB |
| Solusi | 432 | 432 | 124 | 0,000 | 424 | 474 | 24 | - | 774 KB | 457 KB |
| Solutions EN | 500 | 500 | 123 | 0,000 | 334 | 384 | 24 | - | 774 KB | 457 KB |
| Solusi hasil | 412 | 412 | 130 | 0,000 | 319 | 270 | - | - | 814 KB | 472 KB |
| Order Grup | 384 | 384 | 126 | 0,000 | 0 | 74 | - | - | 736 KB | 370 KB |
| Booking Jasa | 436 | 436 | 126 | 0,000 | 0 | 81 | 16 | - | 739 KB | 371 KB |
| Artikel | 452 | 452 | 123 | 0,000 | 582 | 632 | 40 | - | 812 KB | 467 KB |
| Artikel detail | 420 | 420 | 127 | 0,000 | 0 | 0 | - | - | 588 KB | 266 KB |
| Tentang | 408 | 408 | 126 | 0,000 | 0 | 0 | - | - | 622 KB | 265 KB |
| Kebijakan Privasi | 332 | 332 | 122 | 0,000 | 0 | 0 | - | - | 589 KB | 266 KB |

"-" di kolom INP berarti tidak ada event di atas 16 ms.

### 3.3 Home, HP Slow 4G

| LCP | FCP | TTFB | TBT* | Task terlama | Load | Siap (3D) | Mode |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.648 | 2.044 | 647 | 3.776 | 1.493 | 9.435 | **12.460** | live di 3 dari 3 run (batas boot 15.000) |

### 3.4 Lighthouse (1 run)

| Halaman | Mobile A11y / BP / SEO | Desktop A11y / BP / SEO |
| --- | --- | --- |
| Home ID, Home EN | 100 / 96 / 92 | 100 / 96 / 92 |
| Solusi, Solutions EN | 96 / 96 / 92 | 96 / 96 / 92 |
| Solusi hasil | 100 / 96 / 61 (noindex) | 100 / 96 / 61 |
| Order Grup, Booking Jasa | 100 / 96 / 92 | 100 / 96 / 92 |
| Artikel, Artikel detail, Tentang | 100 / 96 / 92 | 100 / 96 / 92 |
| Kebijakan Privasi | 100 / 96 / 61 (noindex) | 100 / 96 / 61 |

Di desktop, "label-content-name-mismatch" muncul di semua halaman, tapi skor A11y tetap tertulis 100 karena bobot audit itu kecil. Lighthouse lewat MCP tidak menghitung skor Performance, jadi angka performa ada di bagian 3.1 sampai 3.3. Anggaran "Lighthouse mobile ≥ 85" di PLAN 3.5 belum bisa dicek dengan alat ini.

### 3.5 Dibandingkan anggaran PLAN 3.5

| Anggaran | Hasil | Status |
| --- | --- | --- |
| LCP mobile < 2,5 s | Fast 4G 0,99 sampai 1,67 s; Home Slow 4G 2,65 s | Lolos di Fast 4G, lewat sedikit di Slow 4G |
| JS world pertama ≤ 350 KB gzip | Chunk world Home ±231 KB br (5 chunk: 87 + 73 + 35 + 24 + 12 KB), ditambah ±228 KB br JS awal Next | Lolos |
| Still fallback ±60 sampai 100 KB | `k0.webp` HP 18 KB, PC 25 KB | Lolos |

## 4. Hasil memory leak

Semua uji dilakukan di HP 375×812 tanpa throttle. Heap snapshot (GC otomatis sebelum snapshot) disimpan di `tools/perf-audit/2026-11-29/heap/`.

### 4.1 Scroll penuh Home (18 beat), di halaman yang sama

| Titik | Geometri | Tekstur | Program | Heap JS |
| --- | --- | --- | --- | --- |
| A: baseline K0 | 225 | 71 | 59 | snapshot A |
| Sampai K16 (putaran 1) | 273 | 92 | 76 | |
| Kembali ke K0 (putaran 1) | 273 | 93 | 76 | |
| K0 putaran 2 (snapshot B) | 273 | 95 | 76 | A → B +12,8 MB |
| K0 putaran 3 (snapshot C) | 273 | 97 | 76 | **B → C −5,6 MB** |

- Tidak ada kebocoran berarti saat scroll. Setelah putaran pertama, geometri dan program stabil, dan heap turun di putaran ketiga. Kenaikan A → B (+12,8 MB, kebanyakan ArrayBuffer) adalah set dan cache yang tetap hidup setelah putaran pertama, bukan bertambah per putaran.
- Set dilepas dan dibangun ulang dengan benar: dalam satu putaran ada 66 kanvas baru dan 64 dihapus.
- **Sisa kecil:** tekstur bertambah 2 per putaran (93 → 95 → 97), sejalan dengan +2 `Detached <canvas>` di diff B → C (±1,3 KB JS, ditambah memori GPU tekstur). Satu tekstur kanvas per arah scroll dibuat ulang tanpa `dispose`. Sumbernya belum diisolasi.

### 4.2 Home → Tonton `order-grup` → kembali ke Home (navigasi di dalam situs, tanpa `?hud`)

| Titik | Heap JS (`performance.memory`) |
| --- | --- |
| Tonton setelah siklus 1 (snapshot E1) | 76 MB |
| Tonton setelah siklus 2 | 104 MB |
| Tonton setelah siklus 3 (snapshot E3) | 170 MB |
| **Diff snapshot E1 → E3** | **+88,8 MB** (ArrayBuffer data +81 MB, `Detached <canvas>` +108, `Detached CanvasRenderingContext2D` +102) |

**Ini kebocoran nyata.** Setiap kunjungan ke Home meninggalkan satu dunia utuh (±42 MB). Dua `<canvas data-engine="three.js r186">` lama yang sudah lepas dari DOM masing-masing menahan 42 MB. Rantai penahannya ada dua:

1. **`DFG_LUT` (penyebab utama, bertambah setiap mount).** three r186 membuat satu `DataTexture` "DFG_LUT" di tingkat modul (`node_modules/three/src/renderers/shaders/DFGLUTData.js`, `getDFGLUT()`), lalu memakainya di semua material PBR (`WebGLRenderer.js:2745`). Saat tekstur di-upload, setiap renderer memasang listener `dispose` di tekstur itu. `renderer.dispose()` tidak melepas listener tersebut, sedangkan LUT tidak pernah di-dispose. Listener menahan `WebGLTextures` → gl context → kanvas → listener kanvas → scope `mount()` beserta seluruh scene. Di snapshot E3, `DFG_LUT._listeners.dispose` berisi **9 listener**, satu per renderer yang pernah dibuat: 3 dunia Home, ditambah mini office footer di tiap halaman yang di-scroll sampai bawah. Pencarian singkat belum menemukan laporan upstream untuk perilaku ini.
2. **`window.__takeUnlock` (menahan satu dunia terakhir).** `components/home/bootLock.ts:38` menyimpan fungsi `unlock` di `window`. Scope closure-nya (gabungan bundel dengan efek `HomeTake`) masih menahan objek `world` terakhir setelah pengunjung meninggalkan Home. Jumlahnya terbatas satu dunia, tapi tetap ±42 MB.

Catatan uji: dengan `?hud`, `window.__world` (`HomeTake.tsx:401`) dan `window.__office` (mini office) juga menahan renderer lama. Keduanya alat dev, jadi uji 4.2 sengaja dijalankan tanpa `?hud`.

## 5. Temuan, diurutkan dari dampak terbesar

### T1. Dunia 3D lama tidak dilepas setelah pindah halaman (memori, tinggi)

- **Bukti:** bagian 4.2. +88,8 MB setelah 2 siklus tambahan, dengan 9 listener di `DFG_LUT`.
- **Penyebab:** listener `dispose` dari tiap `WebGLRenderer` tertinggal di tekstur bersama three, ditambah `window.__takeUnlock`. Berlaku untuk semua dunia yang memakai material PBR: `world/index.ts` (Home), `world/footer/office.ts`, `world/solusi`, `world/pustaka`.
- **Saran:**
  1. Di setiap `dispose()` dunia, setelah `renderer.dispose()`, panggil `dispose()` pada tekstur `DFG_LUT`. Event itu menjalankan `onTextureDispose` di semua renderer dan melepas listener-nya; renderer lain yang masih hidup akan meng-upload ulang tekstur 16×16 itu saat dipakai. Tekstur bisa diambil dari uniform `dfgLUT` di `renderer.properties` material PBR mana pun, karena `getDFGLUT` tidak diekspor dari `three`. Alternatifnya, patch kecil saat build. Cek dulu apakah rilis three yang lebih baru sudah memperbaikinya.
  2. Hapus `window.__takeUnlock` di `bootUnlock()`, atau simpan `unlock` di variabel modul, bukan di `window`. Pastikan closure-nya tidak ikut menahan `world`.
  3. Opsional: `renderer.forceContextLoss()` di `dispose()`, supaya context WebGL langsung dilepas dan tidak menunggu GC (Chrome membatasi jumlah context aktif).
- **Perkiraan dampak:** heap kembali ke ±76 MB per kunjungan, bukan naik ±42 MB setiap kali kembali ke Home. Ini mencegah crash tab di HP 2 sampai 3 GB RAM. Ulangi uji 4.2 setelah perbaikan (target diff E1 → E3 < 5 MB).

### T2. Boot Home di HP: 9,5 s sampai bisa di-scroll, TBT ±4 s (loading, tinggi)

- **Bukti:** tabel 3.1 dan trace `hp-f4g-home-id-boot.json.gz` (`tools/perf-audit/trace-breakdown.mjs`). Tanda waktu: `take:start` 2.272 ms, `take:imported` 2.623 ms, `take:mounted` 5.220 ms, `take:live` 12.204 ms (run ini).
  - `take:imported` → `take:mounted` (2,6 s): membangun scene, matematika vektor di chunk world (`angleTo`, `divideScalar` dan sejenisnya).
  - `take:mounted` → `take:live` (7 s): 30 long task, 3,8 s blocking. Long task terpanjang 1,6 s tepat setelah mount. **±2,5 s self time ada di `WebGLUniforms` (`getActiveUniform`)**, dengan stack `render → renderBufferDirect → getUniforms`. Artinya main thread menunggu link program shader di render pertama.
- **Penyebab:** `world/index.ts:942` sudah memanggil `renderer.compileAsync(scene, camera)`, tapi sebagian program baru di-link saat `render()`. Kemungkinan program yang tidak tercakup `compileAsync`: material depth bayangan, varian dengan state lampu atau fog yang berbeda saat render nyata, atau objek yang dinyalakan setelah warm. Tanpa `KHR_parallel_shader_compile` (umum di GPU HP murah), `compileAsync` juga tetap memblokir. Di laptop ini GPU-nya RTX 3050 dan throttle CPU tidak memperlambat proses GPU, jadi di HP sungguhan waktu link shader kemungkinan lebih lama.
- **Saran:** catat `renderer.info.programs.length` sebelum dan sesudah `compileAsync`, lalu sesudah frame pertama. Program yang bertambah adalah program yang lolos dari warm-up. Tambahkan warm-up shadow pass (render ke shadow map dengan `shadowMap.needsUpdate` di dalam warm), atau samakan state saat warm dengan frame nyata. Pertimbangkan juga membagi pekerjaan `mount` (2,6 s) ke beberapa task dengan `scheduler.yield()` supaya tap tetap terlayani.
- **Perkiraan dampak:** −2 sampai −3 s waktu siap di HP. Long task 1,6 s hilang, dan risiko jatuh ke still di Slow 4G (12,5 s dari batas 15 s) berkurang.

### T3. Vercel Analytics 404 di semua halaman (data, tinggi untuk konversi)

- **Bukti:** Lighthouse `errors-in-console` di 22 dari 22 audit: `GET /f05645dadd2793c0/script.js` membalas 404.
- **Penyebab:** `@vercel/analytics` memuat skrip dari path proyek, tapi Web Analytics belum diaktifkan di dashboard Vercel proyek ini. Ini dugaan; cek di dashboard. Akibatnya event `whatsapp_click` dan `solutions_contact_click` tidak terekam.
- **Saran:** aktifkan Web Analytics di proyek Vercel (pengaturan, bukan kode), atau jangan render `<Analytics />` sampai aktif. Best Practices akan naik ke 100.

### T4. Toko 3D Solusi tetap menggambar saat diam, dan `setSize` dipanggil tiap frame di 375 px (CPU, GPU dan baterai, sedang)

- **Bukti:** di `/solusi` tanpa input, terhitung 1.520 draw call per 3 s di HP 375×812 dan 2.240 draw call per 3 s di desktop 1440×900. Di HP, `canvas.width` = 562, sedangkan kode mengharapkan `Math.round(375 × 1,5)` = 563. Trace `hp-f4g-solusi.json.gz` menunjukkan `setSize` 144 ms self time dan `FireAnimationFrame` 3,6 s selama 18 s.
- **Penyebab:** `world/solusi/index.ts:119-128` membandingkan `canvas.width` dengan `Math.round(innerWidth * dpr)`, padahal `renderer.setSize` memakai `Math.floor`. Di lebar ganjil × 1,5 (375, 393 px), kondisi itu selalu benar, sehingga `setSize` dan `force = true` berjalan di setiap frame. Di desktop, ukurannya cocok tapi gambar tetap jalan terus. Kemungkinan ini disengaja (gerak idle kasir); perlu dicek apakah memang disengaja.
- **Saran:** bandingkan dengan `Math.floor`, atau simpan ukuran CSS dan DPR terakhir lalu bandingkan itu. Kalau gerak idle tidak wajib, berhentikan render saat tidak ada gerak, mengikuti pola "render hanya saat ada perubahan" di PLAN 3.2.
- **Perkiraan dampak:** main thread dan GPU di `/solusi` hampir diam setelah kamera berhenti. HP tidak cepat panas saat pengunjung membaca rak.
- **Koreksi dan status (29 Nov, setelah audit):**
  - Pengukuran ulang dengan `window.__solusi.fps` menunjukkan toko diam sudah dibatasi ±27 fps oleh loop `frame` (`index.ts` ±300 sampai 315), sebelum maupun sesudah perbaikan. Jadi bug pembulatan tidak memaksa render penuh di `/solusi`. Biayanya adalah `setSize`, yang mengalokasikan ulang buffer kanvas di setiap frame yang digambar (162 kali per 3 s).
  - Bug yang sama ada di `world/pustaka/index.ts`. Di sana dampaknya lebih besar: halaman `/artikel` di 375 px menggambar 702 frame dan 12.202 draw call per 3 s saat diam.
  - **Diperbaiki** di kedua file dengan `Math.floor`. Di build lokal pada 375 px, `/solusi` turun dari 162 ke 0 `setSize` per 3 s, sedangkan `/artikel` turun dari 702 ke 0 `setSize` dan dari 12.202 ke 2.754 draw call per 3 s. Di desktop 1440 tidak ada perubahan (0 `setSize`).
  - Gerak idle 30 fps tetap berjalan sesuai desain dan belum diubah.

### T5. LCP teks di HP menunggu font display 75 KB (loading, sedang)

- **Bukti:** LCP Home HP adalah `P.hero-text` (1.382 sampai 1.458 ms) dengan render delay 1,13 sampai 1,29 s. Font `edc92f5080bab07a…woff2` (75 KB) baru selesai di 1.184 ms. Halaman lain juga memakai elemen teks sebagai LCP, dengan render delay serupa (Solusi 931 ms).
- **Penyebab:** dugaan, belum diverifikasi per elemen. Teks hero memakai webfont yang di-preload. Saat font tersebut swap, kandidat LCP baru tercatat. Dua CSS render-blocking (`3t6jtx_u0summ.css`, `05ccswlc300dz.css`) selesai di ±713 ms.
- **Saran:** subset font display (Latin saja, axis seperlunya) atau pakai versi statis. Cek dulu mana yang 75 KB lewat `next/font` `subsets` dan `axes`. Pertimbangkan juga `display: "optional"` untuk teks hero.
- **Perkiraan dampak:** LCP HP −200 sampai −400 ms. Home Slow 4G kemungkinan masuk ke bawah 2,5 s.

### T6. Logo klien dan logo header diunduh lebih awal atau terlalu besar (loading, rendah sampai sedang)

- **Bukti:** di trace Home HP, 13 logo klien `/_next/image?...clients...&w=256` (±190 KB total) diunduh di 1,3 sampai 1,7 s, bersaing dengan chunk world. Padahal logo itu baru terlihat di plakat K9b, jauh di tengah take. Logo header `kreatekno-logo.webp&w=1200` (14 KB) ditampilkan di 130×22 px (insight ImageDelivery, potensi hemat 13,1 KB per halaman).
- **Penyebab:** `components/home/props/Plaque.tsx:65` memakai `next/image` lazy, tapi semua props Home ada di panggung sticky yang sama dengan viewport, jadi lazy loading tidak menunda apa pun. `components/layout/Header.tsx:17` memakai `width={560}` tanpa `sizes`, sehingga srcset 2x memilih 1200.
- **Saran:** render atau aktifkan `src` logo plakat baru saat take mendekati K9 (beat-gating), atau tambahkan `fetchPriority="low"`. Logo header diberi `width`/`height` sesuai ukuran tampil (130×22), atau `sizes="130px"`.
- **Perkiraan dampak:** ±190 KB lebih sedikit di jendela boot HP. Di Fast 4G kira-kira −0,2 s untuk download chunk world.

### T7. Canonical dan hreflang tidak konsisten di domain preview (SEO, rendah sementara)

- **Bukti:** Lighthouse `canonical` "Points to another hreflang location" di semua halaman. HTML memuat `canonical` dan `alternate` ke `https://kreatekno.com/...`, sedangkan header HTTP `Link` (next-intl) mengirim hreflang ke `https://kreatekno-website-3d.vercel.app/...`.
- **Penyebab:** `lib/seo.ts` memakai `SITE_URL` (kreatekno.com), sedangkan header `Link` dari middleware next-intl memakai host request.
- **Saran:** setelah domain pindah ke kreatekno.com, keduanya akan cocok; cek ulang saat itu. Kalau mau bersih sekarang, matikan `alternateLinks` di konfigurasi routing next-intl, karena HTML sudah memuat alternate.
- **Catatan:** `noindex` di `/solusi/hasil` dan `/kebijakan-privasi` (SEO 61) memang disengaja (Kebijakan Privasi belum tayang sampai alamat terisi).

### T8. Nama aksesibel tombol bahasa tidak memuat teks yang terlihat (aksesibilitas, rendah)

- **Bukti:** Lighthouse desktop `label-content-name-mismatch` di semua halaman. `<a aria-label="Bahasa Indonesia">ID</a>` dan `<a aria-label="English">EN</a>`.
- **Saran:** pakai `aria-label="ID, Bahasa Indonesia"`, atau hapus `aria-label` dan tambahkan teks `sr-only` di samping "ID". Pengguna kontrol suara bisa menyebut "ID".

### T9. Kontras di rak etalase Solusi (aksesibilitas, kemungkinan false positive)

- **Bukti:** Lighthouse `color-contrast` di `/solusi` dan `/en/solutions`: 35 node di mobile dan 58 di desktop. Contohnya `b.ttl` #131951 di atas #2a2f6b (1,33:1) dan `h3#t-marketing`.
- **Penyebab:** saat dunia siap, `.etalase .cover` tidak punya background CSS (`solusi.css` ±502). Kotak terang digambar di kanvas WebGL, dan axe tidak bisa melihat kanvas, jadi yang dihitung adalah background halaman yang gelap.
- **Saran:** cek visual apakah teks memang terbaca di atas kotak 3D. Kalau iya, beri `.cover` background semi-transparan yang sama warnanya, supaya alat audit dan mode kontras tinggi juga benar.

### T10. Lain-lain (rendah)

- **LegacyJavaScript:** 14,2 KB polyfill di `1trar2rprcj5g.js` (`Array.prototype.at`, `flat`, `Object.hasOwn` dan lainnya). Ini bawaan Next; bisa dikurangi dengan `browserslist` modern kalau dukungan browser lama tidak diperlukan.
- **Cache header:** `_next/static/*` sudah `public,max-age=31536000,immutable`. `/stills/*`, `/world/ao/*`, `/brand/*` dan `/_next/image` memakai `public, max-age=0, must-revalidate`. Kunjungan ulang tetap memvalidasi ±100 request (304). Pertimbangkan `headers()` dengan `max-age` panjang untuk aset yang namanya diganti setiap kali isinya berubah. Kalau nama tetap, cukup beberapa jam.
- **HTML Home 259 KB mentah (38 KB br).** Copy 18 beat ada di HTML server (disengaja untuk SEO). Ukuran terkompresinya wajar.
- **Probe WebGL footer:** `FooterOffice.tsx` membuat kanvas probe `getContext("webgl2")` tanpa `loseContext()` (Home melakukannya). Satu context ekstra per halaman sampai GC.
- **Copy EN Solusi** masih memuat "assistant" dan "admin" (terlihat di node Lighthouse). Ini sudah tercatat di log 28 Nov sebagai belum ditinjau.

## 6. Batasan pengukuran

- **Hardware:** semua angka diambil di laptop dengan RTX 3050 dan CPU desktop. Throttle CPU 4x hanya memperlambat main thread renderer. Kompilasi shader, upload tekstur, dan kerja GPU tetap secepat GPU laptop. Di HP Android murah, T2 (link shader) dan T4 (gambar terus saat diam) kemungkinan lebih berat.
- **Yang perlu dicek di HP user:**
  - FPS saat scroll seluruh take (`?hud`) dan suhu setelah 60 s.
  - Waktu sampai Home bisa di-scroll di 4G sungguhan.
  - Apakah boot pernah jatuh ke still (batas 15 s).
  - Memori setelah 3 kali bolak-balik Home ↔ Solusi: Chrome Android, `chrome://inspect` dari laptop. Ini yang paling penting untuk T1.
- **Data lab saja.** CrUX dimatikan, dan domain vercel.app kemungkinan juga belum punya data lapangan. INP lab hanya dari satu tap di H1; INP nyata perlu data lapangan (Vercel Speed Insights atau web-vitals ke analytics, setelah T3 beres).
- **TBT perkiraan** dihitung dari long task observer, bukan dari model TTI Lighthouse. Angkanya bisa dibandingkan antar run dari skrip yang sama, tapi tidak bisa dibandingkan langsung dengan TBT Lighthouse.
- **Trace MCP hanya satu per profil** untuk halaman kunci (Home HP r1, Home HP boot, Solusi HP). Median diambil dari skrip Playwright dengan preset throttle DevTools yang sama.
- Lighthouse lewat chrome-devtools-mcp tidak menghitung skor Performance.
- Kunjungan audit (±100 page load) kemungkinan tidak tercatat di Vercel Analytics karena skripnya 404 (T3).

## 7. Cara mengulang audit

Hasil mentah ada di `tools/perf-audit/2026-11-29/` (tidak di-commit; heap ±250 MB):

- `vitals/summary.json` dan `vitals/raw/*.json` (69 run)
- `vitals.log`
- `traces/*.json.gz` (dibuka di panel Performance DevTools)
- `lighthouse/<perangkat>-<halaman>/report.{json,html}`
- `heap/*.heapsnapshot` (dibuka di panel Memory DevTools)

1. **Median Web Vitals (semua halaman, 3 profil, 3 run, ±35 menit):**

   ```powershell
   node tools/perf-audit/vitals.mjs tools/perf-audit/<tanggal>/vitals https://kreatekno-website-3d.vercel.app 3
   ```

   Pilih profil dengan env `PROFILES=hp-f4g,desk,hp-s4g`. Bandingkan `summary.json` lama dan baru per `profile` + `page`.
2. **Trace dan insight:** chrome-devtools-mcp (`.mcp.json`). Jalankan `emulate` (viewport `375x812x2,mobile,touch`, CPU 4, Fast 4G), lalu `performance_start_trace` dengan `reload` dan `ignoreCache`. Untuk boot Home, pakai `autoStop: false`, tunggu `take:live`, lalu `performance_stop_trace` dengan `filePath`. Uraikan trace dengan:

   ```powershell
   node tools/perf-audit/trace-breakdown.mjs <trace.json.gz> take:mounted take:live
   ```

   ```powershell
   node tools/perf-audit/net-from-trace.mjs <trace.json.gz>
   ```
3. **Lighthouse:** `navigate_page` lalu `lighthouse_audit` (`device` mobile dan desktop, `outputDirPath`) per halaman.
4. **Memory:** buka Home **tanpa** `?hud`. Tunggu `[data-mode="live"]`, scroll penuh, lalu `window.next.router.push("/solusi/order-grup")` dan scroll Tonton. `take_heapsnapshot` (E1), lalu ulangi `router.back()` → scroll → `push` dua kali, `take_heapsnapshot` (E3), dan `compare_heapsnapshots`. Untuk scroll di satu halaman, `?hud` boleh dipakai supaya `__world.world.renderer.info.memory` terbaca, tapi hapus `window.__world` sebelum snapshot lintas halaman.

Target setelah perbaikan:

- Diff E1 → E3 < 5 MB.
- Listener `DFG_LUT` = jumlah renderer yang sedang hidup.
- `take:live` HP Fast 4G < 6 s.
- Draw call `/solusi` diam ±0.
- Lighthouse BP 100.
