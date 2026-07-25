const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  name:     { type: DataTypes.STRING, allowNull: false },
  email:    { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('user', 'admin', 'seller'), defaultValue: 'user' },
  phone:     { type: DataTypes.STRING },
  address:   { type: DataTypes.TEXT },
  birthdate: { type: DataTypes.DATEONLY },
});

module.exports = User;