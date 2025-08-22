import {
    Table,
    Column,
    Model,
    AllowNull,
    DataType,
    PrimaryKey,
    AutoIncrement,
    ForeignKey,
} from "sequelize-typescript";
import Coupon from "./coupon.model"

@Table({
    tableName: "coupon_logs",
    timestamps: true, // This will automatically handle created_at and updated_at
    underscored: true, // Converts camelCase to snake_case
})
export default class CouponLog extends Model {
    @PrimaryKey
    @AutoIncrement
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare id: number;

    @ForeignKey(() => Coupon)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    coupon_id!: number;

    @AllowNull(true)
    @Column(DataType.INTEGER)
    user_id!: number | null;

    @AllowNull(false)
    @Column(DataType.DATE)
    redeemed_at!: Date;

    @AllowNull(true)
    @Column(DataType.DECIMAL(10, 2))
    discount_amount!: number | null;
}