import { QueryInterface, DataTypes } from "sequelize";
import { DB_CONSTANT } from "../constants/database.constant";

export default {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable("payment_transaction", {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      transaction_type: {
        type: DataTypes.ENUM(...Object.values(DB_CONSTANT.PAYMENT_TYPE)),
        allowNull: false,
      },
      plan_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      coupon_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      wallet_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      transaction_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      currency: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      transaction_id: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      payment_method: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM(...Object.values(DB_CONSTANT.PAYMENT_STATUS)),
        allowNull: false,
      },
      gateway_response: {
        type: DataTypes.JSON,
        allowNull: false,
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
    await queryInterface.dropTable("payment_transaction");
  }
};
