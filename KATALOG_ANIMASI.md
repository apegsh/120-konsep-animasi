# Katalog Lengkap 120 Konsep Animasi Berbasis Kode

Setiap konsep memiliki berkas HTML mandiri siap pakai lengkap dengan prinsip teknis, contoh kegunaan, serta kontrol jeda/reset.

## 01. CSS Dasar & Transisi

> Keyframe, transform, transisi state, clip-path, dan properti akselerasi GPU tanpa JavaScript berat.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `001` | **Bola Memantul & Squash-Stretch** | CSS Keyframes | Dasar | Transformasi scaleX/scaleY terkoordinasi saat titik pantul menyentuh lantai dengan cubic-bezier gravitasi. | [`001-bouncing-ball-squash.html`](demos/01-css-dasar/001-bouncing-ball-squash.html) |
| `002` | **Tirai Clip-Path Reveal** | CSS clip-path | Dasar | Menganimasikan fungsi poligon/inset clip-path untuk membuka lapisan visual tanpa mengubah tata letak. | [`002-accordion-clip-reveal.html`](demos/01-css-dasar/002-accordion-clip-reveal.html) |
| `003` | **Staggered Card Entrance** | CSS Delay (--i) | Dasar | Variabel CSS kustom --i menghitung animation-delay berurutan untuk koreografi elemen majemuk. | [`003-staggered-card-entrance.html`](demos/01-css-dasar/003-staggered-card-entrance.html) |
| `004` | **Kartu Putar 3D Perspektif** | CSS transform-style: preserve-3d | Dasar | Gabungan perspective, preserve-3d, dan backface-visibility: hidden menciptakan efek dua sisi kartu fisik. | [`004-flip-card-3d.html`](demos/01-css-dasar/004-flip-card-3d.html) |
| `005` | **Tombol Efek Liquid Fill** | CSS Pseudo-Elements | Dasar | Pseudo-elemen ::before berbentuk oval besar bergerak dan berotasi di dalam overflow: hidden. | [`005-kinetic-button-fill.html`](demos/01-css-dasar/005-kinetic-button-fill.html) |
| `006` | **Shimmer Skeleton Loader** | CSS linear-gradient | Dasar | Pergeseran background-position pada gradien diagonal transparan mensimulasikan sapuan cahaya. | [`006-skeleton-shimmer.html`](demos/01-css-dasar/006-skeleton-shimmer.html) |
| `007` | **Sakelar Toggle Elastis** | CSS cubic-bezier Overshoot | Dasar | Kurva bezier dengan nilai Y > 1 menghasilkan pantulan kecil yang memberi rasa mekanis nyata. | [`007-elastic-toggle-switch.html`](demos/01-css-dasar/007-elastic-toggle-switch.html) |
| `008` | **Bandul Newton CSS** | CSS transform-origin | Dasar | Menetapkan transform-origin di atas tali dan menyinkronkan fase keyframe kedua ujung bola. | [`008-pendulum-keyframes.html`](demos/01-css-dasar/008-pendulum-keyframes.html) |
| `009` | **Blob Morphing border-radius** | CSS 8-Value border-radius | Dasar | Sintaks border-radius delapan nilai (horizontal / vertikal) dimodulasi perlahan dengan rotasi lambat. | [`009-morphing-blob-css.html`](demos/01-css-dasar/009-morphing-blob-css.html) |
| `010` | **Mesin Tik CSS steps()** | CSS steps() Timing | Dasar | Fungsi timing diskrit steps(n) mengunci lebar karakter per karakter tanpa interpolasi mulus. | [`010-typewriter-caret.html`](demos/01-css-dasar/010-typewriter-caret.html) |
| `011` | **Panel Flex Mengembang** | CSS flex-grow Transition | Dasar | Transisi properti flex dari 1 ke 4 mendistribusikan ulang ruang horizontal dengan mulus. | [`011-accordion-flex-panels.html`](demos/01-css-dasar/011-accordion-flex-panels.html) |
| `012` | **Cincin Orbit Perspektif CSS** | CSS rotateX + rotateZ | Dasar | Tiga cincin border-radius miring dengan rotateX/rotateY berputar asinkron dalam ruang 3D. | [`012-floating-orbit-rings.html`](demos/01-css-dasar/012-floating-orbit-rings.html) |

## 02. Easing & Tipografi Kinetik

