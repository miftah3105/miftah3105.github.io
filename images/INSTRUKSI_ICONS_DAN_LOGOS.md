# 📁 Struktur Icon & Logo Portfolio

Portfolio Anda sudah 100% BEBAS EMOJI! Semua emoji telah diganti dengan template icon/logo yang siap diisi dengan gambar asli Anda.

## Struktur Folder

```
images/
├── icons/          ← Icon kecil untuk UI elements
└── logos/          ← Logo brand partner
```

---

## 📌 ICONS yang Dibutuhkan (icons folder)

### Home Section Icons
- **trophy.png** - untuk badge "Google Student Ambassador" (18x18px)
- **beauty.png** - untuk badge "Wardah Youth Ambassador" (18x18px)
- **globe.png** - untuk badge "Int'l Competition Winner" (18x18px)

### Floating Cards Icons
- **medal.png** - untuk card "2nd Runner-up" (32x32px)
- **star.png** - untuk card "IPK 3.81" (32x32px)
- **location.png** - untuk card "Padang, Sumbar" (32x32px)

### Theme Toggle Icons
- **sun.png** - untuk icon tema terang (18x18px) - SUDAH ADA SVG
- **moon.png** - untuk icon tema gelap (18x18px) - SUDAH ADA SVG

### Social Media Icons (di section "Media Sosial")
- **email.png** (32x32px)
- **linkedin.png** (32x32px)
- **instagram.png** (32x32px)
- **tiktok.png** (32x32px)

### Reels Placeholder
- **video.png** - untuk placeholder Reels Instagram (48x48px)

### Package Collaboration Icons (di section "Paket Kolaborasi")
- **megaphone.png** - untuk "Endorsement & Promosi" (32x32px)
- **microphone.png** - untuk "MC & Moderator" (32x32px)
- **camera.png** - untuk "Digital Content Creation" (32x32px)

### Terms & Conditions Icons (di section "Syarat & Ketentuan")
- **money.png** - untuk "Pembayaran & Down Payment" (icon di accordion)
- **clipboard.png** - untuk "Pengiriman Brief & Materi"
- **edit.png** - untuk "Revisi Konten"
- **calendar.png** - untuk "Jadwal Penayangan"
- **handshake.png** - untuk "Etika Kolaborasi"

### Footer Icons
- **heart.png** - untuk "dibuat dengan ❤️" di footer (16x16px)

---

## 🏢 LOGOS yang Dibutuhkan (logos folder)

### Brand Partner Logos
- **google.png** - Google logo
- **wardah.png** - Wardah Beauty logo
- **paragon.png** - ParagonCorp logo
- **glowandlovely.png** - Glow & Lovely logo
- **lazismu.png** - Lazismu Sumbar logo
- **bpkh.png** - BPKH Kemaslahatan logo
- **vsga.png** - VSGA Kominfo logo
- **pnp.png** - Politeknik Negeri Padang logo

---

## 💡 Rekomendasi Format & Ukuran

### Format File
- **PNG dengan transparent background** (RECOMMENDED) - cocok untuk icons
- **SVG** - scalable, sempurna untuk logos
- **JPG** - hanya jika tidak ada pilihan lain

### Ukuran Rekomendasi
- Icons kecil: **16x16px, 18x18px, 24x24px** → export 2x untuk @2x retina
- Icons medium: **32x32px, 48x48px** → export 2x untuk @2x retina
- Logos: **minimal 128x128px**, lebih besar lebih baik (tergantung kebutuhan)
- Pastikan transparent background untuk flexibility styling

### Optimasi
- Compress dengan TinyPNG/Squoosh agar website loading cepat
- Gunakan SVG untuk icons jika memungkinkan (file lebih ringan)

---

## 🔗 Sumber Icon Gratis (jika tidak punya)

### Icon Libraries Rekomendasi:
1. **Feather Icons** (feathericons.com) - Simple & elegant
2. **Tabler Icons** (tabler.io) - Professional & modern
3. **Material Icons** (fonts.google.com/icons) - Google's design
4. **Font Awesome** (fontawesome.com) - Comprehensive
5. **Heroicons** (heroicons.com) - Premium free icons

