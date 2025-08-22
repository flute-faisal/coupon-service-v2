import {
  Table,
  Column,
  Model,
  AllowNull,
  DataType,
  PrimaryKey,
  AutoIncrement,
  Default,
} from "sequelize-typescript";
import { DB_CONSTANT } from "../constants/database.constant";

@Table({
  tableName: "recharge_plans",
  timestamps: true,
  underscored: true,
})
export default class RechargePlan extends Model {
  @PrimaryKey
  @AutoIncrement
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(true)
  @Column(DataType.INTEGER)
  coupon_id!: number;

  @AllowNull(false)
  @Column(DataType.STRING(100))
  plan_name!: string;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  price!: number;

  @AllowNull(false)
  @Default("INR")
  @Column(DataType.ENUM(...Object.values(DB_CONSTANT.CURRENCY)))
  currency!: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(DB_CONSTANT.PLAN_STATUS)))
  status!: string;

  @AllowNull(true)
  @Column(DataType.STRING(100))
  promotional_heading!: string;

}