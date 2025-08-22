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

@Table({
    tableName: "coupons",
    timestamps: true, // Handles created_at and updated_at automatically
    underscored: true, // Converts camelCase to snake_case
})
export default class Coupon extends Model {
    @PrimaryKey
    @AutoIncrement
    @AllowNull(true)
    @Column(DataType.INTEGER)
    declare id: number;

    @AllowNull(true)
    @Column(DataType.STRING(255))
    code!: string | null;

    @AllowNull(false)
    @Column(DataType.STRING(255))
    description!: string;

    @AllowNull(false)
    @Column(DataType.ENUM('percentage', 'fixed_amount'))
    discount_type!: 'percentage' | 'fixed_amount';

    @AllowNull(false)
    @Column(DataType.INTEGER)
    discount_value!: number;

    @AllowNull(false)
    @Column(DataType.INTEGER)
    minimum_order_amount!: number;

    @AllowNull(true)
    @Column(DataType.INTEGER)
    usage_count!: number | null;

    @AllowNull(true)
    @Column(DataType.DATE)
    start_date!: Date | null;

    @AllowNull(true)
    @Column(DataType.DATE)
    end_date!: Date | null;

    @AllowNull(false)
    @Default(true)
    @Column(DataType.BOOLEAN)
    is_active!: boolean;

    @AllowNull(false)
    @Column(DataType.ENUM('extra', 'special'))
    coupon_type!: 'extra' | 'special';
}