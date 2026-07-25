const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const { User, Order, Review } = require('../models');
const auth   = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: 'Email sudah terdaftar' });

    const hash = await bcrypt.hash(password, 10);
    const userRole = role === 'seller' ? 'seller' : 'user';
    const user = await User.create({ name, email, password: hash, role: userRole });

    res.json({ message: 'Registrasi berhasil', user: { id: user.id, name, email, role: userRole } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Email atau password salah' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Email atau password salah' });

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Ambil profil lengkap + stats (dipakai halaman profile)
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'name', 'email', 'role', 'phone', 'address', 'birthdate'],
    });
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });

    const orderCount  = await Order.count({ where: { userId: req.user.id, status: 'selesai' } });
    const reviewCount = await Review.count({ where: { userId: req.user.id } });

    res.json({ user, stats: { orderCount, reviewCount } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update profil (nomor telepon, alamat, tanggal lahir)
router.put('/me', auth, async (req, res) => {
  try {
    const { phone, address, birthdate } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });

    await user.update({
      phone: phone ?? user.phone,
      address: address ?? user.address,
      birthdate: birthdate ?? user.birthdate,
    });

    res.json({ message: 'Profil berhasil diperbarui', user: {
      id: user.id, name: user.name, email: user.email, role: user.role,
      phone: user.phone, address: user.address, birthdate: user.birthdate,
    }});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;