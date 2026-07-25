const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  orderNumber:   { type: DataTypes.STRING, unique: true },
  status:        { type: DataTypes.ENUM('menunggu_konfirmasi','menunggu','dikemas','dikirim','selesai','dibatalkan'), defaultValue: 'menunggu' },
  total:         { type: DataTypes.BIGINT },
  shippingMethod:{ type: DataTypes.STRING },
  shippingCost:  { type: DataTypes.BIGINT, defaultValue: 0 },
  paymentMethod: { type: DataTypes.STRING },
  rcvName:       { type: DataTypes.STRING },
  rcvPhone:      { type: DataTypes.STRING },
  rcvAddress:    { type: DataTypes.TEXT },
  rcvCity:       { type: DataTypes.STRING },
  rcvPostal:     { type: DataTypes.STRING },
  rcvNote:       { type: DataTypes.STRING },
});

module.exports = Order;