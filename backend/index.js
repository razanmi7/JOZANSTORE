const express = require('express');
const cors    = require('cors');
const path    = require('path');
require('dotenv').config();

const sequelize = require('./src/config/database');
require('./src/models/index');

const app = express();
app.use(cors());

// Naikkan limit JSON supaya tidak 431 untuk request lain
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve folder uploads sebagai file statis
// Gambar yang diupload bisa diakses di: http://localhost:3000/uploads/namafile.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth',     require('./src/routes/auth'));
app.use('/api/products', require('./src/routes/products'));
app.use('/api/orders',   require('./src/routes/orders'));
app.use('/api/admin',    require('./src/routes/admin'));
app.use('/api/reviews',  require('./src/routes/reviews'));

app.get('/', (req, res) => res.json({ message: 'Jozan Store API berjalan!' }));

sequelize.authenticate()
  .then(() => {
    console.log('Database terhubung!');
    return sequelize.sync();
  })
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server berjalan di http://localhost:${process.env.PORT}`);
    });
  })
  .catch(err => console.error('Gagal konek database:', err));