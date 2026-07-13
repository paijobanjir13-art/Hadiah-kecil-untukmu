# 📖 Panduan Lengkap Kustomisasi — Digital Gift Website

Panduan ini ditulis untuk pemula. Kamu tidak perlu jago coding — cukup ikuti langkah-langkahnya satu per satu. Semua file yang disebut ada di dalam folder `gift-website/`.

**Alat yang kamu butuhkan:**
- Editor teks apa saja (disarankan [Visual Studio Code](https://code.visualstudio.com/), gratis).
- Browser (Chrome, Firefox, Edge, dll) untuk melihat hasilnya.

Setiap kali selesai mengedit, simpan file lalu refresh browser untuk melihat perubahan.

---

## Daftar Isi

1. [Cara Mengganti Foto](#1-cara-mengganti-foto)
2. [Cara Mengganti Musik](#2-cara-mengganti-musik)
3. [Cara Mengganti PIN](#3-cara-mengganti-pin)
4. [Cara Mengganti Warna Tema](#4-cara-mengganti-warna-tema)
5. [Cara Mengganti Judul](#5-cara-mengganti-judul)
6. [Cara Mengganti Timeline](#6-cara-mengganti-timeline)
7. [Cara Mengganti Isi Surat](#7-cara-mengganti-isi-surat)
8. [Cara Menambah Foto](#8-cara-menambah-foto)
9. [Cara Mengubah Background](#9-cara-mengubah-background)
10. [Cara Mengubah Favicon](#10-cara-mengubah-favicon)
11. [Cara Upload ke GitHub Pages](#11-cara-upload-ke-github-pages)
12. [Cara Upload ke Netlify](#12-cara-upload-ke-netlify)

---

## 1. Cara Mengganti Foto

Semua foto galeri ada di folder `assets/images/`, bernama `photo1.jpg` sampai `photo12.jpg`.

**Langkah:**
1. Siapkan foto yang ingin kamu pakai. Untuk hasil terbaik, gunakan foto dengan orientasi **potret (vertikal)**, rasio kira-kira **4:5** (misalnya 900 x 1125 piksel).
2. Ganti nama file fotomu persis seperti file yang ingin digantikan, contoh: `photo1.jpg`.
3. Salin (copy-paste) foto tersebut ke dalam folder `assets/images/`, lalu pilih **Replace/Ganti** saat komputer bertanya apakah ingin menimpa file lama.
4. Refresh browser — foto baru akan otomatis muncul di galeri dan (untuk `photo1.jpg`) di latar belakang hero.

> 💡 Tips: Jika fotomu berformat `.png` atau `.jpeg`, kamu bisa tetap memakainya asal juga mengganti ekstensi nama file di dalam `index.html` (lihat bagian [Cara Menambah Foto](#8-cara-menambah-foto) untuk detail cara edit `index.html`).

---

## 2. Cara Mengganti Musik

File musik ada di `assets/music/music.mp3`.

**Langkah:**
1. Siapkan file musik dalam format **MP3**, sebaiknya ukurannya tidak terlalu besar (di bawah 5 MB) agar website tetap ringan.
2. Beri nama file tersebut `music.mp3`.
3. Salin ke folder `assets/music/`, timpa (replace) file yang lama.
4. Refresh browser dan buka lock screen — setelah PIN benar, musik akan otomatis diputar (atau tekan tombol **Musik Latar** di pojok kanan bawah jika browser memblokir autoplay).

> ⚠️ **Penting soal hak cipta**: jika website ini akan dibagikan secara publik (di-hosting), pastikan kamu punya hak untuk menggunakan lagu tersebut, atau gunakan musik bebas royalti.

---

## 3. Cara Mengganti PIN

PIN diatur di **satu tempat saja**, sehingga sangat mudah diganti.

**Langkah:**
1. Buka file `script.js` dengan editor teks.
2. Cari baris berikut di bagian paling atas (sekitar baris 20):
   ```js
   const CONFIG = {
     PIN: '1234', // <-- UBAH PIN DI SINI
   };
   ```
3. Ganti `'1234'` dengan 4 digit angka pilihanmu, misalnya `'0704'`. PIN harus tetap berupa teks 4 digit (di dalam tanda kutip).
4. Simpan file, refresh browser, dan coba masukkan PIN barumu.

---

## 4. Cara Mengganti Warna Tema

Semua warna diatur lewat **variabel CSS** di satu tempat, jadi kamu tidak perlu mengubah warna satu-satu di banyak baris.

**Langkah:**
1. Buka file `style.css`.
2. Cari bagian `:root { ... }` di dekat bagian atas file (sekitar baris 60), berisi daftar seperti ini:
   ```css
   :root {
     --color-bg: #120f1a;          /* latar utama */
     --color-primary: #e8b4bc;     /* aksen utama & tombol */
     --color-secondary: #c9a15a;   /* garis, ikon, label */
     --color-text: #f3ecf5;        /* teks utama */
     --color-muted: #ab9fb8;       /* teks sekunder */
     ...
   }
   ```
3. Ganti kode warna (kode HEX, diawali `#`) sesuai selera. Kamu bisa mencari kode HEX warna favoritmu di situs seperti [htmlcolorcodes.com](https://htmlcolorcodes.com/).
4. Simpan dan refresh — seluruh website (tombol, judul, garis, dsb) akan otomatis berubah mengikuti warna baru karena semuanya terhubung ke variabel yang sama.

---

## 5. Cara Mengganti Judul

Judul utama ada di section Hero pada `index.html`.

**Langkah:**
1. Buka `index.html`.
2. Cari bagian `<header class="hero" id="hero">` (gunakan `Ctrl+F` / `Cmd+F` untuk mencari kata "hero-title").
3. Kamu akan menemukan baris seperti ini:
   ```html
   <p class="hero-eyebrow">Untuk Seseorang yang Istimewa</p>
   <h1 class="hero-title">Nama Panggilan Sayang</h1>
   <p class="hero-subtitle">Setiap detik bersamamu adalah hadiah yang tak ternilai.</p>
   ```
4. Ganti teks di antara tag `<p>...</p>` dan `<h1>...</h1>` sesuai keinginanmu. Contoh:
   ```html
   <p class="hero-eyebrow">Untuk Cintaku</p>
   <h1 class="hero-title">Sarah</h1>
   <p class="hero-subtitle">Kado kecil untuk hari spesialmu.</p>
   ```
5. Simpan dan refresh.

Judul tab browser (tulisan di tab atas) bisa diganti di baris paling atas `index.html`:
```html
<title>Untukmu &mdash; Sebuah Hadiah Digital</title>
```

---

## 6. Cara Mengganti Timeline

Timeline ada di `index.html`, di dalam section `<section class="section timeline-section" id="timeline">`.

Setiap momen berbentuk blok seperti ini:
```html
<li class="timeline-item reveal">
  <div class="timeline-marker"></div>
  <div class="timeline-card">
    <span class="timeline-date">01 Januari 2020</span>
    <h3 class="timeline-title">Judul Momen Pertama</h3>
    <p class="timeline-desc">Lorem ipsum dolor sit amet...</p>
  </div>
</li>
```

**Langkah:**
1. Ganti teks di `<span class="timeline-date">` dengan tanggal aslimu.
2. Ganti teks di `<h3 class="timeline-title">` dengan judul momen.
3. Ganti teks di `<p class="timeline-desc">` dengan ceritanya.
4. Untuk **menambah** momen baru, salin (copy) seluruh blok `<li class="timeline-item reveal"> ... </li>` lalu tempel (paste) sebelum tag penutup `</ol>`, lalu edit isinya.
5. Untuk **menghapus** momen, hapus saja seluruh blok `<li>...</li>` miliknya.

---

## 7. Cara Mengganti Isi Surat

Surat ada di `index.html`, di dalam `<section class="section letter-section" id="letter">`, di dalam `<div class="letter-card">`.

**Langkah:**
1. Cari blok ini:
   ```html
   <div class="letter-card reveal">
     <span class="letter-quote-mark" aria-hidden="true">&ldquo;</span>
     <p>Lorem ipsum dolor sit amet...</p>
     <p>Duis aute irure dolor...</p>
     <p>Sed ut perspiciatis...</p>
     <p class="letter-signature">Dengan cinta,<br>Namamu</p>
   </div>
   ```
2. Ganti isi setiap `<p>...</p>` dengan paragraf suratmu sendiri. Kamu bisa menambah atau menghapus baris `<p>` sesuai panjang suratmu.
3. Ganti `Namamu` pada `<p class="letter-signature">` dengan nama/panggilanmu.

---

## 8. Cara Menambah Foto

Galeri sekarang berbentuk **slideshow** (satu foto tampil penuh, dengan tombol panah Sebelumnya/Berikutnya). Situs ini disiapkan untuk 12 foto, tapi kamu bisa menambah lebih banyak.

**Langkah:**
1. Tambahkan file foto baru ke `assets/images/`, misalnya `photo13.jpg`.
2. Buka `index.html`, cari bagian `<div class="slide-track" id="slide-track">`.
3. Salin (copy) satu blok `<figure class="slide-item">` yang sudah ada, contoh:
   ```html
   <figure class="slide-item" data-index="12">
     <img src="assets/images/photo13.jpg" alt="Kenangan 13">
     <figcaption>Kenangan #13</figcaption>
   </figure>
   ```
4. Tempelkan tepat sebelum tag penutup `</div>` dari `slide-track`.
5. Pastikan nilai `data-index` berurutan dan tidak ada yang sama (0, 1, 2, ... dst mengikuti urutan foto), dan `src` sesuai nama file foto barumu.
6. Simpan dan refresh — tombol navigasi, titik indikator, penghitung "01/12", dan lightbox akan otomatis menyesuaikan jumlah foto barumu tanpa perlu diedit lagi (dihitung otomatis lewat JavaScript).

> 💡 Catatan: jangan tambahkan atribut `loading="lazy"` pada gambar slideshow. Karena galeri ini memakai animasi geser (bukan scroll biasa), atribut lazy-load bisa membuat foto ke-6 dan seterusnya gagal muncul di sebagian browser.

---

## 9. Cara Mengubah Background

Ada dua "background" utama di website ini:

**A. Background foto di Hero (bagian paling atas):**
Cari baris ini di `index.html`:
```html
<div class="hero-bg" style="background-image:url('assets/images/photo1.jpg')"></div>
```
Ganti `assets/images/photo1.jpg` dengan path foto lain yang kamu inginkan.

**B. Warna latar keseluruhan website:**
Buka `style.css`, ubah variabel `--color-bg`, `--color-bg-soft`, dan `--color-bg-card` di bagian `:root` (lihat [Cara Mengganti Warna Tema](#4-cara-mengganti-warna-tema)).

**C. Efek kelopak mawar yang melayang:**
Efek ini diatur di `script.js`, di dalam fungsi `initRosePetals()`.
- Untuk mengubah **warna** kelopak, cari baris `colorA` dan `colorB` di dalam fungsi `drawPetal(p)`, lalu ganti kode warna `rgba(...)` sesuai selera.
- Untuk mengubah **jumlah** kelopak (lebih ramai/lebih sedikit), cari baris:
  ```js
  const count = Math.max(12, Math.min(26, Math.floor((w * h) / 55000)));
  ```
  Perkecil angka `55000` untuk kelopak lebih banyak, atau perbesar untuk lebih sedikit.
- Untuk mematikan efek ini sepenuhnya, cari pemanggilan `initRosePetals();` di bagian bawah `script.js` dan hapus atau beri tanda komentar `//` di depannya.

---

## 10. Cara Mengubah Favicon

Favicon adalah ikon kecil yang muncul di tab browser. File-nya ada di `assets/icons/`.

**Langkah:**
1. Siapkan gambar ikon baru (disarankan persegi, misalnya 256x256 piksel), simpan sebagai `favicon.png`.
2. Jika kamu ingin format SVG, buat file `favicon.svg` (bisa dibuat dengan [Canva](https://canva.com) lalu ekspor sebagai SVG, atau tools online seperti [favicon.io](https://favicon.io/)).
3. Timpa file lama di `assets/icons/favicon.svg`, `favicon.png`, dan/atau `favicon.ico` dengan file barumu (nama file harus sama persis).
4. Refresh browser (kadang perlu hard refresh dengan `Ctrl+Shift+R` / `Cmd+Shift+R` karena favicon suka "nyangkut" di cache browser).

---

## 11. Cara Upload ke GitHub Pages

GitHub Pages adalah layanan hosting gratis dari GitHub, cocok untuk website statis seperti ini.

**Langkah:**
1. Buat akun di [github.com](https://github.com) jika belum punya.
2. Klik tombol **New** untuk membuat repository baru. Beri nama bebas, misalnya `gift-website`. Pilih **Public**, lalu klik **Create repository**.
3. Di halaman repository yang baru dibuat, klik **uploading an existing file**.
4. Seret (drag & drop) **seluruh isi** folder `gift-website/` (bukan foldernya sendiri, tapi isinya: `index.html`, `style.css`, `script.js`, folder `assets/`, dll) ke area upload.
5. Klik **Commit changes** di bagian bawah untuk menyimpan.
6. Masuk ke tab **Settings** repository tersebut → menu **Pages** di sidebar kiri.
7. Pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
8. Tunggu 1-2 menit. GitHub akan menampilkan link seperti:
   `https://namakamu.github.io/gift-website/`
9. Buka link tersebut — website hadiahmu sudah online dan siap dibagikan!

---

## 12. Cara Upload ke Netlify

Netlify menawarkan cara yang lebih cepat lagi lewat drag & drop, tanpa perlu akun GitHub.

**Langkah (cara tercepat — Drag & Drop):**
1. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
2. Daftar/masuk dengan email, Google, atau GitHub (gratis).
3. Seret (drag & drop) **folder `gift-website`** (kali ini foldernya langsung, bukan isinya) ke area yang bertuliskan "Drag and drop your site output folder here".
4. Tunggu proses upload selesai — Netlify otomatis memberi link acak seperti `https://nama-acak-123.netlify.app`.
5. (Opsional) Klik **Site settings** → **Change site name** untuk mengganti nama link menjadi lebih personal, misalnya `https://untuk-sarah.netlify.app`.

**Langkah (alternatif — lewat GitHub, otomatis update tiap perubahan):**
1. Upload dulu foldermu ke GitHub (ikuti langkah di [bagian 11](#11-cara-upload-ke-github-pages) sampai poin ke-5).
2. Di [app.netlify.com](https://app.netlify.com), klik **Add new site** → **Import an existing project**.
3. Pilih **GitHub**, izinkan akses, lalu pilih repository `gift-website` milikmu.
4. Biarkan pengaturan build kosong (karena situs ini statis, tidak butuh proses build) lalu klik **Deploy site**.
5. Netlify akan otomatis online-kan website-mu, dan setiap kali kamu update file di GitHub, Netlify akan otomatis memperbarui website secara otomatis.

---

## ❓ Butuh Bantuan Lebih Lanjut?

- Jika tampilan berantakan setelah edit, coba periksa apakah ada tanda kutip (`"`) atau tag HTML (`<...>`) yang tidak tertutup dengan benar.
- Selalu simpan salinan (backup) folder `gift-website` sebelum melakukan banyak perubahan, supaya mudah dikembalikan jika ada kesalahan.
- Gunakan `Ctrl+Z` / `Cmd+Z` di editor untuk membatalkan perubahan terakhir jika perlu.

Selamat berkreasi, semoga hadiah digitalmu membuat orang spesialmu tersenyum! 💗