> Kurva akselerasi, fisika pegas untuk teks, efek dekripsi, split-flap, dan komposisi huruf dinamis.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `013` | **Balapan Kurva Easing** | Canvas 2D · Math Curves | Dasar | Membandingkan output fungsi waktu t -> f(t) untuk Linear, EaseInOut, Back, Bounce, dan Elastic. | [`013-easing-curve-race.html`](demos/02-easing-tipografi/013-easing-curve-race.html) |
| `014` | **Teks Pegas Teredam** | Hooke's Law JS | Menengah | Setiap huruf memiliki posisi, kecepatan, dan gaya pegas F = -k(x - target) - c·v menuju posisi istirahat. | [`014-spring-damper-text.html`](demos/02-easing-tipografi/014-spring-damper-text.html) |
| `015` | **Papan Split-Flap Bandara** | DOM + CSS rotateX | Menengah | Setiap slot karakter berputar melewati urutan alfabet hingga mencapai huruf target dengan jeda acak. | [`015-split-flap-board.html`](demos/02-easing-tipografi/015-split-flap-board.html) |
| `016` | **Teks Gelombang Sinusoidal** | Canvas 2D · Math.sin | Dasar | Pergeseran vertikal dan sudut kemiringan tiap karakter dihitung dari turunan gelombang sinus y = A·sin(kx - ωt). | [`016-wave-baseline-type.html`](demos/02-easing-tipografi/016-wave-baseline-type.html) |
| `017` | **Counter Mesin Slot Gulir** | CSS translateY Reel | Dasar | Kolom vertikal berisi digit 0–9 digeser ke posisi -digit × tinggiBaris dengan delay per kolom. | [`017-slot-machine-counter.html`](demos/02-easing-tipografi/017-slot-machine-counter.html) |
| `018` | **Denyut Spasi & Skala Huruf** | CSS letter-spacing & scale | Dasar | Gelombang parameter scaleY dan letter-spacing yang berfase berurutan menciptakan ritme bernapas pada tipografi. | [`018-variable-weight-pulse.html`](demos/02-easing-tipografi/018-variable-weight-pulse.html) |
| `019` | **Marquee Tak Terbatas Mulus** | CSS Duplicate Track | Dasar | Menduplikasi konten tepat 2× lalu menggeser sejauh -50% menghasilkan loop tanpa celah atau kedipan. | [`019-kinetic-marquee-loop.html`](demos/02-easing-tipografi/019-kinetic-marquee-loop.html) |
| `020` | **Dekripsi Huruf Acak (Scramble)** | JavaScript Frame Iteration | Dasar | Karakter dikunci satu per satu dari kiri sementara sisa indeks menampilkan simbol acak tiap frame. | [`020-scramble-cipher-text.html`](demos/02-easing-tipografi/020-scramble-cipher-text.html) |
| `021` | **Tipografi Melingkar Berputar** | SVG textPath + Rotation | Dasar | Teks ditempelkan sepanjang jalur lingkaran SVG (<textPath>) lalu dirotasi konsentris berlawanan arah. | [`021-circular-text-orbit.html`](demos/02-easing-tipografi/021-circular-text-orbit.html) |
| `022` | **Headline Irisan Masking** | Canvas 2D Clip Strips | Menengah | Satu teks dirender ke banyak pita horizontal clip() yang masing-masing bergeser dengan fase sinus berbeda. | [`022-mask-slice-headline.html`](demos/02-easing-tipografi/022-mask-slice-headline.html) |
| `023` | **Huruf Jatuh Bergravitasi** | Canvas 2D · Rigid Drop | Dasar | Setiap glif jatuh akibat percepatan gravitasi g, memantul dengan koefisien restitusi e, dan berputar kecil. | [`023-gravity-letter-drop.html`](demos/02-easing-tipografi/023-gravity-letter-drop.html) |
| `024` | **Kerning Magnetik Ikut Kursor** | Canvas 2D · Radial Weight | Menengah | Jarak kursor memodulasi skala dan spasi tiap karakter secara lokal membentuk efek lensa pembesar teks. | [`024-magnetic-kerning-cursor.html`](demos/02-easing-tipografi/024-magnetic-kerning-cursor.html) |

## 03. Animasi SVG & Vektor

> Penggambaran garis stroke-dashoffset, morphing path, motion path, dan filter vektor SVG.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `025` | **Menggambar Garis SVG Otomatis** | SVG stroke-dashoffset | Dasar | Menyamakan stroke-dasharray dengan panjang total jalur lalu menurunkan stroke-dashoffset dari L ke 0. | [`025-stroke-dashoffset-draw.html`](demos/03-svg-vektor/025-stroke-dashoffset-draw.html) |
| `026` | **Tanda Tangan Kaligrafi Berurutan** | SVG Multi-Path JS | Dasar | getTotalLength() membaca panjang riil tiap goresan sehingga kecepatan pena tetap konsisten. | [`026-signature-calligraphy.html`](demos/03-svg-vektor/026-signature-calligraphy.html) |
| `027` | **Morphing Bentuk Path SVG** | SVG Vertex Interpolation | Menengah | Menyamakan jumlah titik sampel (N titik polar) di setiap bentuk memungkinkan interpolasi linear antar kurva tertutup. | [`027-path-morphing-shapes.html`](demos/03-svg-vektor/027-path-morphing-shapes.html) |
| `028` | **Gerak Mengikuti Kurva Bezier** | SVG getPointAtLength | Menengah | Membaca posisi (x,y) serta sudut tangen dari dua titik sampel berdekatan di sepanjang kurva Bezier. | [`028-motion-along-path.html`](demos/03-svg-vektor/028-motion-along-path.html) |
| `029` | **Cincin Progres Radial Interaktif** | SVG Circumference Math | Dasar | Keliling lingkaran C = 2πr menentukan dashoffset untuk memetakan nilai 0–100% secara akurat. | [`029-radial-progress-ring.html`](demos/03-svg-vektor/029-radial-progress-ring.html) |
| `030` | **Kubus Isometrik Vektor Berdenyut** | SVG Polygon Projection | Menengah | Tiga poligon belah ketupat membentuk kubus isometrik (sudut 30°) yang tingginya dimodulasi gelombang jarak. | [`030-isometric-cube-pulse.html`](demos/03-svg-vektor/030-isometric-cube-pulse.html) |
| `031` | **Filter Gooey (Blur + ColorMatrix)** | SVG feGaussianBlur | Menengah | Mengaburkan lingkaran lalu mempertajam kanal alfa dengan feColorMatrix menciptakan efek tegangan permukaan cair. | [`031-gooey-svg-filter.html`](demos/03-svg-vektor/031-gooey-svg-filter.html) |
| `032` | **Pengisi Cairan Gelombang SVG** | SVG clipPath + Sinus | Menengah | Jalur gelombang yang dibentuk ulang tiap frame dipotong rapi dengan <clipPath> lingkaran. | [`032-liquid-wave-loader.html`](demos/03-svg-vektor/032-liquid-wave-loader.html) |
| `033` | **Diagram Blueprint Teknis** | SVG Line + Marker | Menengah | Kombinasi garis sumbu, busur ukur, dan titik referensi digambar bertahap layaknya cetak biru CAD. | [`033-animated-blueprint-grid.html`](demos/03-svg-vektor/033-animated-blueprint-grid.html) |
| `034` | **Distorsi feTurbulence Organik** | SVG feDisplacementMap | Menengah | Noise Perlin bawaan SVG (feTurbulence) menggeser piksel grafis melalui feDisplacementMap secara real-time. | [`034-turbulence-displacement.html`](demos/03-svg-vektor/034-turbulence-displacement.html) |
| `035` | **Mekanisme Roda Gigi Saling Kunci** | SVG Involute Gear Math | Menengah | Rasio kecepatan sudut berbanding terbalik dengan jumlah gigi: ω₂ = -ω₁ × (z₁ / z₂). | [`035-gear-train-mechanism.html`](demos/03-svg-vektor/035-gear-train-mechanism.html) |
| `036` | **Lipatan Geometri Segitiga Vektor** | SVG Tessellation Phase | Menengah | Grid segitiga sama sisi mengubah kecerahan dan skala secara bergelombang menciptakan ilusi lipatan kertas. | [`036-origami-triangle-fold.html`](demos/03-svg-vektor/036-origami-triangle-fold.html) |

