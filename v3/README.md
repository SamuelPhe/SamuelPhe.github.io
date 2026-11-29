# Portofolio V3 — Profil & Portofolio

V3 menggunakan pendekatan **hybrid portfolio**: halaman utama menjadi ringkasan satu halaman, arsip proyek dipisahkan, dan beberapa proyek pilihan mempunyai halaman studi kasus tersendiri.

## Struktur direktori

```text
v3/
├── index.html
├── assets/
│   ├── css/
│   │   ├── styles.css
│   │   └── project.css
│   ├── js/
│   │   ├── app.js
│   │   └── project-page.js
│   └── icons/
│       └── favicon.svg
├── projects/
│   ├── index.html
│   ├── buktiscope/index.html
│   ├── neon-arcade/index.html
│   ├── krs-system/index.html
│   ├── edusched/index.html
│   └── ventra/index.html
└── README.md
```

## Identitas nama

- **Samuel** — nama tampilan utama yang digunakan pada profil, portofolio, publikasi, dan kredit proyek.
- **@SamuelPhe** — username akun GitHub, digunakan khusus saat merujuk ke akun tersebut.

## Pembagian halaman

- `index.html` — ringkasan profil, pengalaman, pendidikan, teknologi, publikasi, sertifikat, dan proyek pilihan.
- `projects/index.html` — arsip seluruh entri proyek dengan filter kategori.
- `projects/*/index.html` — studi kasus proyek pilihan, berisi konteks, fitur, teknologi, peran, tautan, dan batasan.
- `assets/css/` — stylesheet utama dan tata letak halaman studi kasus.
- `assets/js/` — interaksi halaman utama/arsip dan pengalih bahasa pada halaman detail.
- `assets/icons/` — favicon.

## Menjalankan secara lokal

Jalankan server statis dari folder `v3/`:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Situs tidak menggunakan framework, build step, atau dependency JavaScript. Google Fonts hanya digunakan sebagai peningkatan tampilan; fallback font tetap disediakan.

## Bahasa

Halaman utama, arsip, dan halaman studi kasus mendukung Bahasa Indonesia dan Inggris. Preferensi bahasa dibagikan antarhalaman melalui `localStorage`.

## Deployment

GitHub Pages melayani V3 di:
https://samuelphe.github.io/v3/

V3 merupakan versi portofolio aktif. Halaman V1 di root repository tetap dipertahankan sebagai versi lama.
