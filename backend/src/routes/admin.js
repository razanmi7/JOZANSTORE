const router = require('express').Router();
const { User, Product, Order, OrderItem } = require('../models');
const auth = require('../middleware/auth');

// Semua route admin wajib login sebagai admin
router.use(auth);
router.use((req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Khusus admin' });
  }
  next();
});

// Get semua users
router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id','name','email','role','createdAt'] });
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get semua orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: OrderItem }, { model: User, attributes: ['name','email'] }],
      order: [['createdAt','DESC']]
    });
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update status order
router.put('/orders/:id/status', async (req, res) => {
  try {
    await Order.update({ status: req.body.status }, { where: { id: req.params.id } });
    res.json({ message: 'Status updated' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update produk (admin selalu boleh, tidak terikat kepemilikan)
router.put('/products/:id', async (req, res) => {
  try {
    await Product.update(req.body, { where: { id: req.params.id } });
    const updated = await Product.findByPk(req.params.id);
    res.json({ message: 'Produk berhasil diperbarui', product: updated });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Hapus produk (admin selalu boleh, tidak terikat kepemilikan)
router.delete('/products/:id', async (req, res) => {
  try {
    await Product.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Produk dihapus' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;