## 04. Partikel & Simulasi Fisika

> Integrasi Verlet, pegas-massa, gravitasi N-body, tumbukan elastis, boids, dan bandul ganda.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `037` | **Konstelasi Jaringan Partikel** | Canvas 2D · Proximity Graph | Dasar | Setiap pasangan partikel dalam jarak ambang R dihubungkan garis yang opasitasnya turun linear terhadap jarak. | [`037-particle-constellation.html`](demos/04-partikel-fisika/037-particle-constellation.html) |
| `038` | **Simulasi Kain (Verlet Integration)** | Verlet Physics · Constraints | Mahir | Kecepatan diturunkan dari selisih (x - prevX), lalu iterasi constraint jarak mempertahankan panjang tiap benang kain. | [`038-verlet-cloth-grid.html`](demos/04-partikel-fisika/038-verlet-cloth-grid.html) |
| `039` | **Rantai Pegas-Massa Interaktif** | Hooke's Spring Chain | Menengah | Serangkaian beban terhubung pegas saling mengikuti menggunakan redaman kecepatan eksponensial. | [`039-spring-mass-chain.html`](demos/04-partikel-fisika/039-spring-mass-chain.html) |
| `040` | **Tumbukan Bola Elastis 2D** | Elastic Impulse Resolution | Menengah | Menukar komponen kecepatan normal saat dua bola bertumbukan sesuai konservasi momentum massa m₁ dan m₂. | [`040-rigid-ball-collisions.html`](demos/04-partikel-fisika/040-rigid-ball-collisions.html) |
| `041` | **Sumur Gravitasi N-Body** | Inverse-Square Gravity | Menengah | Hukum gravitasi Newton F = G·M / (r² + ε) melengkungkan lintasan partikel mengitari dua bintang biner. | [`041-orbital-gravity-well.html`](demos/04-partikel-fisika/041-orbital-gravity-well.html) |
| `042` | **Simulasi Kawanan Boids** | Craig Reynolds Flocking | Mahir | Tiga aturan lokal sederhana (Separation, Alignment, Cohesion) melahirkan perilaku kawanan burung yang realistis. | [`042-boids-flocking.html`](demos/04-partikel-fisika/042-boids-flocking.html) |
| `043` | **Meriam Konfeti Fisika** | Canvas 2D · Drag & Flutter | Dasar | Gabungan gravitasi, drag udara, rotasi 3D semu (scaleX sinus), dan dorongan lateral menghasilkan kertas jatuh realistis. | [`043-confetti-cannon.html`](demos/04-partikel-fisika/043-confetti-cannon.html) |
| `044` | **Bandul Ganda (Teori Chaos)** | Lagrangian Mechanics RK | Mahir | Persamaan diferensial Euler-Lagrange berpasangan membuat dua bandul dengan selisih awal 0.01° menyimpang drastis. | [`044-double-pendulum-chaos.html`](demos/04-partikel-fisika/044-double-pendulum-chaos.html) |
| `045` | **Tali Elastis Bisa Ditarik** | Verlet Segment Chain | Menengah | Satu dimensi constraint Verlet dengan satu titik jangkar di langit-langit mensimulasikan tali/kabel lentur. | [`045-rope-verlet-drag.html`](demos/04-partikel-fisika/045-rope-verlet-drag.html) |
| `046` | **Titik Medan Magnet (Dipole)** | Canvas 2D · Vector Field | Menengah | Setiap jarum dalam grid menghitung sudut atan2() menuju dua kutub magnet bergerak atau posisi kursor. | [`046-magnetic-ferro-dots.html`](demos/04-partikel-fisika/046-magnetic-ferro-dots.html) |
| `047` | **Emiter Asap & Apungan Termal** | Particle Lifecycle Alpha | Dasar | Partikel radial gradien naik karena apungan negatif, membesar sambil menurunkan alpha hingga mati. | [`047-smoke-plume-emitter.html`](demos/04-partikel-fisika/047-smoke-plume-emitter.html) |
| `048` | **Hujan & Riak Air Permukaan** | Canvas 2D · Elliptical Ripples | Dasar | Tetes jatuh vertikal berubah menjadi beberapa cincin elips konsentris yang membesar dan memudar. | [`048-rain-ripple-puddles.html`](demos/04-partikel-fisika/048-rain-ripple-puddles.html) |

