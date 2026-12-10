# alvinhibatullah.github.io — Profil Mahasiswa

Halaman web statis **Profil Mahasiswa** yang di-hosting melalui **GitHub Pages** menggunakan **HTML dan internal CSS murni** tanpa dependensi maupun proses *build*. Situs ini menampilkan foto profil melingkar, tabel biodata akademik **Alvin Hibatullah** (S1 Sistem Informasi, Fakultas Rekayasa Industri, Telkom University — Angkatan 2024), serta deretan tombol tautan menuju akun sosial dan situs kampus.

### Fitur Utama
- **Satu halaman ringan & mandiri:** seluruh struktur dan styling berada di dalam `index.html` sehingga cepat dimuat di browser.
- **Foto profil melingkar:** menampilkan aset foto lokal menggunakan `border-radius: 50%` dan `object-fit: cover` agar proporsi tetap rapi.
- **Tabel biodata terstruktur:** memuat Nama, NIM, Fakultas, Program Studi, dan Angkatan dengan format `border-collapse` rata tengah.
- **Tombol tautan sosial berbentuk bulat:** menyediakan akses cepat (`target="_blank"`) ke **X**, **GitHub (`@alvinhibatullah`)**, **Instagram (`@alvin.hibatullah`)**, dan situs **Telkom University** dengan efek `:hover`.

---

## Ringkasan Konten Halaman

| Bagian | Isi |
| :--- | :--- |
| **Foto Profil** | `WhatsApp Image 2025-09-27 at 12.44.14_08305ecb.jpg` (`120×120`, lingkaran) |
| **Biodata** | Nama, NIM (`102022430022`), Fakultas (*Rekayasa Industri*), Program Studi (*S1 Sistem Informasi*), Angkatan (`2024`) |
| **Tautan Ikon** | `X` · `GH` (GitHub) · `IG` (Instagram) · `Web` (Telkom University) |

---

## Struktur Folder

```text
.
├── index.html                                           # Halaman utama profil mahasiswa (HTML + CSS)
├── WhatsApp Image 2025-09-27 at 12.44.14_08305ecb.jpg   # Foto profil yang ditampilkan di halaman
└── README.md
```

---

## Cara Menjalankan di Lokal & Publikasi

1. **Akses daring (GitHub Pages):**  
   Buka `https://alvinhibatullah.github.io/` *(jika GitHub Pages aktif pada branch `main` folder `/ (root)`)*.
2. **Menjalankan di lokal:**
   ```bash
   git clone https://github.com/alvinhibatullah/alvinhibatullah.github.io.git
   cd alvinhibatullah.github.io
   ```
   Buka `index.html` langsung di browser, atau jalankan server lokal Python:
   ```bash
   python -m http.server 8000
   ```
   Lalu kunjungi `http://localhost:8000`.