### Cara Menggunakan:
- Download PNG variant → letakkan di folder yang sesuai
- Update path di **script.js** dan **index.html** sesuai nama file Anda
- CSS sudah siap, tidak perlu modifikasi

---

## 📝 Checklist Download Icon

- [ ] Trophy icon
- [ ] Beauty icon
- [ ] Globe icon
- [ ] Medal icon
- [ ] Star icon
- [ ] Location icon
- [ ] Email icon
- [ ] LinkedIn icon
- [ ] Instagram icon
- [ ] TikTok icon
- [ ] Video/Camera icon
- [ ] Megaphone icon
- [ ] Microphone icon
- [ ] Camera icon
- [ ] Money icon
- [ ] Clipboard icon
- [ ] Edit icon
- [ ] Calendar icon
- [ ] Handshake icon
- [ ] Heart icon

---

## 📝 Checklist Download Logo

- [ ] Google logo
- [ ] Wardah Beauty logo
- [ ] ParagonCorp logo
- [ ] Glow & Lovely logo
- [ ] Lazismu Sumbar logo
- [ ] BPKH Kemaslahatan logo
- [ ] VSGA Kominfo logo
- [ ] Politeknik Negeri Padang logo

---

## ⚙️ Jika Ingin Mengganti/Menambah Icon

### Di script.js
Cari bagian yang menggunakan icon dan update path-nya:

```javascript
// Contoh: Social Media Icons
{ icon: './images/icons/email.png', name: 'Email', ... }

// Contoh: Brand Logos
{ name: "Google", logo: "./images/logos/google.png" }

// Contoh: Package Icons
{ icon: "./images/icons/megaphone.png", package: "Endorsement & Promosi", ... }
```

### Di index.html
Cari dan update src attribute:

```html
<!-- Contoh: Badge Icons -->
<img class="badge-icon" src="./images/icons/trophy.png" alt="Trophy" />

<!-- Contoh: Floating Card Icons -->
<img class="card-icon" src="./images/icons/medal.png" alt="Medal" />
```

---

## 🎯 Tips Buat Konsistensi Visual

1. **Gunakan icon pack yang sama** untuk terlihat cohesive
2. **Konsisten dengan stroke width** (semua outline atau semua filled)
3. **Ukuran relatif** - jangan mix 24px dengan 48px tanpa alasan
4. **Color consistency** - icons bisa hitam/putih atau sesuai brand color
5. **Test di light & dark theme** - pastikan visible di kedua tema

---

## 📸 Preview Struktur

```
d:\portofolio-miftah\
├── images/
│   ├── icons/
│   │   ├── trophy.png
│   │   ├── beauty.png
│   │   ├── globe.png
│   │   ├── medal.png
│   │   ├── star.png
│   │   ├── location.png
│   │   ├── email.png
│   │   ├── linkedin.png
│   │   ├── instagram.png
│   │   ├── tiktok.png
│   │   ├── video.png
│   │   ├── megaphone.png
│   │   ├── microphone.png
│   │   ├── camera.png
│   │   ├── money.png
│   │   ├── clipboard.png
│   │   ├── edit.png
│   │   ├── calendar.png
│   │   ├── handshake.png
│   │   └── heart.png
│   └── logos/
│       ├── google.png
│       ├── wardah.png
│       ├── paragon.png
│       ├── glowandlovely.png
│       ├── lazismu.png
│       ├── bpkh.png
│       ├── vsga.png
│       └── pnp.png
├── index.html
├── style.css
├── script.js
└── INSTRUKSI_ICONS_DAN_LOGOS.md (file ini)
```

---

## ✅ Sudah Selesai!

Portfolio Anda 100% **BEBAS EMOJI**! Sekarang tinggal download/buat icon dan logo, letakkan di folder yang tepat, dan portfolio siap sempurna! 🚀

Pertanyaan? Update file ini atau check script.js & index.html untuk melihat struktur path yang digunakan.