## 05. Gelombang & Seni Matematika

> Kurva harmonik, Fourier epicycles, pola moire, phyllotaxis, dan persamaan polar interaktif.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `049` | **Kurva Lissajous Harmonik** | Parametric Sine Curves | Dasar | Plot parametrik x = A·sin(at + δ), y = B·sin(bt) membentuk simpul harmonik sesuai rasio frekuensi a:b. | [`049-lissajous-curves.html`](demos/05-gelombang-matematika/049-lissajous-curves.html) |
| `050` | **Epicycles Deret Fourier** | Fourier Series Harmonics | Mahir | Menjumlahkan vektor berputar berfrekuensi ganjil n = 1,3,5,7... dengan amplitudo 4/(nπ) mendekati gelombang kotak. | [`050-fourier-epicycles.html`](demos/05-gelombang-matematika/050-fourier-epicycles.html) |
| `051` | **Spirograph (Hipoktrokoid)** | Parametric Geometry | Dasar | Jejak titik pada roda kecil (r) yang menggelinding di dalam cincin besar (R) menghasilkan pola roset simetris. | [`051-spirograph-hypotrochoid.html`](demos/05-gelombang-matematika/051-spirograph-hypotrochoid.html) |
| `052` | **Spiral Phyllotaxis (Sudut Emas)** | Golden Angle 137.508° | Dasar | Menempatkan titik n pada θ = n × 137.5077° dan r = c√n mereplikasi pola biji bunga matahari secara optimal. | [`052-phyllotaxis-spiral.html`](demos/05-gelombang-matematika/052-phyllotaxis-spiral.html) |
| `053` | **Pola Interferensi & Moire** | Concentric Rings Overlay | Dasar | Tumpukan dua set lingkaran konsentris yang berjarak tipis menciptakan ilusi pita optik superposisi. | [`053-interference-moire.html`](demos/05-gelombang-matematika/053-interference-moire.html) |
| `054` | **Gelombang Berdiri & Harmonika** | Superposition Physics | Dasar | Perkalian fungsi ruang sin(nπx/L) dan waktu cos(ωt) menghasilkan simpul tetap (node) dan perut gelombang. | [`054-standing-wave-strings.html`](demos/05-gelombang-matematika/054-standing-wave-strings.html) |
| `055` | **Kurva Mawar (Rhodonea)** | Polar Equation r=cos(kθ) | Dasar | Persamaan polar r = cos((n/d)θ) menghasilkan kelopak simetris rumit yang bergantung pada rasio bilangan bulat. | [`055-rose-curve-rhodonea.html`](demos/05-gelombang-matematika/055-rose-curve-rhodonea.html) |
| `056` | **Gelombang Bandul Sinkronisasi** | Phase Offset Harmonics | Dasar | 16 bandul dengan frekuensi berurutan fᵢ = f₀ + i·Δf menciptakan pola gelombang berjalan lalu kembali sinkron. | [`056-harmonic-pendulum-wave.html`](demos/05-gelombang-matematika/056-harmonic-pendulum-wave.html) |
| `057` | **Tabel Perkalian Kardioid** | Modular Arithmetic Circle | Menengah | Menghubungkan titik i ke titik (i × k) mod N di keliling lingkaran memunculkan amplop kaustik kardioid/nefroid. | [`057-cardioid-times-table.html`](demos/05-gelombang-matematika/057-cardioid-times-table.html) |
| `058` | **Cincin Polar Organik** | Trigonometric Noise Field | Menengah | Radius lingkaran dimodulasi kombinasi sinus harmonik sudut ganda menyerupai cincin topografi organik. | [`058-polar-perlin-rings.html`](demos/05-gelombang-matematika/058-polar-perlin-rings.html) |
| `059` | **Propagasi Gelombang 2D Grid** | Discrete Wave Equation | Menengah | Setiap sel grid menghitung tinggi baru dari rata-rata empat tetangganya dikurangi state sebelumnya (finite difference). | [`059-reaction-wave-grid.html`](demos/05-gelombang-matematika/059-reaction-wave-grid.html) |
| `060` | **Sel Voronoi Dinamis** | Nearest-Seed Distance Field | Menengah | Setiap blok piksel diberi warna berdasarkan jarak Euclidean terdekat ke salah satu titik benih yang bergerak. | [`060-voronoi-drifting-cells.html`](demos/05-gelombang-matematika/060-voronoi-drifting-cells.html) |

## 06. Fraktal & Seni Generatif

