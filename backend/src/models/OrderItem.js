const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrderItem = sequelize.define('OrderItem', {
  productId:    { type: DataTypes.INTEGER, allowNull: true }, // FK ke Product, nullable untuk kompatibilitas order lama
  productName:  { type: DataTypes.STRING },
  productImage: { type: DataTypes.STRING },
  price:        { type: DataTypes.BIGINT },
  qty:          { type: DataTypes.INTEGER },
});

module.exports = OrderItem;