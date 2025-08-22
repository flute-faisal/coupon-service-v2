import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  async up(queryInterface: QueryInterface) {
    await queryInterface.changeColumn('payment_transaction', 'gateway_response', {
      type: DataTypes.TEXT, // Ya jo bhi type hai tumhara
      allowNull: true, // NULL allow karo
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.changeColumn('payment_transaction', 'gateway_response', {
      type: DataTypes.TEXT,
      allowNull: false, // Wapas NOT NULL kar do
    });
  }
};