> Rekursi, sistem-L, flow field, atraktor aneh, ubin Truchet, subdivisi, dan kurva pengisi ruang.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `061` | **Pohon Fraktal Rekursif Berayun** | Canvas 2D · Recursion | Dasar | Satu fungsi cabang memanggil dirinya dua kali dengan panjang × 0.72 dan sudut ±θ yang berosilasi ditiup angin. | [`061-recursive-fractal-tree.html`](demos/06-fraktal-generatif/061-recursive-fractal-tree.html) |
| `062` | **Pita Medan Aliran (Flow Field)** | Procedural Vector Noise | Menengah | Partikel melacak sudut medan vektor kontinyu θ(x,y,t) meninggalkan sapuan tinta melengkung seperti arus air. | [`062-flow-field-ribbons.html`](demos/06-fraktal-generatif/062-flow-field-ribbons.html) |
| `063` | **Sistem-L Tanaman Fraktal** | Lindenmayer Grammar | Menengah | String aturan tata bahasa X -> F+[[X]-X]-F[-FX]+X diiterasi lalu diterjemahkan sebagai instruksi kura-kura (turtle graphics). | [`063-l-system-fern.html`](demos/06-fraktal-generatif/063-l-system-fern.html) |
| `064` | **Segitiga Sierpinski Animasi** | Recursive Self-Similarity | Dasar | Membagi segitiga sama sisi menjadi tiga sub-segitiga di tiap sudut hingga kedalaman rekursi k sambil melakukan zoom eksponensial. | [`064-sierpinski-zoom.html`](demos/06-fraktal-generatif/064-sierpinski-zoom.html) |
| `065` | **Keping Salju Koch Rekursif** | Fractal Edge Subdivision | Menengah | Setiap ruas garis dibagi tiga lalu segmen tengah diganti puncak segitiga sama sisi dengan sudut elevasi dinamis. | [`065-koch-snowflake-morph.html`](demos/06-fraktal-generatif/065-koch-snowflake-morph.html) |
| `066` | **Ubin Truchet Putar Generatif** | Modular Tile Rotation | Dasar | Satu ubin berisi dua busur seperempat lingkaran dirotasi 0° atau 90° membentuk labirin pita kontinu tak terhingga. | [`066-truchets-animated-tiles.html`](demos/06-fraktal-generatif/066-truchets-animated-tiles.html) |
| `067` | **Atraktor Aneh Clifford** | Chaotic Iterated Map | Mahir | Iterasi x' = sin(ay) + c·cos(ax), y' = sin(bx) + d·cos(by) memetakan ribuan titik menjadi pita kabut sutera. | [`067-strange-attractor-clifford.html`](demos/06-fraktal-generatif/067-strange-attractor-clifford.html) |
| `068` | **Mandelbrot dengan Siklus Palet** | Complex Escape-Time | Mahir | Mengevaluasi z_{n+1} = z_n² + c pada bidang kompleks lalu merotasi lookup palet warna berdasarkan jumlah iterasi. | [`068-mandelbrot-palette-cycle.html`](demos/06-fraktal-generatif/068-mandelbrot-palette-cycle.html) |
| `069` | **Pengepakan Lingkaran (Circle Packing)** | Iterative Collision Growth | Menengah | Lingkaran acak terus tumbuh sampai jarak tepinya menyentuh tetangga atau batas kanvas tanpa saling tumpang tindih. | [`069-circle-packing-growth.html`](demos/06-fraktal-generatif/069-circle-packing-growth.html) |
| `070` | **Subdivisi Grid Mondrian Dinamis** | BSP Recursive Split | Dasar | Membagi bidang persegi panjang secara rekursif pada rasio acak menciptakan komposisi ala Piet Mondrian. | [`070-recursive-subdivision.html`](demos/06-fraktal-generatif/070-recursive-subdivision.html) |
| `071` | **Pertumbuhan Pakis Barnsley** | Affine Chaos Game IFS | Menengah | Empat transformasi matriks afin probabilistik (1%, 85%, 7%, 7%) menggambar daun pakis alami titik demi titik. | [`071-barnsley-fern-growth.html`](demos/06-fraktal-generatif/071-barnsley-fern-growth.html) |
| `072` | **Kurva Pengisi Ruang Hilbert** | Space-Filling Curve | Mahir | Satu garis kontinu tanpa persilangan mengunjungi seluruh sel dalam grid 2ⁿ × 2ⁿ secara terurut lokal. | [`072-hilbert-curve-draw.html`](demos/06-fraktal-generatif/072-hilbert-curve-draw.html) |

## 07. Proyeksi 3D & Perspektif

