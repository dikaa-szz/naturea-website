# Naturéa — Modern Natural Dessert Company Profile Website

Website company profile resmi untuk **Naturéa**, brand makanan dan minuman (F&B) yang menghadirkan dessert modern berbahan dasar pangan lokal alami dengan rasa manis yang lebih mindful, tampilan estetik, dan harga terjangkau (`Rp20.000 – Rp30.000`).

> **Tagline:** *"Natural Ingredients, Happier Bites"*

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik dan optimasi SEO dasar (meta tags, Open Graph, struktur heading hierarkis).
- **CSS3** — Styling modern berbasis CSS Custom Properties, CSS Grid, Flexbox, responsive media queries, transisi halus, dan scroll-reveal animation tanpa framework eksternal.
- **Vanilla JavaScript** — Interaksi murni tanpa library/framework:
  1. Responsive hamburger navigation (buka/tutup + aksesibilitas keyboard & Escape key)
  2. Smooth scrolling untuk seluruh anchor link
  3. Sticky navbar dengan efek transparansi & backdrop blur saat scroll
  4. Active navigation link otomatis berdasarkan section yang sedang terlihat (`IntersectionObserver`)
  5. Scroll reveal animation pada elemen dan card
  6. Interaksi hover & quick-order pada product card
  7. Back-to-top button yang muncul otomatis saat scroll
  8. Transisi UI yang halus dan menghormati `prefers-reduced-motion`
  9. Tombol pemesanan langsung ke WhatsApp (umum & per produk dengan pesan otomatis)
  10. Mobile navigation drawer dengan auto-close saat link diklik
- **Google Fonts & Lucide Icons (CDN)** — Tipografi `Poppins` (heading) + `DM Sans` (body) dan ikon SVG ringan dari Lucide.

---

## Struktur Folder Project

```text
naturea-website/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   │   ├── hero-dessert.jpg
│   │   ├── purple-bliss-cup.jpg
│   │   ├── banana-oat-delight.jpg
│   │   ├── golden-pumpkin-pudding.jpg
│   │   ├── purple-sweet-potato.jpg
│   │   ├── banana.jpg
│   │   ├── pumpkin.jpg
│   │   └── natural-ingredients-flatlay.jpg
│   │
│   └── icons/
│       └── favicon.svg
│
└── README.md
```

---

## Cara Menjalankan

Website bersifat 100% statis (tanpa build step, backend, atau database):

1. Buka file `index.html` langsung di browser modern (Chrome, Edge, Firefox, Safari), **atau**
2. Jalankan menggunakan **VS Code Live Server** (klik kanan `index.html` → *Open with Live Server*).

---

## Kustomisasi Cepat (Link Order, Media Sosial, & Foto Produk)

### 1. Mengganti Nomor WhatsApp Pemesanan
Buka `js/script.js` dan ubah konstanta `WHATSAPP_PHONE` di bagian paling atas file:

```js
const WHATSAPP_PHONE = "6281234567890"; // Ganti dengan nomor WhatsApp bisnis Naturéa (format internasional tanpa +)
```

Seluruh tombol **Order Now** di navbar, kartu produk, dan section Contact & Order akan otomatis menggunakan nomor tersebut dengan pesan pemesanan yang sesuai.

### 2. Mengganti Link Instagram & TikTok
Buka `index.html` dan cari bagian `#social`, `#contact`, serta `<footer>` untuk memperbarui URL sementara:
- Instagram: `https://instagram.com/naturea.id`
- TikTok: `https://www.tiktok.com/@naturea.id`

### 3. Mengganti Foto Produk & Bahan Baku
Seluruh foto dipisahkan di folder `assets/images/`. Cukup ganti file gambar dengan nama file yang sama (atau sesuaikan atribut `src` di `index.html`) ketika foto produk studio Naturéa terbaru sudah siap.
