const router = require('express').Router();
const auth   = require('../middleware/auth');
const { Order, OrderItem } = require('../models');

// Get orders milik user
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [OrderItem],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Buat order baru
router.post('/', auth, async (req, res) => {
  try {
    const { items, total, shippingMethod, shippingCost,
            paymentMethod, rcvName, rcvPhone, rcvAddress,
            rcvCity, rcvPostal, rcvNote } = req.body;

    const orderNumber = 'ORD-' + Date.now();
    // COD: bayar nanti saat barang sampai, langsung masuk antrian proses normal.
    // Metode lain (transfer/QRIS/kartu): perlu dikonfirmasi admin dulu sebelum diproses,
    // karena belum ada payment gateway sungguhan yang otomatis verifikasi pembayaran.
    const isCOD = (paymentMethod || '').toLowerCase().includes('cod');
    const initialStatus = isCOD ? 'menunggu' : 'menunggu_konfirmasi';

    const order = await Order.create({
      userId: req.user.id, orderNumber, total,
      status: initialStatus,
      shippingMethod, shippingCost, paymentMethod,
      rcvName, rcvPhone, rcvAddress, rcvCity, rcvPostal, rcvNote,
    });

    await OrderItem.bulkCreate(
      items.map(i => ({
        orderId: order.id,
        productId: i.id || null,
        productName: i.name,
        productImage: i.image,
        price: i.price,
        qty: i.qty,
      }))
    );

    res.json({ message: 'Order berhasil dibuat', order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;