> Transformasi matriks rotasi 3D, proyeksi perspektif, flat shading, voxel, dan terowongan ruang.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `073` | **Kubus Kawat Proyeksi 3D** | 3D Rotation Matrix · Canvas | Dasar | Titik (x,y,z) dikalikan matriks rotasi RX·RY lalu diproyeksikan ke bidang layar memakai x' = x·f / (z + d). | [`073-wireframe-cube-proj.html`](demos/07-3d-proyeksi/073-wireframe-cube-proj.html) |
| `074` | **Torus Berputar (Lambertian)** | Z-Buffer · Parametric Torus | Mahir | Persamaan parametrik torus mengevaluasi normal permukaan terhadap arah cahaya dot(N,L) serta mengurutkan kedalaman z-buffer. | [`074-spinning-torus-ascii.html`](demos/07-3d-proyeksi/074-spinning-torus-ascii.html) |
| `075` | **Bola Titik Fibonacci 3D** | Fibonacci Lattice Projection | Menengah | Distribusi spiral emas menempatkan N titik hampir seragam di permukaan bola tanpa menumpuk di kutub. | [`075-dot-sphere-fibonacci.html`](demos/07-3d-proyeksi/075-dot-sphere-fibonacci.html) |
| `076` | **Terowongan Bintang Warp 3D** | Perspective Depth Streaming | Dasar | Bintang bergerak mendekati kamera (z berkurang) lalu membandingkan proyeksi posisi sekarang dan sebelumnya untuk jejak garis. | [`076-starfield-warp-drive.html`](demos/07-3d-proyeksi/076-starfield-warp-drive.html) |
| `077` | **Terbang di Atas Medan 3D** | Heightmap Mesh Projection | Menengah | Grid 2D dipetakan ketinggiannya dengan fungsi gelombang sinus majemuk lalu digeser sepanjang sumbu Z. | [`077-terrain-wireframe-fly.html`](demos/07-3d-proyeksi/077-terrain-wireframe-fly.html) |
| `078` | **Heliks Ganda DNA 3D** | Dual Sinusoidal Depth Sort | Dasar | Dua gelombang sinus berbeda fase π (180°) diproyeksikan kedalaman Z-nya dengan pasangan basa di antara kedua untai. | [`078-helix-dna-strand.html`](demos/07-3d-proyeksi/078-helix-dna-strand.html) |
| `079` | **Ikosahedron Solid Flat-Shaded** | Painter's Algorithm + Cross Product | Mahir | Back-face culling & shading dihitung dari perkalian silang (cross product) dua sisi segitiga terhadap arah cahaya. | [`079-icosahedron-solid-flat.html`](demos/07-3d-proyeksi/079-icosahedron-solid-flat.html) |
| `080` | **Terowongan Heksagon Perspektif** | Exponential Scale Loop | Dasar | Membesarkan poligon heksagon secara eksponensial (r = e^p) menciptakan sensasi kecepatan konstan menuju kedalaman. | [`080-tunnel-hex-rings.html`](demos/07-3d-proyeksi/080-tunnel-hex-rings.html) |
| `081` | **Matriks Kubus Gelombang Isometrik** | Painter's Order Bars | Menengah | Tumpukan balok 3D digambar dari belakang ke depan (r+c naik) dengan tinggi berbasis fungsi jarak gelombang radial. | [`081-cube-wave-isometric.html`](demos/07-3d-proyeksi/081-cube-wave-isometric.html) |
| `082` | **Galaksi Spiral 3D Partikel** | Polar Logarithmic Arms | Menengah | Partikel bintang didistribusikan pada empat lengan spiral logaritmik dengan sudut puntir berbanding lurus radius r. | [`082-galaxy-spiral-3d.html`](demos/07-3d-proyeksi/082-galaxy-spiral-3d.html) |
| `083` | **Pita Mobius Berputar 3D** | Parametric Topology | Mahir | Persamaan permukaan non-orientable memutar penampang lintang sebesar θ/2 untuk setiap putaran penuh θ. | [`083-mobius-strip-ribbon.html`](demos/07-3d-proyeksi/083-mobius-strip-ribbon.html) |
| `084` | **Kota Voxel Gelombang 3D** | Procedural Isometric City | Menengah | Grid bangunan isometrik bertinggi pseudo-random berinteraksi dengan gelombang sinus berjalan membentuk cakrawala dinamis. | [`084-voxel-heightmap-city.html`](demos/07-3d-proyeksi/084-voxel-heightmap-city.html) |

## 08. Interaksi Kursor & Mikro-UI

> Efek magnetik, parallax, sorotan kursor, kartu geser, dock magnification, dan transisi FLIP.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `085` | **Tombol Magnetik Ikut Kursor** | Pointer Delta Lerp | Dasar | Menghitung selisih kursor dari pusat tombol lalu menarik tombol dengan lerp eksponensial hingga radius pengaruh. | [`085-magnetic-buttons.html`](demos/08-interaksi-mikro/085-magnetic-buttons.html) |
| `086` | **Sorotan Cahaya Mengikuti Kursor** | CSS Radial Gradient Vars | Dasar | Variabel CSS --mx dan --my diperbarui lewat JavaScript untuk menggeser radial-gradient di permukaan kartu. | [`086-spotlight-card-reveal.html`](demos/08-interaksi-mikro/086-spotlight-card-reveal.html) |
| `087` | **Kartu Tilt 3D & Pantulan Kilau** | CSS rotateX/Y + Specular | Dasar | Posisi relatif kursor di dalam kartu dipetakan ke sudut rotasi ±18° sekaligus menggeser kilau diagonal. | [`087-tilt-parallax-card.html`](demos/08-interaksi-mikro/087-tilt-parallax-card.html) |
| `088` | **Jejak Kursor Elastis Bertingkat** | Chained Lerp Tracking | Dasar | Setiap cincin mengikuti titik sebelumnya dengan faktor smoothing bertingkat membentuk ekor kinetik halus. | [`088-elastic-cursor-trail.html`](demos/08-interaksi-mikro/088-elastic-cursor-trail.html) |
| `089` | **Parallax Berbasis Scroll Internal** | Multi-Layer Depth Speed | Dasar | Lapisan latar, tengah, dan depan digeser dengan rasio kecepatan berbeda (0.2×, 0.55×, 1.0×) terhadap offset scroll. | [`089-scroll-linked-parallax.html`](demos/08-interaksi-mikro/089-scroll-linked-parallax.html) |
| `090` | **Tumpukan Kartu Geser (Swipe Physics)** | Pointer Drag + Rotation | Menengah | Jarak geser horizontal menentukan rotasi θ = dx × 0.06° dan threshold pelepasan melontarkan kartu ke belakang. | [`090-draggable-deck-cards.html`](demos/08-interaksi-mikro/090-draggable-deck-cards.html) |
| `091` | **Gelombang Riak Saat Klik** | Canvas Expanding Echoes | Dasar | Setiap interaksi klik menciptakan beberapa cincin konsentris ber-radius membesar dengan alpha meluruh kuadratik. | [`091-ripple-click-waves.html`](demos/08-interaksi-mikro/091-ripple-click-waves.html) |
| `092` | **Pembesaran Ikon Dock Halus** | Distance Cosine Falloff | Menengah | Lebar dan skala setiap ikon mengikuti fungsi lonceng kosinus terhadap jarak horizontal kursor dari pusat ikon. | [`092-dock-magnification.html`](demos/08-interaksi-mikro/092-dock-magnification.html) |
| `093` | **Lensa Pembesar Distorsi Grid** | Canvas Radial Fisheye | Menengah | Titik kisi dalam radius R didorong keluar mengikuti fungsi sinus radial sehingga tampak melengkung di bawah kaca pembesar. | [`093-lens-magnifier-grid.html`](demos/08-interaksi-mikro/093-lens-magnifier-grid.html) |
| `094` | **Transisi Dialog FLIP Morph** | First-Last-Invert-Play | Menengah | Mengukur getBoundingClientRect() sebelum dan sesudah pindah state, lalu membalik transform agar kartu mengembang mulus ke modal. | [`094-command-palette-morph.html`](demos/08-interaksi-mikro/094-command-palette-morph.html) |
| `095` | **Menu Tombol Mengambang Gooey** | SVG Filter + Radial Spread | Menengah | Sub-tombol keluar secara radial melewati filter SVG blur+threshold sehingga tampak seperti cairan terlepas dari induknya. | [`095-gooey-fab-menu.html`](demos/08-interaksi-mikro/095-gooey-fab-menu.html) |
| `096` | **Slider Karet Elastis** | Quadratic Bezier String | Menengah | Garis track dirender sebagai kurva Bezier kuadratik yang melendut saat ditarik lalu berosilasi seperti senar karet ketika dilepas. | [`096-rubber-band-slider.html`](demos/08-interaksi-mikro/096-rubber-band-slider.html) |

