const { Product } = require('../models');

// Pastikan dipakai SETELAH middleware auth (butuh req.user).
// Mengizinkan akses jika user adalah admin, atau pemilik (userId) dari produk.
module.exports = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan' });

    const isAdmin = req.user.role === 'admin';
    const isOwner = product.userId === req.user.id;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Kamu tidak punya akses untuk mengubah produk ini' });
    }

    req.product = product; // simpan supaya route tidak perlu query ulang
    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};