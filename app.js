/* BLOOME — aplikasi toko (vanilla JS, tanpa dependensi) */
(function () {
  "use strict";
  var B = window.BLOOME, C = B.config;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $("#main");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rupiah(n) { return "Rp" + Number(n).toLocaleString("id-ID"); }
  function waLink(msg) { return "https://wa.me/" + C.waNumber + "?text=" + encodeURIComponent(msg); }
  function cat(id) { return B.categories.filter(function (c) { return c.id === id; })[0]; }
  function prod(id) { return B.products.filter(function (p) { return p.id === id; })[0]; }
  function prodBySlug(s) { return B.products.filter(function (p) { return p.slug === s; })[0]; }
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  var PH_SVG = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="36" height="28" rx="5"/><circle cx="17" cy="20" r="3.5"/><path d="M6 33l10-8 8 6 6-5 12 9"/></svg>';
  function placeholder() { return '<div class="ph" role="img" aria-label="Foto produk akan segera diperbarui"><div>' + PH_SVG + 'Foto produk akan segera diperbarui</div></div>'; }
  function pImg(p, i) {
    var src = p.images && p.images[i || 0];
    return src ? '<img src="' + esc(src) + '" alt="' + esc(p.name + " - " + cat(p.cat).name + " BLOOME") + '" loading="lazy" decoding="async">' : placeholder();
  }

  /* ---------- keranjang ---------- */
  var cart = [];
  function loadCart() { try { cart = JSON.parse(localStorage.getItem(C.storageKey)) || []; } catch (e) { cart = []; } }
  function saveCart() { try { localStorage.setItem(C.storageKey, JSON.stringify(cart)); } catch (e) {} updateBadge(); }
  function updateBadge() {
    var n = cart.reduce(function (a, i) { return a + i.qty; }, 0), b = $("#cartCount");
    b.textContent = n; b.hidden = n === 0;
  }
  function lineKey(i) { return [i.id, i.size, i.color, i.variant].join("|"); }
  function addToCart(item) {
    var k = lineKey(item), ex = cart.filter(function (i) { return lineKey(i) === k; })[0];
    if (ex) { ex.qty += item.qty; if (item.note) ex.note = item.note; } else cart.push(item);
    saveCart();
  }
  function cartLines() {
    return cart.map(function (i) { var p = prod(i.id); return p ? { i: i, p: p, sub: p.price * i.qty } : null; }).filter(Boolean);
  }
  function cartTotal() { return cartLines().reduce(function (a, l) { return a + l.sub; }, 0); }
  function optText(i) { return [i.size && "Ukuran: " + i.size, i.color && "Warna: " + i.color, i.variant && "Variasi: " + i.variant].filter(Boolean).join(" · "); }

  /* ---------- komponen ---------- */
  function demoNote() {
    return C.showDemoPriceNote ? '<p class="demo-note">Harga yang tampil adalah harga contoh (demo). Harga final dikonfirmasi admin BLOOME via WhatsApp.</p>' : "";
  }
  function card(p) {
    var c = cat(p.cat);
    return '<article class="p-card reveal">' +
      '<a class="p-img" href="#/produk/' + p.slug + '" aria-label="Lihat detail ' + esc(p.name) + '">' + pImg(p) + (p.bestSeller ? '<span class="tag-bs">Best Seller</span>' : "") + '</a>' +
      '<div class="p-body"><span class="p-cat">' + esc(c.name) + '</span>' +
      '<h3><a href="#/produk/' + p.slug + '">' + esc(p.name) + '</a></h3>' +
      '<p class="p-short">' + esc(p.short) + '</p>' +
      '<p class="p-price">' + rupiah(p.price) + '</p>' +
      '<div class="p-actions"><a class="btn btn-ghost btn-sm" href="#/produk/' + p.slug + '">Lihat Detail</a>' +
      '<button class="btn btn-primary btn-sm" data-action="quick-add" data-id="' + p.id + '">Tambah ke Keranjang</button></div></div></article>';
  }
  var ICON = {
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M3 9h18M12 9c-3 0-5-1-5-3s3-3 5 3c2-6 5-5 5-3s-2 3-5 3z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M3 9l9-4 9 4-9 4-9-4z"/><path d="M7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5"/></svg>',
    cap: '<svg viewBox="0 0 24 24"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9L9.5 8 12 3z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9H4v-9z"/><path d="M10 20v-6h4v6"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14c2.6 0 4.5 1.8 4.5 4.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.9-1L4 20z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11H6.2L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>'
  };
  function ico(name, cls) { return '<div class="ico ' + (cls || "") + '">' + ICON[name] + '</div>'; }
  function testiCards() {
    return B.testimonials.map(function (t) {
      return '<article class="t-card reveal"><span class="t-demo">DEMO</span>' +
        '<div class="stars" aria-label="Rating ' + t.rating + ' dari 5">' + "★".repeat(t.rating) + "☆".repeat(5 - t.rating) + '</div>' +
        '<p>“' + esc(t.text) + '”</p>' +
        '<div class="t-who"><div class="t-av">' + esc(t.name.charAt(0)) + '</div><div><b>' + esc(t.name) + '</b><small>Memesan: ' + esc(t.product) + '</small></div></div></article>';
    }).join("");
  }

  /* ---------- halaman ---------- */
  function viewHome() {
    var best = B.products.filter(function (p) { return p.bestSeller; });
    return '' +
    '<section class="hero"><div class="wrap hero-in">' +
      '<div><p class="hero-tag rise d1">Giliranmu Mekar.</p>' +
      '<h1 class="rise d2">Setiap Momen Punya Cerita, <em>Setiap Cerita</em> Layak Dirayakan.</h1>' +
      '<p class="lead rise d3">Dari bunga yang penuh makna hingga hadiah kreatif yang unik. BLOOME hadir untuk menemani setiap momen spesialmu.</p>' +
      '<div class="hero-cta rise d4"><a class="btn btn-primary" href="#/produk">Jelajahi Koleksi</a>' +
      '<a class="btn btn-ghost" href="' + waLink(C.msgGeneral) + '" target="_blank" rel="noopener">Pesan Sekarang</a></div></div>' +
      '<div class="hero-visual rise d2"><span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span>' +
      '<div class="hero-photo"><img src="images/bunga.jpg" alt="Buket bunga pink dan putih dengan wrapping krem dan pita" fetchpriority="high"></div>' +
      '<div class="hero-chip"><i></i>Buket untuk setiap momen</div></div>' +
    '</div></section>' +

    '<section class="highlight"><div class="wrap reveal"><h2>Hadiah kecil, makna yang besar.</h2>' +
      '<p>Kami percaya setiap hadiah memiliki cerita. Melalui berbagai pilihan buket, BLOOME ingin membantu kamu menyampaikan perhatian, kasih sayang, dan apresiasi kepada orang-orang tersayang.</p></div></section>' +

    '<section class="section"><div class="wrap"><div class="sec-head center reveal"><span class="eyebrow">Kategori</span><h2>Temukan Buket Favoritmu</h2>' +
      '<p class="lead">Berbagai pilihan buket dengan konsep menarik untuk menemani setiap momen spesial.</p></div>' +
      '<div class="cat-grid">' + B.categories.map(function (c) {
        return '<a class="cat-card reveal" href="#/produk?kategori=' + c.id + '"><img src="' + c.cover + '" alt="' + esc(c.name + " BLOOME") + '" loading="lazy">' +
          '<div class="cat-body"><small>' + c.en + '</small><h3>' + c.name + '</h3><p>' + esc(c.desc) + '</p><span class="btn btn-light">Lihat Koleksi</span></div></a>';
      }).join("") + '</div></div></section>' +

    '<section class="section alt"><div class="wrap"><div class="sec-head center reveal"><span class="eyebrow">Produk Unggulan</span><h2>Pilihan Favorit dari BLOOME</h2>' + demoNote() + '</div>' +
      '<div class="grid">' + best.map(card).join("") + '</div></div></section>' +

    '<section class="section"><div class="wrap"><div class="sec-head center reveal"><h2>Kenapa Harus BLOOME?</h2></div><div class="feat-grid">' +
      [["spark", "c-pink", "Creative Design", "Setiap buket memiliki konsep desain menarik dan memperhatikan detail."],
       ["grid", "c-peach", "Banyak Pilihan", "Tersedia empat kategori buket sesuai kebutuhan dan selera pelanggan."],
       ["pen", "c-lemon", "Custom Order", "Pelanggan dapat mengajukan permintaan desain dan konsep buket."],
       ["gift", "c-violet", "Special Moments", "Cocok untuk berbagai momen, mulai dari ulang tahun, wisuda, anniversary, hingga hadiah apresiasi."]]
      .map(function (f) { return '<div class="feat reveal">' + ico(f[0], f[1]) + '<h3>' + f[2] + '</h3><p>' + f[3] + '</p></div>'; }).join("") +
    '</div></div></section>' +

    '<section class="section" style="padding-top:0"><div class="wrap"><div class="banner reveal">' +
      '<div class="banner-txt"><span class="eyebrow" style="color:var(--pink)">Custom Order</span><h2>Your Idea, Our Creation.</h2>' +
      '<p>Punya ide hadiah sendiri? Ceritakan konsep buket impianmu kepada BLOOME. Kami siap membantu mewujudkan hadiah yang lebih personal.</p>' +
      '<a class="btn btn-light" href="' + waLink(C.msgCustom) + '" target="_blank" rel="noopener">Custom Buket Sekarang</a></div>' +
      '<div class="banner-img"><img src="images/uang.jpg" alt="Buket uang custom dengan bunga mawar dan baby\'s breath dalam box bulat" loading="lazy"></div>' +
    '</div></div></section>' +

    '<section class="section alt"><div class="wrap"><div class="sec-head center reveal"><span class="eyebrow">Testimoni</span><h2>Stories from Our Customers</h2>' +
      '<p class="lead">Setiap hadiah memiliki cerita. Kami senang menjadi bagian dari momen berharga pelanggan.</p></div>' +
      '<div class="t-grid">' + testiCards() + '</div><p class="center demo-note" style="display:block;text-align:center;margin-top:20px">Contoh testimoni (DEMO). Akan diganti dengan ulasan asli pelanggan.</p></div></section>';
  }

  /* katalog */
  var filt = { kategori: "semua", q: "", harga: "semua", urut: "default" };
  var PRICE = {
    semua: [0, Infinity], "0-200": [0, 200000], "200-300": [200000, 300000], "300-400": [300000, 400000], "400+": [400000, Infinity]
  };
  function parseQuery(s) {
    var o = {}; (s || "").split("&").forEach(function (kv) { if (!kv) return; var a = kv.split("="); o[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || "").replace(/\+/g, " ")); });
    return o;
  }
  function filteredProducts() {
    var r = PRICE[filt.harga] || PRICE.semua, q = filt.q.trim().toLowerCase();
    var list = B.products.filter(function (p) {
      return (filt.kategori === "semua" || p.cat === filt.kategori) && p.price >= r[0] && p.price < r[1] &&
        (!q || (p.name + " " + p.short + " " + cat(p.cat).name + " " + (p.keywords || "")).toLowerCase().indexOf(q) > -1);
    });
    if (filt.urut === "asc") list.sort(function (a, b) { return a.price - b.price; });
    if (filt.urut === "desc") list.sort(function (a, b) { return b.price - a.price; });
    return list;
  }
  function catalogResults() {
    var list = filteredProducts();
    var intro = filt.kategori !== "semua" ? '<div class="cat-intro"><b>' + cat(filt.kategori).name + '.</b> ' + esc(cat(filt.kategori).long) + '</div>' : "";
    var body = list.length ? '<div class="grid">' + list.map(card).join("") + '</div>' :
      '<div class="empty"><h3>Produk tidak ditemukan</h3><p>Coba kata kunci lain atau atur ulang filter.</p><button class="btn btn-primary" data-action="reset-filter">Atur Ulang Filter</button></div>';
    return intro + '<p class="count">' + list.length + ' produk ditampilkan</p>' + body;
  }
  function viewCatalog(q) {
    filt = { kategori: (q.kategori && cat(q.kategori)) ? q.kategori : "semua", q: q.q || "", harga: "semua", urut: "default" };
    return '<section class="page-head"><div class="wrap"><span class="eyebrow">Katalog</span><h1>Explore Our Collection</h1>' +
      '<p class="lead">Temukan berbagai pilihan buket yang dirancang untuk membuat setiap momen lebih berkesan.</p>' + demoNote() + '</div></section>' +
      '<section class="section" style="padding-top:8px"><div class="wrap">' +
      '<div class="cat-tabs" role="tablist" aria-label="Filter kategori">' +
      ['semua'].concat(B.categories.map(function (c) { return c.id; })).map(function (id) {
        return '<button class="chip' + (filt.kategori === id ? " on" : "") + '" data-action="set-cat" data-id="' + id + '">' + (id === "semua" ? "Semua" : cat(id).name) + '</button>';
      }).join("") + '</div>' +
      '<div class="toolbar"><input type="search" id="fq" placeholder="Cari nama produk…" value="' + esc(filt.q) + '" aria-label="Cari nama produk">' +
      '<select id="fh" aria-label="Filter harga">' +
      [["semua", "Semua harga"], ["0-200", "Di bawah Rp200.000"], ["200-300", "Rp200.000 – Rp299.999"], ["300-400", "Rp300.000 – Rp399.999"], ["400+", "Rp400.000 ke atas"]]
        .map(function (o) { return '<option value="' + o[0] + '"' + (filt.harga === o[0] ? " selected" : "") + '>' + o[1] + '</option>'; }).join("") + '</select>' +
      '<select id="fs" aria-label="Urutkan">' +
      [["default", "Urutan bawaan"], ["asc", "Harga terendah"], ["desc", "Harga tertinggi"]]
        .map(function (o) { return '<option value="' + o[0] + '"' + (filt.urut === o[0] ? " selected" : "") + '>' + o[1] + '</option>'; }).join("") + '</select></div>' +
      '<div id="results">' + catalogResults() + '</div></div></section>';
  }
  function refreshCatalog() {
    $("#results").innerHTML = catalogResults();
    $$(".chip").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-id") === filt.kategori); });
    observe();
  }

  /* detail */
  var sel = {};
  function viewDetail(p) {
    var c = cat(p.cat);
    sel = { id: p.id, size: (p.sizes || [])[0] || "", color: (p.colors || [])[0] || "", variant: (p.variants || [])[0] || "", qty: 1, img: 0 };
    function pills(label, key, arr) {
      if (!arr || !arr.length) return "";
      return '<div class="opt"><span class="lbl">' + label + '</span><div class="pills" data-group="' + key + '">' +
        arr.map(function (v, i) { return '<button type="button" class="pill' + (i === 0 ? " on" : "") + '" data-action="pick" data-key="' + key + '" data-val="' + esc(v) + '">' + esc(v) + '</button>'; }).join("") + '</div></div>';
    }
    var thumbs = (p.images || []).map(function (s, i) {
      return '<button class="d-thumb' + (i === 0 ? " on" : "") + '" data-action="thumb" data-i="' + i + '" aria-label="Foto ' + (i + 1) + '"><img src="' + esc(s) + '" alt=""></button>';
    }).join("") + '<div class="d-thumb ph-t">Foto lain segera</div>';
    var related = B.products.filter(function (x) { return x.cat === p.cat && x.id !== p.id; });
    return '<section class="section" style="padding-top:28px"><div class="wrap">' +
      '<p class="crumb"><a href="#/">Beranda</a> / <a href="#/produk">Produk</a> / <a href="#/produk?kategori=' + c.id + '">' + c.name + '</a> / ' + esc(p.name) + '</p>' +
      '<div class="detail"><div><div class="d-main" id="dMain">' + pImg(p) + '</div><div class="d-thumbs">' + thumbs + '</div></div>' +
      '<div class="d-info"><span class="p-cat">' + esc(c.name) + '</span>' + (p.bestSeller ? ' <span class="tag-bs" style="position:static;display:inline-block;margin-left:6px">Best Seller</span>' : "") +
      '<h1>' + esc(p.name) + '</h1><p class="d-price">' + rupiah(p.price) + '</p><p>' + esc(p.desc) + '</p>' + demoNote() +
      pills("Ukuran", "size", p.sizes) + pills("Warna", "color", p.colors) + pills("Variasi", "variant", p.variants) +
      '<div class="opt"><label for="dNote">Catatan pelanggan</label><textarea id="dNote" placeholder="Mis. warna wrapping, isi snack, nominal uang, atau tulisan kartu ucapan"></textarea></div>' +
      '<div class="opt"><span class="lbl">Jumlah</span><div class="qty"><button type="button" data-action="dq" data-d="-1" aria-label="Kurangi">−</button><span id="dQty">1</span><button type="button" data-action="dq" data-d="1" aria-label="Tambah">+</button></div></div>' +
      '<div class="d-cta"><button class="btn btn-primary" data-action="detail-add">Tambah ke Keranjang</button>' +
      '<a class="btn btn-wa" id="dWa" href="#" target="_blank" rel="noopener">Pesan via WhatsApp</a></div>' +
      '<div class="info-list"><div><b>Estimasi pengerjaan</b><span>Dikonfirmasi admin saat pemesanan, sesuai tingkat kerumitan dan tanggal yang kamu minta.</span></div>' +
      '<div><b>Ketersediaan</b><span>Ketersediaan bahan dan jadwal dicek oleh admin melalui WhatsApp.</span></div>' +
      '<div><b>Ketentuan custom</b><span>Warna, isi, dan konsep dapat didiskusikan dengan admin sebelum pesanan diproses.</span></div>' +
      '<div><b>Informasi pengiriman</b><span>Metode dan biaya pengiriman dikonfirmasi admin setelah alamat dan tanggal diterima.</span></div></div>' +
      '</div></div>' +
      (related.length ? '<div class="sec-head" style="margin-top:64px"><h2>Pilihan Lain di ' + c.name + '</h2></div><div class="grid">' + related.map(card).join("") + '</div>' : "") +
      '</div></section>';
  }
  function detailMsg(p) {
    var n = ($("#dNote") || {}).value || "";
    return "Halo Admin BLOOME! Saya ingin memesan:\n\n" +
      "Produk: " + p.name + "\nKategori: " + cat(p.cat).name + "\n" +
      (sel.size ? "Ukuran: " + sel.size + "\n" : "") + (sel.color ? "Warna: " + sel.color + "\n" : "") + (sel.variant ? "Variasi: " + sel.variant + "\n" : "") +
      "Jumlah: " + sel.qty + "\nHarga satuan: " + rupiah(p.price) + "\nTotal: " + rupiah(p.price * sel.qty) +
      (n.trim() ? "\nCatatan: " + n.trim() : "") + "\n\nBoleh dibantu cek ketersediaan dan konfirmasi harganya? Terima kasih.";
  }
  function syncDetailWa() { var p = prod(sel.id), a = $("#dWa"); if (p && a) a.href = waLink(detailMsg(p)); }

  /* galeri */
  var gFilter = "semua", gList = [], gIdx = 0;
  function galleryItems() { return B.photos.filter(function (p) { return gFilter === "semua" || p.cat === gFilter; }); }
  function galleryGrid() {
    gList = galleryItems();
    var items = gList.map(function (p, i) {
      return '<button class="m-item reveal" data-action="lb" data-i="' + i + '" aria-label="Perbesar foto ' + esc(cat(p.cat).gallery) + '"><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy"><span class="m-cap">' + cat(p.cat).gallery + '</span></button>';
    }).join("");
    var cats = gFilter === "semua" ? B.categories : [cat(gFilter)];
    var ph = cats.map(function (c) { return '<div class="m-ph" style="min-height:' + (gFilter === "semua" ? 150 : 220) + 'px"><div>' + PH_SVG + '<b>' + c.gallery + '</b><br>Foto produk akan segera diperbarui</div></div>'; }).join("");
    return '<div class="masonry">' + items + ph + '</div>';
  }
  function viewGallery() {
    return '<section class="page-head"><div class="wrap center"><span class="eyebrow">Galeri</span><h1>Blooming Moments</h1><p class="lead">Setiap buket memiliki keunikan dan cerita tersendiri.</p></div></section>' +
      '<section class="section" style="padding-top:8px"><div class="wrap"><div class="cat-tabs" style="justify-content:center">' +
      [["semua", "Semua"]].concat(B.categories.map(function (c) { return [c.id, c.gallery]; })).map(function (o) {
        return '<button class="chip' + (gFilter === o[0] ? " on" : "") + '" data-action="g-filter" data-id="' + o[0] + '">' + o[1] + '</button>';
      }).join("") + '</div><div id="gGrid">' + galleryGrid() + '</div></div></section>';
  }
  function openLb(i) {
    gIdx = (i + gList.length) % gList.length; var p = gList[gIdx];
    $("#lbImg").src = p.src; $("#lbImg").alt = p.alt; $("#lbCap").textContent = cat(p.cat).gallery + " · " + (gIdx + 1) + "/" + gList.length;
    $("#lightbox").hidden = false; document.body.style.overflow = "hidden";
    var multi = gList.length > 1; $("#lbPrev").hidden = !multi; $("#lbNext").hidden = !multi;
  }
  function closeLb() { $("#lightbox").hidden = true; document.body.style.overflow = ""; }

  /* tentang */
  function viewAbout() {
    return '<section class="page-head"><div class="wrap"><span class="eyebrow">Tentang Kami</span><h1>Hello, We\'re BLOOME!</h1></div></section>' +
      '<section class="section" style="padding-top:8px"><div class="wrap about-grid"><div class="reveal"><h2>Setiap Orang Memiliki Waktunya untuk Mekar.</h2>' +
      '<p>BLOOME hadir sebagai brand buket kreatif yang ingin menjadi bagian dari setiap momen berharga. Kami percaya bahwa setiap orang memiliki cerita, pencapaian, dan perjalanan yang layak dirayakan.</p>' +
      '<p>Melalui berbagai pilihan buket bunga, snack, uang, dan buah, BLOOME ingin membantu pelanggan menyampaikan perhatian dan apresiasi melalui hadiah yang lebih personal.</p>' +
      '<p>Bagi kami, buket bukan hanya sebuah hadiah. Buket juga menjadi cara sederhana untuk menunjukkan bahwa seseorang berarti.</p></div>' +
      '<div class="about-photo reveal"><img src="images/snack.jpg" alt="Buket snack pink dengan boneka beruang dan balon hati" loading="lazy"></div></div></section>' +
      '<section class="section alt"><div class="wrap center reveal"><span class="eyebrow">Arti Nama</span>' +
      '<div class="name-box"><b class="c-pink">Bloom</b><i>+</i><b class="c-lemon">Me</b></div><h2 style="margin-bottom:14px">= BLOOME</h2>' +
      '<p class="lead">BLOOME merupakan gabungan kata Bloom dan Me. Bloom berarti mekar, sedangkan Me berarti aku atau diri sendiri. Maknanya, setiap individu memiliki waktunya sendiri untuk berkembang dan mendapatkan apresiasi.</p></div></section>' +
      '<section class="section"><div class="wrap"><div class="tagline-box reveal"><span class="eyebrow">Tagline</span><h2>Giliranmu Mekar.</h2>' +
      '<p class="lead" style="margin-top:12px">Tagline ini menjadi ajakan untuk setiap orang agar berani merayakan pencapaian dan momen spesial dalam hidupnya.</p></div></div></section>' +
      '<section class="section alt"><div class="wrap"><div class="sec-head center reveal"><h2>Made for Every Special Moment</h2><p class="lead">BLOOME hadir untuk berbagai kebutuhan hadiah, dari teman sekolah hingga keluarga tersayang.</p></div><div class="aud-grid">' +
      [["book", "c-pink", "Students", "Hadiah untuk teman sekolah dan sahabat."], ["cap", "c-peach", "College Students", "Buket untuk wisuda dan pencapaian akademik."],
       ["heart", "c-lemon", "Couples", "Hadiah untuk pasangan dan anniversary."], ["home", "c-violet", "Families", "Hadiah untuk keluarga dan orang tersayang."],
       ["users", "c-pink", "Everyone", "Siapa saja yang ingin memberikan apresiasi melalui hadiah."]]
        .map(function (a) { return '<div class="aud reveal">' + ico(a[0], a[1]) + '<h3>' + a[2] + '</h3><p>' + a[3] + '</p></div>'; }).join("") + '</div></div></section>' +
      '<section class="section"><div class="wrap"><div class="sec-head center reveal"><h2>Stories from Our Customers</h2><p class="lead">Setiap hadiah memiliki cerita. Kami senang menjadi bagian dari momen berharga pelanggan.</p></div>' +
      '<div class="t-grid">' + testiCards() + '</div><p class="demo-note" style="display:block;text-align:center;margin-top:20px">Contoh testimoni (DEMO). Akan diganti dengan ulasan asli pelanggan.</p></div></section>';
  }

  /* kontak */
  function viewContact() {
    return '<section class="page-head"><div class="wrap center"><span class="eyebrow">Kontak</span><h1>Let\'s Make Your Moment Special!</h1>' +
      '<p class="lead">Ada rencana memberikan hadiah spesial? Hubungi tim BLOOME untuk konsultasi produk, informasi harga, dan pemesanan.</p></div></section>' +
      '<section class="section" style="padding-top:8px"><div class="wrap"><div class="contact-grid">' +
      '<div class="c-card c-person reveal"><div class="avatar"><svg viewBox="0 0 24 24" fill="none" stroke="#392447" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.7"/><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"/></svg></div>' +
      '<div><span class="eyebrow" style="color:var(--lemon);margin-bottom:4px">Contact Person</span><h3>Admin BLOOME</h3><p><b>Customer Service</b></p>' +
      '<p>Tim BLOOME siap membantu kamu menemukan pilihan buket yang sesuai dengan kebutuhan dan momen spesialmu.</p></div></div>' +
      '<div class="c-card reveal">' + ico("wa", "c-pink") + '<h3>WhatsApp</h3><p>0895406911414</p><a class="btn btn-wa" href="' + waLink(C.msgContact) + '" target="_blank" rel="noopener">Hubungi Kami</a></div>' +
      '<div class="c-card reveal">' + ico("ig", "c-peach") + '<h3>Instagram</h3><p>@' + C.instagram + '</p><a class="btn btn-primary" href="' + C.instagramUrl + '" target="_blank" rel="noopener">Follow Instagram</a></div>' +
      '<div class="c-card reveal">' + ico("pin", "c-lemon") + '<h3>Lokasi</h3><p>' + esc(C.address) + '</p><p>Melayani pemesanan secara online.</p></div>' +
      '<div class="c-card reveal">' + ico("clock", "c-violet") + '<h3>Jam Operasional</h3><p>Senin - Jum\'at</p><p>08.00 - 21.00</p></div>' +
      '</div><div class="cta-band reveal"><h2>Your Special Gift Starts Here.</h2><a class="btn btn-primary" href="' + waLink(C.msgContact) + '" target="_blank" rel="noopener">Pesan Sekarang via WhatsApp</a></div></div></section>';
  }

  /* keranjang */
  function viewCart() {
    var lines = cartLines();
    if (!lines.length) {
      return '<section class="page-head"><div class="wrap"><h1>Keranjang Belanja</h1></div></section><section class="section" style="padding-top:8px"><div class="wrap">' +
        '<div class="empty">' + ico("bag", "c-pink").replace('class="ico', 'style="margin-inline:auto" class="ico') + '<h3>Keranjangmu masih kosong</h3><p>Yuk, pilih buket favoritmu dulu.</p><a class="btn btn-primary" href="#/produk">Jelajahi Koleksi</a></div></div></section>';
    }
    return '<section class="page-head"><div class="wrap"><h1>Keranjang Belanja</h1></div></section><section class="section" style="padding-top:8px"><div class="wrap cart-wrap"><div>' +
      lines.map(function (l) {
        var k = esc(lineKey(l.i));
        return '<div class="cart-item"><div class="ci-img">' + pImg(l.p) + '</div><div class="ci-info"><h3>' + esc(l.p.name) + '</h3><small>' + esc(cat(l.p.cat).name) + '</small><small>' + esc(optText(l.i)) + '</small>' +
          (l.i.note ? '<small>Catatan: ' + esc(l.i.note) + '</small>' : "") + '<small>Harga satuan: ' + rupiah(l.p.price) + '</small></div>' +
          '<div class="ci-right"><div class="qty"><button data-action="cq" data-k="' + k + '" data-d="-1" aria-label="Kurangi">−</button><span>' + l.i.qty + '</span><button data-action="cq" data-k="' + k + '" data-d="1" aria-label="Tambah">+</button></div>' +
          '<b>' + rupiah(l.sub) + '</b><button class="rm" data-action="rm" data-k="' + k + '">Hapus</button></div></div>';
      }).join("") + '</div>' +
      '<aside class="summary"><h3>Ringkasan</h3><div class="row"><span>Subtotal</span><span>' + rupiah(cartTotal()) + '</span></div><div class="row"><span>Biaya pengiriman</span><span>Dikonfirmasi admin</span></div>' +
      '<div class="row total"><span>Total</span><span>' + rupiah(cartTotal()) + '</span></div>' +
      '<a class="btn btn-primary btn-block" style="margin-top:14px" href="#/checkout">Lanjut ke Checkout</a><a class="btn btn-soft btn-block" style="margin-top:10px" href="#/produk">Lanjut Belanja</a>' +
      '<p class="note">Harga demo dan biaya kirim akan dikonfirmasi admin BLOOME.</p></aside></div></section>';
  }

  /* checkout */
  var order = null;
  function today() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function fmtDate(s) { try { return new Date(s + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch (e) { return s; } }
  var SHIP = ["Kurir online (ongkir dikonfirmasi admin)", "Diantar admin / kurir toko (dikonfirmasi admin)", "Ambil sendiri (lokasi dikonfirmasi admin)"];
  function orderSummaryHtml() {
    var lines = cartLines();
    return '<h3>Ringkasan Pesanan</h3>' + lines.map(function (l) {
      return '<div class="sum-item"><span><b>' + esc(l.p.name) + '</b><br>' + esc(optText(l.i)) + '<br>' + l.i.qty + ' × ' + rupiah(l.p.price) + '</span><span>' + rupiah(l.sub) + '</span></div>';
    }).join("") + '<div class="row"><span>Subtotal</span><span>' + rupiah(cartTotal()) + '</span></div><div class="row"><span>Biaya tambahan / ongkir</span><span>Dikonfirmasi admin</span></div>' +
      '<div class="row total"><span>Total pembayaran</span><span>' + rupiah(cartTotal()) + '</span></div>';
  }
  function viewCheckout() {
    if (!cartLines().length) return viewCart();
    var o = order || {};
    function f(id, label, type, extra, full) {
      return '<div class="field' + (full ? " full" : "") + '" data-f="' + id + '"><label for="o_' + id + '">' + label + '</label>' + extra + '<span class="err"></span></div>';
    }
    function inp(id, type, ph, req) { return '<input id="o_' + id + '" name="' + id + '" type="' + type + '" placeholder="' + ph + '" value="' + esc(o[id] || "") + '"' + (req ? " required" : "") + '>'; }
    return '<section class="page-head"><div class="wrap"><h1>Checkout</h1><p class="lead">Isi data pemesanan. Pesanan akan dikirim ke admin lewat WhatsApp untuk dikonfirmasi.</p></div></section>' +
      '<section class="section" style="padding-top:8px"><div class="wrap cart-wrap"><div id="coMain">' + checkoutFormHtml(f, inp, o) + '</div>' +
      '<aside class="summary" id="coSum">' + orderSummaryHtml() + '</aside></div></section>';
  }
  function checkoutFormHtml(f, inp, o) {
    return '<form id="coForm" novalidate><div class="form-grid">' +
      f("buyer", "Nama pembeli", "text", inp("buyer", "text", "Nama lengkap", 1)) +
      f("wa", "Nomor WhatsApp", "tel", inp("wa", "tel", "08xxxxxxxxxx", 1)) +
      f("receiver", "Nama penerima", "text", inp("receiver", "text", "Nama penerima buket", 1)) +
      f("date", "Tanggal pengiriman", "date", '<input id="o_date" name="date" type="date" min="' + today() + '" value="' + esc(o.date || "") + '" required>') +
      f("address", "Alamat pengiriman", "text", '<textarea id="o_address" name="address" placeholder="Alamat lengkap penerima" required>' + esc(o.address || "") + '</textarea>', true) +
      f("ship", "Metode pengiriman", "select", '<select id="o_ship" name="ship">' + SHIP.map(function (s) { return '<option' + (o.ship === s ? " selected" : "") + '>' + s + '</option>'; }).join("") + '</select>', true) +
      f("card", "Pesan kartu ucapan", "text", '<textarea id="o_card" name="card" placeholder="Tulisan untuk kartu ucapan (opsional)">' + esc(o.card || "") + '</textarea>', true) +
      f("note", "Catatan tambahan", "text", '<textarea id="o_note" name="note" placeholder="Permintaan khusus (opsional)">' + esc(o.note || "") + '</textarea>', true) +
      '</div><button class="btn btn-primary" type="submit" style="margin-top:18px">Buat Ringkasan Pesanan</button></form>';
  }
  function validateCheckout(form) {
    var ok = true, data = {};
    ["buyer", "wa", "receiver", "date", "address", "ship", "card", "note"].forEach(function (k) { data[k] = (form.elements[k].value || "").trim(); });
    function bad(k, m) { var w = $('[data-f="' + k + '"]', form); w.classList.add("bad"); $(".err", w).textContent = m; ok = false; }
    $$(".field", form).forEach(function (w) { w.classList.remove("bad"); $(".err", w).textContent = ""; });
    if (data.buyer.length < 2) bad("buyer", "Nama pembeli wajib diisi.");
    if (!/^(\+?62|0)8[0-9]{7,12}$/.test(data.wa.replace(/[\s-]/g, ""))) bad("wa", "Masukkan nomor WhatsApp yang valid, mis. 0812xxxxxxx.");
    if (data.receiver.length < 2) bad("receiver", "Nama penerima wajib diisi.");
    if (!data.date) bad("date", "Pilih tanggal pengiriman."); else if (data.date < today()) bad("date", "Tanggal tidak boleh sebelum hari ini.");
    if (data.address.length < 8) bad("address", "Alamat pengiriman wajib diisi lengkap.");
    return ok ? data : null;
  }
  function orderMsg(o) {
    var lines = cartLines(), n = 0;
    var items = lines.map(function (l) {
      n++; return n + ". " + l.p.name + " (" + cat(l.p.cat).name + ")\n   " + (optText(l.i) ? optText(l.i) + "\n   " : "") +
        (l.i.note ? "Catatan: " + l.i.note + "\n   " : "") + l.i.qty + " x " + rupiah(l.p.price) + " = " + rupiah(l.sub);
    }).join("\n");
    return "Halo Admin BLOOME! Saya ingin memesan:\n\n*DATA PEMESAN*\nNama pembeli: " + o.buyer + "\nWhatsApp: " + o.wa +
      "\n\n*DATA PENERIMA*\nNama penerima: " + o.receiver + "\nAlamat: " + o.address + "\nTanggal pengiriman: " + fmtDate(o.date) + "\nMetode pengiriman: " + o.ship +
      "\n\n*PESANAN*\n" + items + "\n\nSubtotal: " + rupiah(cartTotal()) + "\nOngkir/biaya tambahan: dikonfirmasi admin\n*Total produk: " + rupiah(cartTotal()) + "*" +
      "\n\nKartu ucapan: " + (o.card || "-") + "\nCatatan tambahan: " + (o.note || "-") +
      "\n\nMohon konfirmasi ketersediaan, total akhir, dan cara pembayarannya. Terima kasih!";
  }
  function reviewHtml(o) {
    return '<div class="summary" style="position:static"><h3>Periksa Data Pesanan</h3>' +
      [["Pembeli", o.buyer], ["WhatsApp", o.wa], ["Penerima", o.receiver], ["Alamat", o.address], ["Tanggal kirim", fmtDate(o.date)], ["Pengiriman", o.ship], ["Kartu ucapan", o.card || "-"], ["Catatan", o.note || "-"]]
        .map(function (r) { return '<div class="row"><span>' + r[0] + '</span><span>' + esc(r[1]) + '</span></div>'; }).join("") +
      '<div class="d-cta"><button class="btn btn-soft" data-action="co-edit">Ubah Data</button><a class="btn btn-wa" id="coSend" data-action="co-send" href="' + waLink(orderMsg(o)) + '" target="_blank" rel="noopener">Kirim Pesanan ke WhatsApp</a></div>' +
      '<p class="notice">Pesananmu <b>belum</b> terkonfirmasi atau terbayar. Setelah WhatsApp terbuka, kirim pesan tersebut dan tunggu konfirmasi, total akhir, serta instruksi pembayaran dari admin BLOOME.</p></div>';
  }

  function view404() {
    return '<section class="section"><div class="wrap"><div class="empty"><h3>Halaman tidak ditemukan</h3><p>Halaman yang kamu cari tidak tersedia.</p><a class="btn btn-primary" href="#/">Kembali ke Beranda</a></div></div></section>';
  }

  /* ---------- router ---------- */
  var TITLES = { home: "BLOOME | Buket Bunga, Snack, Uang & Buah" };
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    var parts = h.split("?"), path = parts[0].replace(/\/+$/, "") || "/", q = parseQuery(parts[1]);
    var seg = path.split("/").filter(Boolean), r = seg[0] || "home", html = "", title = "BLOOME", nav = r;
    closeLb();
    if (r === "home") { html = viewHome(); title = TITLES.home; }
    else if (r === "produk" && seg[1]) { var p = prodBySlug(seg[1]); if (p) { html = viewDetail(p); title = p.name + " | BLOOME"; } else { html = view404(); title = "Tidak ditemukan | BLOOME"; } }
    else if (r === "produk") { html = viewCatalog(q); title = "Produk | BLOOME"; }
    else if (r === "galeri") { html = viewGallery(); title = "Galeri Blooming Moments | BLOOME"; }
    else if (r === "tentang") { html = viewAbout(); title = "Tentang Kami | BLOOME"; }
    else if (r === "testimoni") { location.replace("#/tentang"); return; }
    else if (r === "kontak") { html = viewContact(); title = "Kontak | BLOOME"; }
    else if (r === "keranjang") { html = viewCart(); title = "Keranjang | BLOOME"; nav = ""; }
    else if (r === "checkout") { html = viewCheckout(); title = "Checkout | BLOOME"; nav = ""; }
    else { html = view404(); title = "Tidak ditemukan | BLOOME"; nav = ""; }
    main.innerHTML = html; document.title = title;
    $$("#nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-route") === (nav === "home" ? "home" : nav)); });
    $("#nav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0); main.focus({ preventScroll: true });
    if (seg[0] === "produk" && seg[1]) syncDetailWa();
    observe();
  }
  var io;
  function observe() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- event ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-action]"); if (!t) return;
    var a = t.getAttribute("data-action");
    if (a === "quick-add") {
      var p = prod(t.getAttribute("data-id"));
      addToCart({ id: p.id, size: (p.sizes || [])[0] || "", color: (p.colors || [])[0] || "", variant: (p.variants || [])[0] || "", qty: 1, note: "" });
      toast(p.name + " ditambahkan ke keranjang");
    } else if (a === "set-cat") { filt.kategori = t.getAttribute("data-id"); refreshCatalog(); }
    else if (a === "reset-filter") { if (location.hash === "#/produk") route(); else location.hash = "#/produk"; }
    else if (a === "pick") {
      var k = t.getAttribute("data-key"); sel[k] = t.getAttribute("data-val");
      $$('[data-group="' + k + '"] .pill').forEach(function (b) { b.classList.toggle("on", b === t); }); syncDetailWa();
    } else if (a === "thumb") {
      var p2 = prod(sel.id), i = +t.getAttribute("data-i"); sel.img = i; $("#dMain").innerHTML = pImg(p2, i);
      $$(".d-thumb").forEach(function (b) { b.classList.toggle("on", b === t); });
    } else if (a === "dq") { sel.qty = Math.max(1, Math.min(99, sel.qty + (+t.getAttribute("data-d")))); $("#dQty").textContent = sel.qty; syncDetailWa(); }
    else if (a === "detail-add") {
      var pp = prod(sel.id); addToCart({ id: pp.id, size: sel.size, color: sel.color, variant: sel.variant, qty: sel.qty, note: ($("#dNote").value || "").trim() });
      toast(pp.name + " ditambahkan ke keranjang");
    } else if (a === "cq") {
      var key = t.getAttribute("data-k"), it = cart.filter(function (i) { return lineKey(i) === key; })[0];
      if (it) { it.qty = Math.max(1, Math.min(99, it.qty + (+t.getAttribute("data-d")))); saveCart(); main.innerHTML = viewCart(); }
    } else if (a === "rm") {
      var k2 = t.getAttribute("data-k"); cart = cart.filter(function (i) { return lineKey(i) !== k2; }); saveCart(); main.innerHTML = viewCart(); toast("Produk dihapus dari keranjang");
    } else if (a === "g-filter") { gFilter = t.getAttribute("data-id"); $("#gGrid").innerHTML = galleryGrid(); $$(".chip").forEach(function (c) { c.classList.toggle("on", c === t); }); observe(); }
    else if (a === "lb") { openLb(+t.getAttribute("data-i")); }
    else if (a === "co-edit") { $("#coMain").innerHTML = checkoutFormHtml(function (id, label, type, extra, full) { return '<div class="field' + (full ? " full" : "") + '" data-f="' + id + '"><label for="o_' + id + '">' + label + '</label>' + extra + '<span class="err"></span></div>'; }, function (id, type, ph, req) { return '<input id="o_' + id + '" name="' + id + '" type="' + type + '" placeholder="' + ph + '" value="' + esc((order || {})[id] || "") + '"' + (req ? " required" : "") + '>'; }, order || {}); }
    else if (a === "co-send") { toast("WhatsApp dibuka. Kirim pesan, lalu tunggu konfirmasi admin."); }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "fq") { filt.q = e.target.value; refreshCatalog(); }
    if (e.target.id === "dNote") syncDetailWa();
  });
  document.addEventListener("change", function (e) {
    if (e.target.id === "fh") { filt.harga = e.target.value; refreshCatalog(); }
    if (e.target.id === "fs") { filt.urut = e.target.value; refreshCatalog(); }
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id === "coForm") {
      e.preventDefault(); var d = validateCheckout(e.target);
      if (d) { order = d; $("#coMain").innerHTML = reviewHtml(d); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else { var first = $(".field.bad input,.field.bad textarea", e.target); if (first) first.focus(); }
    }
  });
  $("#burger").addEventListener("click", function () {
    var open = $("#nav").classList.toggle("open"); this.setAttribute("aria-expanded", open); this.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });
  $("#searchBtn").addEventListener("click", function () {
    var b = $("#searchBar"); b.hidden = !b.hidden; if (!b.hidden) $("#searchInput").focus();
  });
  $("#searchBar").addEventListener("submit", function (e) {
    e.preventDefault(); var v = $("#searchInput").value.trim(); this.hidden = true;
    var target = "#/produk" + (v ? "?q=" + encodeURIComponent(v) : "");
    if (location.hash === target) route(); else location.hash = target;
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { openLb(gIdx - 1); });
  $("#lbNext").addEventListener("click", function () { openLb(gIdx + 1); });
  $("#lightbox").addEventListener("click", function (e) { if (e.target === this) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if ($("#lightbox").hidden) { if (e.key === "Escape") { $("#searchBar").hidden = true; $("#nav").classList.remove("open"); } return; }
    if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") openLb(gIdx - 1); if (e.key === "ArrowRight") openLb(gIdx + 1);
  });
  window.addEventListener("scroll", function () { $("#header").classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  window.addEventListener("hashchange", function () { if (!/^#\/produk(\?|$)/.test(location.hash)) {} route(); });
  window.addEventListener("storage", function (e) { if (e.key === C.storageKey) { loadCart(); updateBadge(); } });

  /* ---------- init: tautan WhatsApp global ---------- */
  var gen = waLink(C.msgGeneral);
  $("#waFloat").href = gen; $("#orderNowHeader").href = gen; $("#footWa").href = waLink(C.msgContact);
  loadCart(); updateBadge(); route();
})();
