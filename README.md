# alvinhibatullah.github.io — Web Profil & Portofolio

Website profil dan portofolio pribadi **Alvin Hibatullah (VixhVrios)** yang dipublikasikan melalui **GitHub Pages** di [alvinhibatullah.github.io](https://alvinhibatullah.github.io/). Dibangun dengan **HTML, CSS, dan JavaScript murni** tanpa *framework* maupun proses *build*, situs ini menampilkan biodata akademik, peran di bidang **Data & Business Intelligence** serta **Software Development (Android & Web)**, etalase proyek GitHub dengan filter kategori, tautan **LinkedIn**, dan mode gelap/terang.

### Fitur Utama
- **Desain editorial gelap & terang (`dark` / `light`):** default tema gelap yang modern dengan tombol pengalih tema yang tersimpan otomatis di `localStorage`.
- **Hero & pembingkaian foto profil presisi:** menampilkan status ketersediaan kolaborasi, ringkasan peran, tombol cepat menuju **LinkedIn** & **GitHub**, metrik singkat, foto profil berbingkai `4:5`, serta latar partikel pixel halus yang menghormati `prefers-reduced-motion`.
- **Tentang & biodata akademik:** memuat profil singkat **Alvin Hibatullah** (`102022430022` · S1 Sistem Informasi, Fakultas Rekayasa Industri, Telkom University — Angkatan 2024).
- **Grid bento profesi & keahlian:** menyoroti **Data & Business Intelligence** (*Power BI, Looker Studio, Python, Streamlit*), **Mobile App Development** (*Android Studio, Flutter, Firebase*), **Web Development** (*Laravel, React, PHP, MySQL*), **Computer Vision** (*OpenCV, MediaPipe*), dan **Multi-Software & Workflow**.
- **Etalase proyek interaktif + arsip repositori:** filter kategori (`Semua`, `Web`, `Mobile`, `Data & BI`, `Vision`) untuk 10 proyek pilihan serta panel lipat (*accordion*) berisi 8 repositori praktikum & latihan lainnya.
- **Responsif & ramah aksesibilitas:** dilengkapi menu navigasi mobile, transisi *scroll-reveal* ringan berbasis `IntersectionObserver`, dan *fallback* aman saat JavaScript atau animasi dinonaktifkan.

---

## Struktur Folder

```text
.
├── index.html                                           # Struktur konten portofolio (Hero, Tentang, Keahlian, Proyek, Kontak)
├── style.css                                            # Variabel tema dark/light, tata letak responsif, bento grid, & transisi
├── script.js                                            # Toggle tema, menu mobile, filter proyek, akordeon arsip, & canvas ambient
├── WhatsApp Image 2025-09-27 at 12.44.14_08305ecb.jpg   # Foto profil utama
└── README.md
```

---

## Cara Menjalankan di Lokal & Publikasi

- **Akses langsung (GitHub Pages):** [https://alvinhibatullah.github.io/](https://alvinhibatullah.github.io/) (terbit otomatis dari branch `main` folder `/ (root)`).
- **Jalankan di lokal:**
  ```bash
  git clone https://github.com/alvinhibatullah/alvinhibatullah.github.io.git
  cd alvinhibatullah.github.io
  python -m http.server 8000
  ```
  Lalu buka `http://localhost:8000` di browser (atau buka langsung file `index.html`).
