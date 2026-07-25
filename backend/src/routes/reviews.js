const router = require('express').Router();
const { Op } = require('sequelize');
const { Review, User, Order, OrderItem } = require('../models');
const auth = require('../middleware/auth');

// Ambil semua ulasan untuk satu produk + statistik rating (publik, tidak perlu login)
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { productId: req.params.productId },
      include: [{ model: User, attributes: ['name'] }],
      order: [['createdAt', 'DESC']],
    });

    const dist = [0, 0, 0, 0, 0]; // index 0 = bintang 1 ... index 4 = bintang 5
    reviews.forEach(r => dist[r.rating - 1]++);
    const total = reviews.length;
    const avg = total ? reviews.reduce((a, r) => a + r.rating, 0) / total : 0;

    res.json({
      reviews: reviews.map(r => ({
        id: r.id,
        userName: r.User ? r.User.name : 'Pengguna',
        rating: r.rating,
        comment: r.comment,
        date: r.createdAt,
      })),
      stats: { avg, total, dist },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cek apakah user yang login berhak memberi ulasan untuk produk ini
// (sudah login, sudah pernah membeli produk ini lewat order 'selesai', dan belum pernah mengulas)
router.get('/:productId/can-review', auth, async (req, res) => {
  try {
    const productId = req.params.productId;

    const alreadyReviewed = await Review.findOne({
      where: { userId: req.user.id, productId },
    });
    if (alreadyReviewed) {
      return res.json({ canReview: false, reason: 'already_reviewed' });
    }

    const purchase = await OrderItem.findOne({
      where: { productId },
      include: [{
        model: Order,
        where: { userId: req.user.id, status: 'selesai' },
        attributes: ['id'],
      }],
    });

    if (!purchase) {
      return res.json({ canReview: false, reason: 'not_purchased' });
    }

    res.json({ canReview: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Kirim ulasan baru — wajib login, wajib pernah beli produk ini (order selesai), tidak boleh dobel
router.post('/', auth, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment || comment.trim().length < 10) {
      return res.status(400).json({ message: 'Data ulasan tidak lengkap (komentar minimal 10 karakter).' });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating harus antara 1-5.' });
    }

    const alreadyReviewed = await Review.findOne({
      where: { userId: req.user.id, productId },
    });
    if (alreadyReviewed) {
      return res.status(409).json({ message: 'Kamu sudah pernah memberi ulasan untuk produk ini.' });
    }

    const purchase = await OrderItem.findOne({
      where: { productId },
      include: [{
        model: Order,
        where: { userId: req.user.id, status: 'selesai' },
        attributes: ['id'],
      }],
    });
    if (!purchase) {
      return res.status(403).json({ message: 'Kamu hanya bisa mengulas produk yang sudah kamu beli.' });
    }

    const review = await Review.create({
      userId: req.user.id,
      productId,
      rating,
      comment: comment.trim(),
    });

    res.json({ message: 'Ulasan berhasil dikirim', review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;