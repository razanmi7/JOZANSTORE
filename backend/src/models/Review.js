const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Review = sequelize.define('Review', {
  userId:    { type: DataTypes.INTEGER, allowNull: false },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  rating:    { type: DataTypes.INTEGER, allowNull: false }, // 1-5
  comment:   { type: DataTypes.TEXT, allowNull: false },
});

module.exports = Review;