## 09. Manipulasi Piksel & Efek Shader

> Buffer ImageData real-time, metaballs, plasma, dithering Bayer, raymarching SDF, dan difusi-reaksi.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `097` | **Metaballs Medan Skalar** | ImageData Scalar Field | Menengah | Menjumlahkan fungsi invers kuadrat Σ rᵢ² / dᵢ² tiap piksel lalu memotong ambang batas (threshold) menghasilkan cairan menyatu. | [`097-metaballs-scalar-field.html`](demos/09-shader-piksel/097-metaballs-scalar-field.html) |
| `098` | **Plasma Gelombang Sinus Klasik** | Demoscene Sine Interference | Dasar | Superposisi fungsi sinus spasial, radial, dan waktu menciptakan medan warna psikodelik klasik era demoscene. | [`098-plasma-sine-shader.html`](demos/09-shader-piksel/098-plasma-sine-shader.html) |
| `099` | **Efek Kaustik Cahaya Air** | Iterative UV Distortion | Mahir | Melipat koordinat UV berulang melalui fungsi sinus/kosinus menghasilkan pola fokus cahaya menyerupai dasar kolam renang. | [`099-water-caustics-field.html`](demos/09-shader-piksel/099-water-caustics-field.html) |
| `100` | **Dithering Bayer Matriks Animasi** | Ordered 4×4 Bayer Matrix | Menengah | Membandingkan luminansi gradien terhadap ambang matriks Bayer 4×4 berulang mengubah gradasi halus menjadi pola piksel biner retro. | [`100-dithering-bayer-wave.html`](demos/09-shader-piksel/100-dithering-bayer-wave.html) |
| `101` | **Matriks Titik Halftone Dinamis** | Canvas Grid Radius Modulation | Dasar | Radius lingkaran pada kisi seragam dikalikan nilai medan gelombang 2D menyerupai teknik cetak koran halftone. | [`101-halftone-dot-matrix.html`](demos/09-shader-piksel/101-halftone-dot-matrix.html) |
| `102` | **Kanvas Karakter ASCII Dinamis** | Luminance-to-Glyph Map | Dasar | Nilai intensitas gelombang di tiap sel dipetakan ke urutan densitas piksel karakter teks ' .:-=+*#%@'. | [`102-ascii-video-wave.html`](demos/09-shader-piksel/102-ascii-video-wave.html) |
| `103` | **Aberasi Kromatik & Scanline** | Additive RGB Channel Split | Dasar | Menggambar bentuk sama tiga kali dengan offset horizontal kecil memakai mode 'lighter' pada kanal merah, hijau, biru. | [`103-chromatic-scan-bars.html`](demos/09-shader-piksel/103-chromatic-scan-bars.html) |
| `104` | **Raymarching SDF (Canvas JS)** | Signed Distance Fields | Mahir | Sinar menelusuri ruang 3D melangkah sebesar jarak aman SDF (smooth-min dua bola) tanpa poligon segitiga sama sekali. | [`104-raymarched-sdf-sphere.html`](demos/09-shader-piksel/104-raymarched-sdf-sphere.html) |
| `105` | **Tirai Cahaya Aurora Borealis** | Layered Additive Gradients | Dasar | Beberapa pita gradien vertikal tembus cahaya digelombangkan dengan fungsi sinus fase berbeda di langit malam. | [`105-aurora-curtain-bands.html`](demos/09-shader-piksel/105-aurora-curtain-bands.html) |
| `106` | **Simulasi Api Klasik (Doom Fire)** | Cellular Cooling Palette | Menengah | Baris bawah diisi panas maksimum lalu tiap frame piksel naik mengambil panas tetangga bawah dikurangi pendinginan acak. | [`106-fire-cellular-buffer.html`](demos/09-shader-piksel/106-fire-cellular-buffer.html) |
| `107` | **Difusi-Reaksi Gray-Scott** | PDE Laplacian Simulation | Mahir | Dua zat kimia virtual U dan V saling berdifusi (operator Laplacian) dan bereaksi membentuk pola kulit koral/zebra otomatis. | [`107-reaction-diffusion-rd.html`](demos/09-shader-piksel/107-reaction-diffusion-rd.html) |
| `108` | **Peta Garis Kontur Isoline** | Quantized Elevation Bands | Menengah | Menghitung bagian pecahan dari fungsi ketinggian × N dan menyorot garis tipis di sekitar nol menghasilkan peta topografi dinamis. | [`108-contour-isolines-map.html`](demos/09-shader-piksel/108-contour-isolines-map.html) |

