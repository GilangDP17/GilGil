# GilGil

Portofolio pribadi berbasis HTML, CSS, dan JavaScript tanpa proses build.

## Struktur proyek

```text
.
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   ├── script.js
│   └── navbar.js
├── assets/
│   ├── images/
│   └── certificates/
└── components/
    └── background/
        └── PixelSnow.jsx
```

`index.html` adalah halaman utama. Folder `styles/`, `scripts/`, dan `assets/`
berisi file yang digunakan langsung oleh situs. `components/background/PixelSnow.jsx`
merupakan komponen React/Three.js terpisah dan belum dimuat oleh halaman portofolio.

## Menjalankan situs

Buka `index.html` melalui server web lokal atau deploy isi folder proyek ke layanan
hosting statis. Tidak ada proses build atau instalasi dependency yang diperlukan
untuk menjalankan halaman portofolio.
