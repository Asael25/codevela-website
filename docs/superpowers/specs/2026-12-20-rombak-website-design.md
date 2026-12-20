# Rombak website Codevela

## Tujuan
Website jadi wajah Codevela dan menarik klien bisnis lebih dulu, tanpa meninggalkan mahasiswa.
Tema: monokrom, elegan, modern classic. Data (harga, kontak, link, proyek, FAQ) tidak diubah.

## Pendekatan hero
1. Layar dari kode (dipilih). "Vela" berarti layar dalam bahasa Latin. Dua layar kapal 3D dari kain
   berisi kode; saat di-scroll membentang jadi jendela website dan layar aplikasi. Paling khas, paling rumit.
2. Tipografi raksasa 2D. Paling ringan, efeknya lebih kecil.
3. Rasi bintang Vela. Dramatis, tapi efek partikel sudah umum.

## Sistem visual
- Hitam, putih, abu netral. Warna hanya dari screenshot portofolio dan ikon teknologi saat disorot.
- Judul Source Serif 4, isi Host Grotesk, mengikuti logo (code sans, vela serif). Mono hanya di kain layar.
- Sudut tajam, garis tipis, satu jenis tombol.

## Urutan
Hero, Portofolio, Layanan, Alur kerja, Kenapa Codevela dan Garansi, Teknologi, Testimoni, FAQ, Kontak.

## Keputusan
- Testimoni placeholder tetap ada di data tetapi tidak ditampilkan. Ulasan fiktif tidak dibuat.
- Angka garansi dan revisi yang berbeda antarbagian dibiarkan.
- Library baru: three. Swiper dilepas karena slider tidak dipakai lagi.

## Selesai kalau
- `npm run lint` dan `npm run build` lolos.
- Tidak ada scroll horizontal di 390, 768, dan 1440 px; tidak ada error di console.
- Hero tetap terbaca tanpa WebGL dan diam saat pengguna mengurangi animasi.
- Semua link, harga, dan kontak sama dengan data awal.
