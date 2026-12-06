/* =========================================================
   BLOOME — data & konfigurasi (mudah diganti)
   - Harga di bawah adalah DATA DEMO. Ganti sebelum dipublikasikan.
   - Status "bestSeller" hanya penanda tampilan, bukan data penjualan.
   - Untuk menambah foto asli: taruh file di folder images/ lalu isi
     properti `images` pada produk (mis. images: ["images/mawar-1.jpg"]).
     Produk tanpa foto otomatis menampilkan placeholder
     "Foto produk akan segera diperbarui".
   ========================================================= */

window.BLOOME = {
  config: {
    waNumber: "62895406911414",
    instagram: "bloome.id",
    instagramUrl: "https://www.instagram.com/bloome.id/",
    address: "Griya Alam Sentosa blok CC 17",
    hours: "Senin - Jum'at, 08.00 - 21.00",
    showDemoPriceNote: true,   // false = sembunyikan catatan "harga demo"
    storageKey: "bloome_cart_v1",
    msgGeneral: "Halo Admin BLOOME! Saya tertarik dengan produk buket BLOOME. Boleh minta informasi mengenai katalog, harga, dan cara pemesanannya?",
    msgContact: "Halo BLOOME, saya tertarik dengan produk buket yang tersedia. Boleh minta informasi lebih lanjut?",
    msgCustom: "Halo BLOOME! Saya ingin custom buket sesuai ideku. Boleh dibantu konsultasi konsep, estimasi harga, dan cara pemesanannya?"
  },

  categories: [
    { id: "bunga", en: "BOUQUET FLOWERS", name: "Buket Bunga", gallery: "Flower Collection",
      desc: "Rangkaian bunga cantik untuk menyampaikan perasaan, perhatian, dan apresiasi.",
      long: "Berikan kesan istimewa melalui rangkaian bunga yang indah dan penuh makna.",
      cover: "images/bunga.jpg" },
    { id: "snack", en: "SNACK BOUQUET", name: "Buket Snack", gallery: "Snack Collection",
      desc: "Kombinasi camilan favorit yang dikemas secara kreatif menjadi hadiah unik dan menyenangkan.",
      long: "Pilihan hadiah kreatif dengan kombinasi camilan favorit yang disusun secara menarik.",
      cover: "images/snack.jpg" },
    { id: "uang", en: "MONEY BOUQUET", name: "Buket Uang", gallery: "Money Collection",
      desc: "Hadiah kreatif yang cocok untuk merayakan wisuda, ulang tahun, dan berbagai pencapaian.",
      long: "Hadiah kreatif untuk mengapresiasi pencapaian dan merayakan momen spesial.",
      cover: "images/uang.jpg" },
    { id: "buah", en: "FRUIT BOUQUET", name: "Buket Buah", gallery: "Fruit Collection",
      desc: "Rangkaian buah segar dengan tampilan menarik untuk hadiah yang berbeda dan berkesan.",
      long: "Rangkaian buah segar yang dikemas menarik untuk memberikan hadiah yang berbeda.",
      cover: "images/buah.jpg" }
  ],

  /* Foto asli yang tersedia. Ganti/tambah dengan dokumentasi produk BLOOME. */
  photos: [
    { src: "images/bunga.jpg", cat: "bunga", alt: "Buket bunga mawar dan bunga putih dengan wrapping krem dan pita pink" },
    { src: "images/snack.jpg", cat: "snack", alt: "Buket snack berisi Oreo, Dairy Milk, Pocky dan boneka beruang dengan wrapping pink" },
    { src: "images/uang.jpg",  cat: "uang",  alt: "Buket uang pink dengan mawar dan baby's breath dalam box bulat" },
    { src: "images/buah.jpg",  cat: "buah",  alt: "Buket stroberi segar dengan bunga kecil putih dan wrapping putih" },
    { src: "images/bunga2.jpg", cat: "bunga", alt: "Buket mawar pink dengan wrapping putih dan pita pink" },
    { src: "images/snack2.jpg", cat: "snack", alt: "Buket cokelat batang dengan bunga putih dan wrapping biru muda" },
    { src: "images/buah2.jpg",  cat: "buah",  alt: "Buket buah segar dengan hiasan bunga kecil dan wrapping cokelat krem" }
  ],

  /* Produk (DATA DEMO — harga dalam Rupiah) */
  products: [
    { id: "bunga-soft-blush", keywords: "bunga mawar anniversary pink", slug: "soft-blush-bouquet", cat: "bunga", name: "Soft Blush Bouquet", price: 285000, bestSeller: true,
      images: ["images/bunga.jpg"],
      short: "Rangkaian bunga lembut nuansa pink dan krem dengan pita manis.",
      desc: "Rangkaian bunga bernuansa pink, putih, dan krem dengan wrapping lembut dan pita. Cocok untuk anniversary, ulang tahun, atau ungkapan apresiasi. Kartu ucapan dapat ditambahkan sesuai pesananmu.",
      sizes: ["Medium", "Large"], colors: ["Pink Lembut", "Putih Krem"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "bunga-sunny", keywords: "bunga matahari wisuda", slug: "sunny-sunflower-bouquet", cat: "bunga", name: "Sunny Sunflower Bouquet", price: 195000, bestSeller: false, images: [],
      short: "Buket bunga matahari yang ceria untuk menyemangati harimu.",
      desc: "Buket bunga matahari dengan nuansa ceria, cocok untuk wisuda atau ucapan semangat. Detail bunga mengikuti ketersediaan dan dikonfirmasi admin.",
      sizes: ["Small", "Medium", "Large"], colors: ["Kuning Cerah"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "bunga-rose-anniv", keywords: "mawar bunga anniversary", slug: "rose-anniversary-bouquet", cat: "bunga", name: "Rose Anniversary Bouquet", price: 350000, bestSeller: false, images: ["images/bunga2.jpg"],
      short: "Mawar pink dalam wrapping putih dengan pita manis.",
      desc: "Rangkaian mawar pink dengan wrapping putih berlapis dan pita satin, cocok untuk anniversary atau momen romantis. Jumlah mawar, warna, dan kartu ucapan dapat dikonsultasikan dengan admin.",
      sizes: ["Medium", "Large"], colors: ["Merah", "Pink", "Putih"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },

    { id: "snack-sweet-treat", keywords: "cokelat coklat oreo boneka camilan ulang tahun", slug: "sweet-treat-bear-bouquet", cat: "snack", name: "Sweet Treat Bear Bouquet", price: 245000, bestSeller: true,
      images: ["images/snack.jpg"],
      short: "Cokelat, biskuit, dan boneka beruang dalam wrapping pink.",
      desc: "Kombinasi cokelat, biskuit, dan snack favorit yang disusun bersama boneka kecil serta wrapping pink. Pilihan merek snack dapat dikonsultasikan dengan admin.",
      sizes: ["Medium", "Large"], colors: ["Pink", "Putih"], variants: ["Dengan boneka", "Tanpa boneka", "Dengan balon"] },
    { id: "snack-choco-wafer", keywords: "cokelat coklat wafer camilan", slug: "choco-love-bouquet", cat: "snack", name: "Choco Love Bouquet", price: 165000, bestSeller: false, images: ["images/snack2.jpg"],
      short: "Cokelat batang dengan bunga putih dan wrapping biru muda.",
      desc: "Buket cokelat batang yang dipadukan bunga putih dan wrapping biru muda dengan pita emas. Cocok untuk ulang tahun, anniversary, atau hadiah kecil penuh perhatian. Pilihan merek dan warna wrapping dapat dikonsultasikan dengan admin.",
      sizes: ["Small", "Medium"], colors: ["Pink", "Cokelat"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "snack-graduation", keywords: "snack wisuda camilan", slug: "graduation-snack-bouquet", cat: "snack", name: "Graduation Snack Bouquet", price: 215000, bestSeller: false, images: [],
      short: "Snack kombinasi untuk merayakan kelulusan.",
      desc: "Aneka snack favorit yang disusun menjadi buket wisuda. Tema dan isi dapat disesuaikan melalui custom order.",
      sizes: ["Medium", "Large"], colors: ["Ungu", "Pink"], variants: ["Dengan boneka", "Tanpa boneka"] },

    { id: "uang-blooming", keywords: "uang wisuda ulang tahun bunga", slug: "blooming-money-bouquet", cat: "uang", name: "Blooming Money Bouquet", price: 450000, bestSeller: true,
      images: ["images/uang.jpg"],
      short: "Buket uang dengan mawar dan baby's breath dalam box bulat.",
      desc: "Buket uang yang disusun dengan bunga dalam box bulat. Harga yang tertera adalah biaya rangkaian; nominal uang ditentukan pemesan dan dikonfirmasi bersama admin.",
      sizes: ["Medium", "Large"], colors: ["Pink", "Putih"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "uang-graduation", keywords: "uang wisuda", slug: "graduation-money-bouquet", cat: "uang", name: "Graduation Money Bouquet", price: 380000, bestSeller: false, images: [],
      short: "Hadiah wisuda yang praktis dan berkesan.",
      desc: "Buket uang bertema wisuda. Harga adalah biaya rangkaian; nominal uang ditentukan pemesan dan dikonfirmasi bersama admin.",
      sizes: ["Medium", "Large"], colors: ["Ungu", "Pink"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "uang-boneka", keywords: "uang boneka", slug: "money-bouquet-boneka", cat: "uang", name: "Money Bouquet + Boneka", price: 420000, bestSeller: false, images: [],
      short: "Kombinasi buket uang dan boneka lucu.",
      desc: "Buket uang dengan tambahan boneka. Harga adalah biaya rangkaian; nominal uang ditentukan pemesan dan dikonfirmasi bersama admin.",
      sizes: ["Medium", "Large"], colors: ["Pink", "Putih"], variants: ["Dengan boneka"] },

    { id: "buah-strawberry", keywords: "stroberi buah", slug: "strawberry-dream-bouquet", cat: "buah", name: "Strawberry Dream Bouquet", price: 325000, bestSeller: true,
      images: ["images/buah.jpg"],
      short: "Stroberi segar dengan hiasan bunga kecil putih.",
      desc: "Rangkaian stroberi segar dengan bunga kecil putih dan wrapping putih bersih. Buah segar sebaiknya segera dinikmati; waktu pengiriman dikonfirmasi admin.",
      sizes: ["Medium", "Large"], colors: ["Putih"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "buah-mixed", keywords: "buah campuran segar", slug: "mixed-fruit-bouquet", cat: "buah", name: "Mixed Fruit Bouquet", price: 295000, bestSeller: false, images: ["images/buah2.jpg"],
      short: "Buah segar pilihan dengan hiasan bunga kecil.",
      desc: "Rangkaian buah segar pilihan dengan hiasan bunga kecil, dikemas dengan wrapping cokelat krem dan plastik bening. Jenis buah mengikuti ketersediaan dan dikonfirmasi admin.",
      sizes: ["Medium", "Large"], colors: ["Putih", "Pink"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] },
    { id: "buah-premium", keywords: "buah premium anggur apel jeruk", slug: "premium-fruit-bouquet", cat: "buah", name: "Premium Fruit Bouquet", price: 475000, bestSeller: false, images: [],
      short: "Buah pilihan dengan wrapping premium.",
      desc: "Buket buah pilihan dengan wrapping premium. Jenis buah mengikuti ketersediaan dan dikonfirmasi admin.",
      sizes: ["Large"], colors: ["Putih", "Pink"], variants: ["Dengan kartu ucapan", "Tanpa kartu ucapan"] }
  ],

  /* Testimoni CONTOH (DEMO) — ganti dengan ulasan asli dan izin pelanggan. */
  testimonials: [
    { name: "Nama Pelanggan A", product: "Buket Bunga", rating: 5, text: "Contoh ulasan: buketnya rapi, warnanya lembut, dan penerimanya senang sekali." },
    { name: "Nama Pelanggan B", product: "Buket Snack", rating: 5, text: "Contoh ulasan: isinya lengkap dan kemasannya lucu, cocok untuk kado ulang tahun." },
    { name: "Nama Pelanggan C", product: "Buket Uang", rating: 5, text: "Contoh ulasan: hadiah wisuda yang praktis dan terlihat istimewa." }
  ]
};
