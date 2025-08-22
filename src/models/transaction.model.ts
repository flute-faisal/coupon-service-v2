import {
  Table,
  Column,
  Model,
  AllowNull,
  DataType,
  PrimaryKey,
  AutoIncrement,
  // HasMany,
} from "sequelize-typescript";
import { DB_CONSTANT } from "../constants/database.constant";

@Table({
  tableName: "payment_transaction",
  timestamps: true,
  underscored: true,
})
export default class Transaction extends Model {
  @PrimaryKey
  @AutoIncrement
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  user_id!: number;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(DB_CONSTANT.PAYMENT_TYPE)))
  transaction_type!: string;

  @AllowNull(false)
  @Column(DataType.BIGINT)
  plan_id!: number;

  @AllowNull(false)
  @Column(DataType.BIGINT)
  coupon_id!: number;

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  wallet_amount!: number;

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  transaction_amount!: number;

  @AllowNull(false)
  @Column(DataType.STRING(10))
  currency!: string;

  @AllowNull(false)
  @Column(DataType.STRING(100))
  transaction_id!: string;

  @AllowNull(false)
  @Column(DataType.STRING(100))
  payment_method!: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(DB_CONSTANT.PAYMENT_STATUS)))
  status!: string;

  @AllowNull(true)
  @Column(DataType.JSON)
  gateway_response!: string;

}