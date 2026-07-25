const router  = require('express').Router();
const { Op }  = require('sequelize');
const { Product, OrderItem, Order } = require('../models');
const auth    = require('../middleware/auth');
const checkProductOwner = require('../middleware/checkProductOwner');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');

// ── MULTER SETUP ──
const uploadDir = path.join(__dirname, '../../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) return cb(new Error('Hanya file gambar yang diizinkan'));
    cb(null, true);
  },
});

// Helper: bersihkan base64 dari field image supaya response tidak kegedean
function cleanImage(img) {
  if (!img) return null;
  if (img.startsWith('data:')) return null; // base64 lama → hapus, tampilkan placeholder di frontend
  return img;
}

// ── UPLOAD GAMBAR ──
router.post('/upload-image', auth, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Tidak ada file yang diupload' });
  res.json({ url: '/uploads/' + req.file.filename });
});

// ── GET SEMUA PRODUK (publik) ──
router.get('/', async (req, res) => {
  try {
    const { category, sub, search, userId } = req.query;
    const where = {};
    if (category) where.category    = category;
    if (sub)      where.subCategory = sub;
    if (search)   where.name        = { [Op.like]: `%${search}%` };
    if (userId)   where.userId      = userId;

    const products = await Product.findAll({ where });

    // Strip base64 dari response supaya tidak 431
    const cleaned = products.map(p => {
      const d = p.toJSON();
      d.image = cleanImage(d.image);
      return d;
    });

    res.json(cleaned);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── ANALYTICS (harus sebelum /:id) ──
router.get('/analytics/summary', auth, async (req, res) => {
  try {
    const myProducts = await Product.findAll({ where: { userId: req.user.id } });
    const myProductIds = myProducts.map(p => p.id);

    if (myProductIds.length === 0) {
      return res.json({ perProduct: {}, totalSold: 0, totalRevenue: 0, uniqueBuyers: 0 });
    }

    const items = await OrderItem.findAll({
      where: { productId: { [Op.in]: myProductIds } },
      include: [{
        model: Order,
        where: { status: 'selesai' },
        attributes: ['id', 'userId', 'status'],
      }],
    });

    const perProduct = {};
    const buyerSet = new Set();

    items.forEach(item => {
      const pid = item.productId;
      if (!perProduct[pid]) perProduct[pid] = { sold: 0, revenue: 0 };
      perProduct[pid].sold    += item.qty;
      perProduct[pid].revenue += item.qty * Number(item.price);
      if (item.Order) buyerSet.add(item.Order.userId);
    });

    res.json({
      perProduct,
      totalSold:    Object.values(perProduct).reduce((a, p) => a + p.sold, 0),
      totalRevenue: Object.values(perProduct).reduce((a, p) => a + p.revenue, 0),
      uniqueBuyers: buyerSet.size,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET PRODUK BY ID ──
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan' });
    const d = product.toJSON();
    d.image = cleanImage(d.image);
    res.json(d);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── TAMBAH PRODUK ──
router.post('/', auth, async (req, res) => {
  try {
    const { name, price, originalPrice, badge, category, subCategory, image, description, stock } = req.body;
    const product = await Product.create({
      name, price, originalPrice, badge, category, subCategory, image, description,
      stock: stock || 100,
      userId: req.user.id,
    });
    res.json({ message: 'Produk berhasil ditambahkan', product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── UPDATE PRODUK ──
router.put('/:id', auth, checkProductOwner, async (req, res) => {
  try {
    await req.product.update(req.body);
    res.json({ message: 'Produk berhasil diperbarui', product: req.product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── HAPUS PRODUK ──
router.delete('/:id', auth, checkProductOwner, async (req, res) => {
  try {
    await req.product.destroy();
    res.json({ message: 'Produk berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;