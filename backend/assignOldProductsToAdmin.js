// Jalankan SEKALI SAJA setelah server pernah di-restart minimal sekali
// (supaya kolom userId sudah tersedia di tabel products lewat sequelize.sync()).
//
// Cara pakai:
//   cd backend
//   node assignOldProductsToAdmin.js
//
require('dotenv').config();
const sequelize = require('./src/config/database');
const { User, Product } = require('./src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database terhubung!');

    const admin = await User.findOne({ where: { email: 'admin@jozanstore.com' } });
    if (!admin) {
      console.error('❌ Akun admin@jozanstore.com tidak ditemukan. Cek dulu data user di database.');
      process.exit(1);
    }

    const [count] = await Product.update(
      { userId: admin.id },
      { where: { userId: null } }
    );

    console.log(`✅ ${count} produk lama berhasil di-assign ke admin (id: ${admin.id}).`);
    process.exit(0);
  } catch (err) {
    console.error('Gagal menjalankan script:', err.message);
    process.exit(1);
  }
})();