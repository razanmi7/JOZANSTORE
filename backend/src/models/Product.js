const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  name:         { type: DataTypes.STRING, allowNull: false },
  price:        { type: DataTypes.BIGINT, allowNull: false },
  originalPrice:{ type: DataTypes.BIGINT },
  badge:        { type: DataTypes.STRING },
  category:     { type: DataTypes.STRING, allowNull: false },
  subCategory:  { type: DataTypes.STRING },
  image: { type: DataTypes.TEXT('long') },
  description:  { type: DataTypes.TEXT },
  stock:        { type: DataTypes.INTEGER, defaultValue: 100 },
  userId:       { type: DataTypes.INTEGER, allowNull: true }, // pemilik produk (seller). null = produk lama/umum
});

module.exports = Product;