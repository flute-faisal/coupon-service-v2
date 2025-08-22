import { QueryInterface, DataTypes } from "sequelize";
import { DB_CONSTANT } from "../constants/database.constant";

export default {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable("recharge_plans", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      coupon_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      plan_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      discount: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      final_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
      },
      currency: {
        type: DataTypes.ENUM(...Object.values(DB_CONSTANT.CURRENCY)),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM(...Object.values(DB_CONSTANT.PLAN_STATUS)),
        allowNull: false,
      },
      promotional_heading: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    });
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable("recharge_plans");
  },
}