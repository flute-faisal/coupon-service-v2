import { QueryInterface, DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface: QueryInterface) {
    // Discount aur final_price columns ko remove karo
    await queryInterface.removeColumn('recharge_plans', 'discount');
    await queryInterface.removeColumn('recharge_plans', 'final_price');
  },

  async down(queryInterface: QueryInterface) {
    // Rollback ke liye columns wapas add karo
    await queryInterface.addColumn('recharge_plans', 'discount', {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0
    });

    await queryInterface.addColumn('recharge_plans', 'final_price', {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    });
  }
};