## 10. Visualisasi Data & Algoritma

> Sorting, pathfinding A*, automata seluler, graf gaya pegas, labirin DFS, dan grafik balapan.

| No | Judul Konsep | Teknologi | Tingkat | Prinsip Utama | Berkas |
|---|---|---|---|---|---|
| `109` | **Visualisasi Algoritma Sorting** | Stepwise Insertion Sort | Dasar | Menjalankan satu perbandingan/pertukaran per tick frame memperlihatkan cara kerja algoritma pengurutan secara langsung. | [`109-sorting-visualizer-bars.html`](demos/10-data-algoritma/109-sorting-visualizer-bars.html) |
| `110` | **Pencarian Jalur BFS/A* di Grid** | Graph Shortest Path | Menengah | Algoritma A* mengeksplorasi sel berdasarkan f(n) = g(n) + h(n) (jarak tempuh + heuristik Manhattan) menuju target. | [`110-astar-maze-pathfinder.html`](demos/10-data-algoritma/110-astar-maze-pathfinder.html) |
| `111` | **Game of Life (Automata Seluler)** | Conway B3/S23 Rules | Dasar | Aturan lokal empat baris melahirkan glider, osilator, dan ekosistem sel kompleks dari kondisi awal acak. | [`111-game-of-life-conway.html`](demos/10-data-algoritma/111-game-of-life-conway.html) |
| `112` | **Semut Langton (Emergent Trail)** | Turing Machine 2D Grid | Dasar | Satu agen berjalan di grid biner: belok kanan & balik warna jika putih, belok kiri & balik warna jika gelap; memunculkan 'jalan tol' tak terduga. | [`112-langtons-ant-trail.html`](demos/10-data-algoritma/112-langtons-ant-trail.html) |
| `113` | **Spektrum Audio Sintetis (EQ)** | Harmonic Peak-Hold Bars | Dasar | Setiap pita frekuensi mengkombinasikan harmonik sinus teredam beserta indikator puncak (peak-hold) yang jatuh perlahan. | [`113-audio-bars-spectrum.html`](demos/10-data-algoritma/113-audio-bars-spectrum.html) |
| `114` | **Jam Radial Berbusur Konsentris** | Polar Time Arcs | Dasar | Jam, menit, dan detik riil perangkat (Date) dipetakan ke sudut busur konsentris (0..2π) secara kontinu. | [`114-radial-clock-arcs.html`](demos/10-data-algoritma/114-radial-clock-arcs.html) |
| `115` | **Aliran Paket Jaringan & Node** | Graph Edge Streaming | Menengah | Paket data terinterpolasi sepanjang sisi graf antar router virtual memperlihatkan trafik sistem real-time. | [`115-network-packet-flow.html`](demos/10-data-algoritma/115-network-packet-flow.html) |
| `116` | **Graf Berarah Gaya Fisika** | Coulomb Repulsion + Springs | Mahir | Setiap simpul saling menolak (gaya Coulomb) sementara setiap sisi menarik (gaya pegas Hooke) menuju keseimbangan tata letak. | [`116-force-directed-graph.html`](demos/10-data-algoritma/116-force-directed-graph.html) |
| `117` | **Pohon Biner Traversal Animasi** | In-Order Recursive Highlight | Dasar | Merekam urutan kunjungan traversal pohon biner (in-order) lalu menyoroti setiap simpul satu per satu secara berurutan. | [`117-binary-search-tree.html`](demos/10-data-algoritma/117-binary-search-tree.html) |
| `118` | **Pembuat Labirin DFS Rekursif** | Randomized Backtracking | Menengah | Stack Depth-First Search melangkah ke tetangga acak yang belum dikunjungi sambil meruntuhkan dinding di antaranya. | [`118-maze-dfs-generator.html`](demos/10-data-algoritma/118-maze-dfs-generator.html) |
| `119` | **Osiloskop Sinyal Modulasi AM/FM** | Phosphor Persistence Trace | Dasar | Menumpuk jejak gelombang carrier dengan modulasi frekuensi/amplitudo di atas fade transparan meniru pendar fosfor CRT. | [`119-waveform-oscilloscope.html`](demos/10-data-algoritma/119-waveform-oscilloscope.html) |
| `120` | **Balapan Grafik Batang Peringkat** | Lerp Rank Interpolation | Menengah | Nilai data dan posisi vertikal (peringkat y) sama-sama diinterpolasi halus dengan lerp sehingga batang saling menyalip dengan mulus. | [`120-animated-bar-race.html`](demos/10-data-algoritma/120-animated-bar-race.html) |
