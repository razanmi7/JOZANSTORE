// ══════════════════════════════════════════════════════
// CONFIG API
// ══════════════════════════════════════════════════════
const API = 'http://localhost:3000/api';

// ══════════════════════════════════════════════════════
// DATABASE PRODUK JOZAN STORE — FALLBACK (kalau API mati)
// ══════════════════════════════════════════════════════

let initialProducts = [

    // ── SPORT: FOOTBALL ──────────────────────────────
    { id: 1,  name: "Adidas F50",                 price: 1850000, originalPrice: 2100000, badge: "HOT SALE",    category: "Sport", sub: "Football",   image: "assets/Football/adidas F50.jpg",                                      description: "Sepatu sepak bola ringan dengan teknologi SprintFrame untuk kecepatan maksimal di lapangan." },
    { id: 2,  name: "Adidas Pyrostorm",           price: 1850000,                                               category: "Sport", sub: "Football",   image: "assets/Football/Adidas-Pyrostorm.jpg",                                description: "Dirancang untuk kontrol bola superior dengan upper Controlskin yang responsif." },
    { id: 3,  name: "F50 Elite FG Cleats",        price: 3800000,                                               category: "Sport", sub: "Football",   image: "assets/Football/F50 Elite FG Cleats.jpg",                             description: "Cleats premium seri Elite, cocok untuk lapangan rumput alami FG profesional." },
    { id: 4,  name: "Nike Flight 23/24",          price: 2200000,                                               category: "Sport", sub: "Football",   image: "assets/Football/Nike-Flight-23-24.jpg",                               description: "Bola resmi musim 23/24 dengan aerografi presisi tinggi dan daya pantul optimal." },
    { id: 5,  name: "Nike Football T90",          price: 2500000,                                               category: "Sport", sub: "Football",   image: "assets/Football/Nike-Football-T90.jpg",                               description: "Ikon klasik Nike T90 dengan teknologi Total 90 untuk shooting lebih keras." },
    { id: 6,  name: "Ortuseight Legion Ball Bag", price: 199000,                                                category: "Sport", sub: "Football",   image: "assets/Football/Ortuseight Legion Ball Bag Black.jpg",                description: "Tas bola kapasitas besar, material tahan air dengan tali bahu yang nyaman." },
    { id: 7,  name: "Predator Elite FG Black",    price: 4100000,                                               category: "Sport", sub: "Football",   image: "assets/Football/Predator Elite FG Black Cleats.jpg",                  description: "Senjata utama striker — zona Demonskin untuk kontrol & shooting mematikan." },
    { id: 8,  name: "PUMA Orbita Brilliance",     price: 850000,                                                category: "Sport", sub: "Football",   image: "assets/Football/PUMA Orbita Play EPL Brilliance Orange.jpg",          description: "Bola resmi EPL warna Brilliance Orange, visibilitas tinggi di segala cuaca." },
    { id: 9,  name: "PUMA Orbita EPL Orange",     price: 800000,                                                category: "Sport", sub: "Football",   image: "assets/Football/PUMA Orbita Play EPL Orange.jpg",                     description: "Bola liga Inggris dengan panel 12 sisi untuk lintasan yang lebih akurat." },
    { id: 10, name: "Trionda Japan Mini",         price: 450000,                                                category: "Sport", sub: "Football",   image: "assets/Football/Trionda-Japan-Mini.jpg",                              description: "Mini ball edisi Jepang, cocok untuk latihan teknik dribbling dalam ruangan." },

    // ── SPORT: BADMINTON ─────────────────────────────
    { id: 11, name: "Li-Ning Turbo Charging 75",  price: 2250000,                                               category: "Sport", sub: "Badminton",  image: "assets/badminton/Li-Ning Turbo Charging 75.jpg",                      description: "Raket serba bisa dengan Dynamic-Optimum Platform untuk smash keras & kontrol presisi." },
    { id: 12, name: "Yonex Astrox 99",            price: 2800000,                                               category: "Sport", sub: "Badminton",  image: "assets/badminton/Yonex Astrox 99.jpg",                                description: "Raket head-heavy favorit pemain ganda, rotational generator untuk pukulan melingkar." },

    // ── SPORT: BASKETBALL ────────────────────────────
    { id: 13, name: "Adidas Harden Vol. 9",       price: 2400000,                                               category: "Sport", sub: "Basketball", image: "assets/basket/Adidas Harden Vol. 9.jpg",                              description: "Sepatu signature James Harden, Boost midsole untuk respons energi optimal saat crossover." },
    { id: 14, name: "Molten GG7X Basketball",     price: 950000,                                                category: "Sport", sub: "Basketball", image: "assets/basket/Molten GG7X Basketball.jpg",                            description: "Bola kulit sintetis premium standar FIBA, grip sempurna di dalam & luar ruangan." },
    { id: 15, name: "Nike LeBron Witness 7",      price: 1800000,                                               category: "Sport", sub: "Basketball", image: "assets/basket/Nike LeBron Witness 7.jpg",                             description: "Cushioning Zoom Air + bantalan tebal, cocok untuk pemain bertenaga besar." },
    { id: 16, name: "Spalding NBA Street",        price: 750000,                                                category: "Sport", sub: "Basketball", image: "assets/basket/Spalding NBA Street Basketball.jpg",                    description: "Bola outdoor tahan lama dengan karet penguat yang awet di lapangan aspal." },

    // ── SPORT: RUNNING ───────────────────────────────
    { id: 17, name: "Adidas Ultraboost 22",       price: 3000000,                                               category: "Sport", sub: "Running",    image: "assets/running/Adidas Ultraboost 22.jpg",                             description: "Midsole Boost 6.0 memberikan energi pantul luar biasa untuk lari jarak jauh." },
    { id: 18, name: "ASICS Gel-Nimbus 25",        price: 2750000,                                               category: "Sport", sub: "Running",    image: "assets/running/ASICS Gel-Nimbus 25.jpg",                              description: "Teknologi FF BLAST+ Eco dengan gelatin GEL untuk perlindungan kaki jarak ultra." },
    { id: 19, name: "Nike Air Zoom Pegasus 40",   price: 2300000,                                               category: "Sport", sub: "Running",    image: "assets/running/Nike Air Zoom Pegasus 40.jpg",                         description: "Versi terbaru seri Pegasus dengan Air Zoom ganda, ringan dan responsif." },

    // ── SPORT: VOLLEYBALL ────────────────────────────
    { id: 20, name: "Mikasa MVA200 Volleyball",   price: 1200000,                                               category: "Sport", sub: "Volleyball", image: "assets/volly/Mikasa MVA200 Volleyball.jpg",                           description: "Bola resmi Olimpiade dengan sistem 8 panel dan permukaan micro-fiber premium." },
    { id: 21, name: "Molten V5M5000 Volleyball",  price: 1050000,                                               category: "Sport", sub: "Volleyball", image: "assets/volly/Molten V5M5000 Volleyball.jpg",                          description: "Bola voli standar internasional, kulit sintetis bebas perawatan khusus." },

    // ── FASHION: KEMEJA ──────────────────────────────
    { id: 101, name: "Kemeja Pria Office Putih",  price: 320000,                                                category: "Fashion", sub: "Kemeja",   image: "assets/Pakaian Formal/Kemeja pria.jpg",                               description: "Kemeja kantor slim-fit bahan katun premium, anti-kusut dan nyaman seharian." },
    { id: 108, name: "Kemeja Wanita Casual",      price: 275000,                                                category: "Fashion", sub: "Kemeja",   image: "assets/Pakaian Formal/Baju Kemeja Wanita.jpg",                        description: "Potongan modern dengan detail kancing cantik, cocok untuk acara kasual & semi-formal." },
    { id: 109, name: "Kemeja Flannel Pria",       price: 195000,  originalPrice: 260000,  badge: "SALE",       category: "Fashion", sub: "Kemeja",   image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500",  description: "Flannel tebal hangat, motif kotak-kotak klasik untuk gaya outdoor & cafe." },
    { id: 110, name: "Kemeja Batik Premium",      price: 385000,                                                category: "Fashion", sub: "Kemeja",   image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500",  description: "Batik tulis eksklusif motif parang, bahan katun ATBM lembut dan bernapas." },
    { id: 111, name: "Kemeja Denim Pria",         price: 299000,                                                category: "Fashion", sub: "Kemeja",   image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500",  description: "Denim chambray ringan, sempurna dipadukan jeans atau chino untuk street style." },
    { id: 112, name: "Kemeja Linen Wanita",       price: 245000,                                                category: "Fashion", sub: "Kemeja",   image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",  description: "Linen alami adem & breathable, ideal untuk cuaca tropis sehari-hari." },

    // ── FASHION: KAOS ────────────────────────────────
    { id: 120, name: "Kaos Polos Premium Hitam",  price: 120000,  originalPrice: 165000,  badge: "BEST SELLER",category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500",  description: "Cotton combed 30s tebal & lembut, jahitan rapi tahan cuci berkali-kali." },
    { id: 121, name: "Kaos Polos Premium Putih",  price: 120000,                                                category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",  description: "Basic putih serbaguna, bahan cotton combed anti-pilling untuk tampilan bersih." },
    { id: 122, name: "Kaos Oversize Unisex",      price: 175000,                                                category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500",  description: "Potongan oversized trendi, jatuhnya sempurna untuk semua bentuk tubuh." },
    { id: 123, name: "Kaos Polo Lacoste",         price: 259000,                                                category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",  description: "Polo pique klasik dengan bordir kerapian tinggi, cocok untuk smart-casual office." },
    { id: 124, name: "Kaos Graphic Streetwear",   price: 210000,                                                category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500",     description: "Desain grafis eksklusif edisi terbatas, pigmen tinta tahan warna hingga 100x cuci." },
    { id: 125, name: "Kaos Crop Wanita",          price: 145000,                                                category: "Fashion", sub: "Kaos",     image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500",  description: "Crop top ribbed feminin, bahan stretch nyaman mengikuti gerakan tubuh." },

    // ── FASHION: CELANA ──────────────────────────────
    { id: 107, name: "Celana Hitam Formal",       price: 350000,                                                category: "Fashion", sub: "Celana",   image: "assets/Pakaian Formal/Celana Hitam.jpg",                              description: "Celana formal straight-cut bahan wool-blend anti-kusut, sempurna untuk meeting." },
    { id: 130, name: "Celana Jeans Slim Fit",     price: 389000,  originalPrice: 499000,  badge: "SALE",       category: "Fashion", sub: "Celana",   image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",     description: "Denim slim-fit 12oz, slight stretch untuk kenyamanan bergerak sepanjang hari." },
    { id: 131, name: "Celana Chino Cream",        price: 299000,                                                category: "Fashion", sub: "Celana",   image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",  description: "Chino katun ripstop warna earth-tone, versatile untuk casual hingga semi-formal." },
    { id: 132, name: "Celana Jogger Pria",        price: 235000,                                                category: "Fashion", sub: "Celana",   image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500",     description: "French terry tebal, elastic waistband & ankle cuff untuk tampilan athleisure." },
    { id: 133, name: "Celana Kulot Wanita",       price: 275000,                                                category: "Fashion", sub: "Celana",   image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500",  description: "Palazzo wide-leg yang jatuhnya anggun, bahan crepe ringan anti-transparan." },
    { id: 134, name: "Celana Cargo Pria",         price: 420000,                                                category: "Fashion", sub: "Celana",   image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500",  description: "6 kantong fungsional, bahan ripstop tahan gesek untuk outdoor & urban style." },

    // ── FASHION: FORMAL ──────────────────────────────
    { id: 102, name: "Jas Blazer Grey",           price: 650000,  originalPrice: 850000,  badge: "SALE",       category: "Fashion", sub: "Formal",   image: "assets/Pakaian Formal/Jas blazer grey.jpg",                           description: "Blazer single-breasted abu-abu, bahan polyester premium anti-keriput." },
    { id: 103, name: "Jas Blazer Pria",           price: 799000,                                                category: "Fashion", sub: "Formal",   image: "assets/Pakaian Formal/jas Blazer Pria.jpg",                           description: "Tailoring presisi tinggi dengan lapisan dalam satin halus, cocok acara formal." },
    { id: 104, name: "Jas Formal Fullblack Pria", price: 1200000,                                               category: "Fashion", sub: "Formal",   image: "assets/Pakaian Formal/Jas Formal Fullblack Pria.jpg",                 description: "Set jas hitam elegan 2-piece, tampil profesional dan mewah di segala acara." },
    { id: 106, name: "Rok Grey Formal",           price: 225000,                                                category: "Fashion", sub: "Formal",   image: "assets/Pakaian Formal/Rok Grey.jpg",                                  description: "Midi skirt pencil abu-abu formal, bahan berstruktur untuk tampilan power-dressing." },

    // ── GADGET: SMARTPHONE ───────────────────────────
    { id: 201, name: "iPhone 15 Pro Max",         price: 21999000, originalPrice: 23500000, badge: "LIMITED",  category: "Gadget", sub: "Smartphone", image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500",  description: "Chip A17 Pro terkuat, kamera 48MP periskop 5x zoom, frame titanium aerospace." },
    { id: 202, name: "Samsung Galaxy S24 Ultra",  price: 19999000, originalPrice: 21000000, badge: "HOT",      category: "Gadget", sub: "Smartphone", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",  description: "S Pen terintegrasi, kamera 200MP, Snapdragon 8 Gen 3 dengan AI Galaxy terdepan." },
    { id: 203, name: "Xiaomi 14 Pro",             price: 12499000,                                              category: "Gadget", sub: "Smartphone", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",  description: "Kamera Leica Summilux, Snapdragon 8 Gen 3, pengisian HyperCharge 120W." },
    { id: 204, name: "OPPO Find X7",              price: 10999000, originalPrice: 12000000, badge: "SALE",     category: "Gadget", sub: "Smartphone", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",  description: "Hasselblad Master Edition Camera, Dimensity 9300, baterai 5000mAh + 100W." },
    { id: 205, name: "Realme GT 5 Pro",           price: 7499000,                                               category: "Gadget", sub: "Smartphone", image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500",  description: "Snapdragon 8 Gen 3 harga terjangkau, layar 144Hz AMOLED, baterai 5400mAh." },

    // ── GADGET: LAPTOP ───────────────────────────────
    { id: 210, name: "MacBook Air M3",            price: 18999000, originalPrice: 20500000, badge: "HOT SALE", category: "Gadget", sub: "Laptop",     image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",  description: "Chip M3 tercepat di kelasnya, layar Liquid Retina 13.6 inci, baterai 18 jam." },
    { id: 211, name: "ASUS ROG Zephyrus G14",     price: 22500000,                                              category: "Gadget", sub: "Laptop",     image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500",  description: "AMD Ryzen 9 + RTX 4060, layar 165Hz QHD, desain tipis untuk gaming portabel." },
    { id: 212, name: "Lenovo ThinkPad X1 Carbon", price: 17800000, originalPrice: 19000000, badge: "SALE",     category: "Gadget", sub: "Laptop",     image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",  description: "Bisnis flagship ultralight 1.12kg, keyboard terbaik di kelasnya, certified MIL-SPEC." },
    { id: 213, name: "Dell XPS 15",               price: 21000000,                                              category: "Gadget", sub: "Laptop",     image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",  description: "Layar OLED 3.5K touch, Intel Core i9, RTX 4060 untuk kreator konten profesional." },
    { id: 214, name: "HP Spectre x360",           price: 16500000, originalPrice: 18000000, badge: "SALE",     category: "Gadget", sub: "Laptop",     image: "https://images.unsplash.com/photo-1544099858-75a8f7a7d1d8?w=500",    description: "2-in-1 convertible premium, layar OLED touch 13.5 inci, stylus HP aktif inklusif." },

    // ── GADGET: AUDIO ────────────────────────────────
    { id: 220, name: "Sony WH-1000XM5",           price: 4999000,  originalPrice: 5999000,  badge: "BEST SELLER", category: "Gadget", sub: "Audio",  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",  description: "ANC terbaik di kelasnya, 30 jam playback, suara Hi-Res Audio Wireless." },
    { id: 221, name: "AirPods Pro 2nd Gen",       price: 3999000,                                               category: "Gadget", sub: "Audio",     image: "https://images.unsplash.com/photo-1588423771073-b8903fead770?w=500",  description: "Chip H2, ANC adaptif generasi baru, mode Transparency alami, IP54 water resistant." },
    { id: 222, name: "JBL Flip 6 Speaker",        price: 1599000,  originalPrice: 1999000,  badge: "SALE",      category: "Gadget", sub: "Audio",     image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",  description: "Speaker portable waterproof IP67, dual driver stereo, 12 jam playback nonstop." },
    { id: 223, name: "Bose QuietComfort 45",      price: 4299000,                                               category: "Gadget", sub: "Audio",     image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",    description: "Comfort headphone legendaris Bose, ANC world-class, 24 jam battery life." },
    { id: 224, name: "Samsung Galaxy Buds 2 Pro", price: 2199000,  originalPrice: 2799000,  badge: "SALE",      category: "Gadget", sub: "Audio",     image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",  description: "Hi-Fi 24-bit audio, Intelligent ANC, IPX7, integrasi sempurna dengan Galaxy." },

    // ── GADGET: AKSESORIS ────────────────────────────
    { id: 230, name: "Apple Watch Series 9",      price: 6499000,  originalPrice: 7200000,  badge: "NEW",       category: "Gadget", sub: "Aksesoris", image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500",    description: "Chip S9 baru, Double Tap gesture, Always-on Retina display, carbon neutral." },
    { id: 231, name: "Samsung Galaxy Watch 6",    price: 3999000,                                               category: "Gadget", sub: "Aksesoris", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",  description: "Sensor BioActive 3-in-1, sapphire crystal glass, body composition analysis." },
    { id: 232, name: "Anker 100W GaN Charger",    price: 599000,   originalPrice: 799000,   badge: "SALE",      category: "Gadget", sub: "Aksesoris", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500",  description: "Charger GaN compact 4-port 100W, isi laptop + HP + tablet sekaligus." },
    { id: 233, name: "Logitech MX Master 3S",     price: 1299000,                                               category: "Gadget", sub: "Aksesoris", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",  description: "Mouse ergonomis 8K DPI, MagSpeed scroll ultra-senyap, 70 hari baterai." },
    { id: 234, name: "Samsung T7 SSD 1TB",        price: 1199000,  originalPrice: 1499000,  badge: "SALE",      category: "Gadget", sub: "Aksesoris", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",  description: "SSD portabel NVMe 1050MB/s, USB 3.2 Gen2, IP55 tahan debu & air." },

    // ── FURNITURE: SOFA & KURSI ──────────────────────
    { id: 301, name: "Sofa Minimalis 3 Seater",   price: 4500000,  originalPrice: 5500000,  badge: "BEST SELLER", category: "Furniture", sub: "Sofa & Kursi", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",  description: "Sofa scandinavian 3 dudukan, busa D35 tebal, kain velvet premium anti-noda." },
    { id: 302, name: "Sofa L-Shape Modern",       price: 7800000,  originalPrice: 9000000,  badge: "SALE",       category: "Furniture", sub: "Sofa & Kursi", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",  description: "Sofa sudut modular bisa diatur posisinya, rangka kayu solid busa HD." },
    { id: 303, name: "Kursi Makan Kayu Jati",     price: 1250000,                                                category: "Furniture", sub: "Sofa & Kursi", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500",  description: "Kursi jati asli finishing natural, kokoh & tahan lama hingga puluhan tahun." },
    { id: 304, name: "Kursi Kantor Ergonomis",    price: 3200000,  originalPrice: 3800000,  badge: "HOT",        category: "Furniture", sub: "Sofa & Kursi", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500",  description: "Sandaran lumbar adjustable, arm rest 4D, cocok untuk WFH seharian penuh." },
    { id: 305, name: "Bean Bag Jumbo",            price: 899000,   originalPrice: 1199000,  badge: "SALE",       category: "Furniture", sub: "Sofa & Kursi", image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=500",  description: "Bean bag XXL isi styrofoam premium, cover washable, sempurna untuk ruang santai." },

    // ── FURNITURE: MEJA ──────────────────────────────
    { id: 310, name: "Meja Makan 6 Kursi",        price: 6500000,  originalPrice: 7800000,  badge: "HOT SALE",   category: "Furniture", sub: "Meja", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500",  description: "Set meja makan 6 kursi minimalis, top table MDF HPL anti-gores & anti-air." },
    { id: 311, name: "Meja Kerja Kayu Solid",     price: 2800000,                                                category: "Furniture", sub: "Meja", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500",  description: "Meja kerja kayu pinus solid dengan laci tersembunyi, grommet kabel rapi." },
    { id: 312, name: "Meja Kopi Bulat Marmer",    price: 1950000,  originalPrice: 2400000,  badge: "SALE",       category: "Furniture", sub: "Meja", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500",  description: "Coffee table top marmer sintetis premium, kaki besi powder coat anti-karat." },
    { id: 313, name: "Meja Belajar Anak",         price: 1200000,                                                category: "Furniture", sub: "Meja", image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=500",  description: "Meja belajar ergonomis tinggi adjustable, rak buku samping + laci penyimpanan." },
    { id: 314, name: "Meja TV Minimalis",         price: 1750000,  originalPrice: 2100000,  badge: "SALE",       category: "Furniture", sub: "Meja", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",     description: "TV console 150cm dengan cable management tersembunyi, pintu sliding." },

    // ── FURNITURE: LEMARI & RAK ──────────────────────
    { id: 320, name: "Lemari Pakaian 4 Pintu",    price: 5200000,  originalPrice: 6000000,  badge: "BEST SELLER", category: "Furniture", sub: "Lemari & Rak", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",  description: "Lemari 4 pintu cermin, rak dalam adjustable, material particle board anti-lembab." },
    { id: 321, name: "Rak Buku 5 Susun",          price: 1450000,                                                category: "Furniture", sub: "Lemari & Rak", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500",  description: "Rak buku open-shelf 5 level, kayu pinus finishing natural warm tone." },
    { id: 322, name: "Lemari Dapur Serbaguna",    price: 3800000,  originalPrice: 4500000,  badge: "SALE",       category: "Furniture", sub: "Lemari & Rak", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500",  description: "Kitchen cabinet atas-bawah, pintu soft-close, handle stainless steel." },
    { id: 323, name: "Rak Dinding Floating",      price: 650000,   originalPrice: 850000,   badge: "SALE",       category: "Furniture", sub: "Lemari & Rak", image: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=500",  description: "Floating shelf set 3 pcs, kayu MDF tebal dengan bracket tersembunyi." },
    { id: 324, name: "Nakas Scandinavian",        price: 980000,                                                 category: "Furniture", sub: "Lemari & Rak", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=500",  description: "Bedside table nordic dengan laci soft-close, kaki kayu solid anti-goyang." },

    // ── FURNITURE: KASUR & RANJANG ───────────────────
    { id: 330, name: "Spring Bed King Koil 160x200", price: 8500000, originalPrice: 10000000, badge: "HOT SALE", category: "Furniture", sub: "Kasur & Ranjang", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500",  description: "Pocket spring 800 coil, memory foam topper, garansi resmi 10 tahun." },
    { id: 331, name: "Tempat Tidur Kayu Minimalis", price: 4200000, originalPrice: 5000000, badge: "SALE",       category: "Furniture", sub: "Kasur & Ranjang", image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500",  description: "Ranjang kayu pinus solid rangka tebal, headboard berlapis fabric premium." },
    { id: 332, name: "Bantal Memory Foam Premium", price: 450000,                                                category: "Furniture", sub: "Kasur & Ranjang", image: "https://images.unsplash.com/photo-1592789705501-f9ae4287c4cf?w=500",  description: "Memory foam viscose elastik menyesuaikan kontur kepala, cover bamboo-fiber." },
    { id: 333, name: "Kasur Lipat Portable",      price: 1100000,  originalPrice: 1400000,  badge: "SALE",       category: "Furniture", sub: "Kasur & Ranjang", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=500",  description: "Kasur lipat 3 layer busa D30, cover quilted washable, praktis disimpan & dibawa." },
];

// ══════════════════════════════════════════════════════
// LOAD PRODUK DARI API — dengan fallback ke data lokal
// ══════════════════════════════════════════════════════
async function loadProductsFromAPI() {
    try {
        const res  = await fetch(`${API}/products`);
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) return initialProducts;
        // Mapping field API → field yang dipakai frontend
        return data.map(p => ({
            id:            p.id,
            name:          p.name,
            price:         Number(p.price),
            originalPrice: p.originalPrice ? Number(p.originalPrice) : null,
            badge:         p.badge || null,
            category:      p.category,
            sub:           p.subCategory,
            image:         p.image,
            description:   p.description,
            stock:         p.stock,
        }));
    } catch (err) {
        console.warn('API tidak tersedia, pakai data lokal:', err.message);
        return initialProducts;
    }
}

// ══════════════════════════════════════════════════════
// INISIALISASI — load dari API, simpan ke window.products
// ══════════════════════════════════════════════════════
let products = initialProducts; // sementara, diganti setelah API selesai

(async () => {
    products = await loadProductsFromAPI();
    window.products = products;
    window.__productsAlreadyReady = true;

    // ✅ Trigger render ulang kalau halaman sudah siap (pola lama, masih dipakai beberapa halaman)
    if (typeof renderProducts  === 'function') renderProducts();
    if (typeof renderCatalog   === 'function') renderCatalog();
    if (typeof renderFeatured  === 'function') renderFeatured();

    // ✅ Trigger render setelah produk siap (dipakai catalog.html, description.html, dst
    //    lewat window.__onProductsReady — satu pola callback yang konsisten, hindari double-call)
    if (typeof window.__onProductsReady === 'function') {
        window.__onProductsReady();
    }
})();

// Fungsi helper — tetap bisa dipakai kode lama
function saveToStorage() {
    localStorage.setItem('products', JSON.stringify(products));
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveToStorage();
    location.reload();
}