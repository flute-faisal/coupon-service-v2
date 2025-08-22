import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable('coupon_logs', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      coupon_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'coupons',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      redeemed_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
      discount_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      }
    });

    // Add index for better performance
    await queryInterface.addIndex('coupon_logs', ['coupon_id']);
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable('coupon_logs');
  }
};