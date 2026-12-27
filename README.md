# 120 Konsep Animasi Berbasis Kode

Koleksi **120 konsep animasi web mandiri (standalone)** yang siap dijalankan langsung di browser tanpa instalasi paket, tanpa bundler, dan tanpa koneksi internet (100% offline).

## Struktur Folder

```text
120-konsep-animasi-kode/
├── index.html                   # Galeri interaktif (cari, filter, pratinjau langsung, lihat & salin kode)
├── README.md                    # Panduan penggunaan ini
├── KATALOG_ANIMASI.md           # Daftar & penjelasan lengkap seluruh 120 konsep
├── katalog.json                 # Data metadata JSON terstruktur
├── assets/
│   ├── catalog.js               # Metadata untuk mode file:// offline
│   ├── sources.js               # Kode sumber lengkap untuk penampil & tombol salin offline
│   ├── gallery.css              # Desain antarmuka galeri (Mode Terang & Gelap)
│   └── gallery.js               # Logika pencarian, filter, spotlight, modal, dan navigasi
└── demos/
    ├── 01-css-dasar/            # 001–012: CSS Keyframes, transform, clip-path, transisi
    ├── 02-easing-tipografi/     # 013–024: Kurva easing, spring physics, tipografi kinetik
    ├── 03-svg-vektor/           # 025–036: stroke-dashoffset, morphing, filter SVG
    ├── 04-partikel-fisika/      # 037–048: Verlet cloth, N-body, boids, tumbukan, bandul ganda
    ├── 05-gelombang-matematika/ # 049–060: Lissajous, Fourier, Spirograph, Phyllotaxis, Voronoi
    ├── 06-fraktal-generatif/    # 061–072: Rekursi, Flow field, L-System, Mandelbrot, Hilbert
    ├── 07-3d-proyeksi/          # 073–084: Proyeksi 3D, torus, Fibonacci sphere, voxel city
    ├── 08-interaksi-mikro/      # 085–096: Tombol magnetik, tilt card, dock, swipe, FLIP
    ├── 09-shader-piksel/        # 097–108: Metaballs, plasma, kaustik, dithering, raymarching SDF
    └── 10-data-algoritma/       # 109–120: Sorting, A*, Game of Life, Labirin DFS, Bar Race
```

## Cara Menjalankan

1. **Ekstrak** berkas `.zip` ke folder pilihan Anda.
2. **Buka `index.html`** langsung di browser modern (Chrome, Edge, Firefox, atau Safari).
3. Tidak perlu menjalankan server lokal — seluruh metadata, pratinjau iframe, dan kode sumber bekerja penuh lewat `file://`.
4. Di dalam tiap halaman demo mandiri (`demos/.../*.html`), gunakan pintasan keyboard:
   - **`Space`**: Jeda / lanjutkan animasi
   - **`R`**: Reset animasi ke kondisi awal
   - Gunakan **`?embed=1`** pada URL jika ingin menyematkan demo tanpa panel HUD bawah.
5. Di dalam modal pratinjau galeri:
   - **`←` / `→`**: Berpindah ke animasi sebelumnya / berikutnya
   - **`Esc`**: Menutup modal
   - Tab **Kode Sumber**: Lihat, salin (1 klik), atau unduh berkas `.html` tunggal.

## Catatan Performa

- Demo `ImageData` / shader piksel (kategori `09-shader-piksel`) menggunakan teknik resolusi buffer internal yang di-upscale CSS agar berjalan mulus di 60 FPS pada laptop standar.
- Galeri `index.html` hanya menjalankan 1 iframe aktif di area Spotlight (atau modal) dan mengaktifkan iframe kartu hanya saat kursor diarahkan (bila opsi *Pratinjau Saat Hover* dinyalakan) agar penggunaan memori tetap ringan.

---
Dibuat dengan HTML5, CSS3, SVG, dan JavaScript murni tanpa dependensi eksternal.
