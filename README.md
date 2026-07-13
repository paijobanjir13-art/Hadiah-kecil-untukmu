# 💌 Digital Gift Website

Sebuah website hadiah digital yang romantis dan modern, terkunci dengan PIN rahasia 4 digit. Dibangun murni dengan **HTML, CSS, dan JavaScript** — tanpa framework, tanpa library berat — sehingga ringan, cepat, dan mudah di-hosting di mana saja.

Buka [`GUIDE.md`](./GUIDE.md) untuk panduan kustomisasi lengkap berbahasa Indonesia (ganti foto, musik, PIN, warna, teks, dan cara deploy).

---

## ✨ Fitur

- **Lock Screen dengan PIN 4 digit** — keypad numerik, indikator bulatan, animasi shake saat salah, animasi "locket terbuka" saat benar.
- **Loading screen** dengan animasi heartbeat sebelum lock screen muncul.
- **Efek latar kelopak mawar pink** yang melayang jatuh perlahan di seluruh halaman (canvas ringan, tidak mengganggu klik).
- **Hero section** full-screen dengan foto latar, judul besar, dan tombol "Mulai".
- **Galeri foto berbentuk slideshow** (12 foto placeholder) dengan tombol navigasi **Sebelumnya/Berikutnya**, indikator titik, penghitung "01/12", dukungan swipe di HP, dan klik foto untuk membuka lightbox layar penuh.
- **Timeline** 6 momen dengan tata letak berselang-seling (kiri/kanan) yang otomatis menjadi satu kolom di layar kecil.
- **Sepucuk surat** — kartu surat panjang dengan teks placeholder, siap diganti dengan pesan aslimu.
- **Carousel kutipan** dengan auto-rotate, tombol navigasi, dan indikator titik.
- **Penutup interaktif** — tombol "Terima Kasih" yang memicu animasi confetti + hati.
- **Pemutar musik latar** mengambang, dengan tombol play/pause dan ikon vinyl berputar.
- **Partikel kunang-kunang** di lock screen dan hati mengambang di hero, dibuat dengan Canvas/CSS ringan.
- **Scroll reveal** halus di setiap section menggunakan `IntersectionObserver`.
- Menghormati preferensi `prefers-reduced-motion` pengguna.
- **Responsif penuh**: desktop, tablet, Android, iPhone.

---

## 📁 Struktur Folder

```
gift-website/
├── index.html              # Struktur halaman utama
├── style.css                # Semua styling & animasi (CSS variables di bagian atas)
├── script.js                 # Semua logika interaktif (PIN, galeri, carousel, dll)
│
├── assets/
│   ├── images/
│   │   ├── photo1.jpg        # 12 foto placeholder — ganti dengan fotomu
│   │   ├── photo2.jpg
│   │   └── ... s/d photo12.jpg
│   │
│   ├── music/
│   │   └── music.mp3         # Musik latar placeholder — ganti dengan lagumu
│   │
│   └── icons/
│       ├── favicon.svg       # Favicon utama (heart glyph)
│       ├── favicon.png
│       └── favicon.ico
│
├── README.md                 # File ini
└── GUIDE.md                  # Panduan kustomisasi lengkap (Bahasa Indonesia)
```

---

## 🚀 Cara Menjalankan

Website ini tidak butuh proses build atau instalasi apa pun.

### Opsi 1 — Buka langsung (offline)
Klik dua kali file `index.html`, atau buka lewat browser (`File > Open File...`).

> Catatan: beberapa browser membatasi pemutaran audio otomatis saat file dibuka langsung dari disk (`file://`). Jika musik tidak otomatis berjalan, klik tombol **Musik Latar** secara manual — semua fitur lain tetap berjalan normal.

### Opsi 2 — Jalankan lewat local server (disarankan)
Agar seluruh fitur (termasuk audio) berjalan seperti di hosting sungguhan:

```bash
# Dengan Python
cd gift-website
python3 -m http.server 8000
# lalu buka http://localhost:8000 di browser
```

atau dengan VS Code extension **Live Server**.

---

## 🌐 Cara Deployment

Panduan langkah demi langkah tersedia lengkap di [`GUIDE.md`](./GUIDE.md#11-cara-upload-ke-github-pages). Ringkasnya:

- **GitHub Pages**: push folder ini ke repository GitHub → aktifkan GitHub Pages di Settings → Pages.
- **Netlify**: seret (drag & drop) folder `gift-website` ke [app.netlify.com/drop](https://app.netlify.com/drop), atau hubungkan repository GitHub-mu.

Karena situs ini 100% statis (tanpa backend/database), keduanya bisa hosting gratis tanpa konfigurasi tambahan.

---

## 🎨 Cara Kustomisasi (Ringkas)

Semua detail ada di `GUIDE.md`, tapi intinya:

| Yang ingin diubah   | Di mana                                              |
|---------------------|-------------------------------------------------------|
| PIN                 | `script.js` → `CONFIG.PIN`                            |
| Warna tema          | `style.css` → bagian `:root` (variabel `--color-*`)   |
| Foto                | Ganti file di `assets/images/photo1.jpg` dst.         |
| Jumlah foto galeri  | `index.html` → tambah/kurangi `<figure class="slide-item">` di `#slide-track` |
| Musik               | Ganti file `assets/music/music.mp3`                   |
| Judul & subjudul    | `index.html` → bagian `<header class="hero">`         |
| Timeline            | `index.html` → bagian `<ol class="timeline">`          |
| Isi surat           | `index.html` → bagian `<div class="letter-card">`      |
| Kutipan             | `index.html` → bagian `<div class="quote-track">`      |
| Favicon             | Ganti file di `assets/icons/`                          |

---

## 🛠️ Kualitas Kode

- HTML semantik (`header`, `section`, `figure`, `blockquote`, dll).
- CSS terorganisir dengan **CSS Custom Properties** (variabel) agar tema mudah diubah dari satu tempat.
- JavaScript vanilla, terpisah penuh dari HTML, dikomentari per bagian.
- Tanpa framework, tanpa dependency eksternal berat (hanya Google Fonts opsional via CDN).
- Animasi memakai CSS transitions/keyframes + Canvas ringan (partikel, confetti) — tidak ada library animasi pihak ketiga.
- Mendukung `prefers-reduced-motion` untuk aksesibilitas.
- Struktur grid & flexbox responsif dengan breakpoint di 1024px, 768px, dan 480px.

---

Dibuat dengan ❤️ — silakan ganti semua placeholder dengan kenanganmu sendiri.
