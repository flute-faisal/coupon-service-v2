import { Sequelize } from "sequelize-typescript";
import { Op } from "sequelize";
import Transaction from "../models/transaction.model";
import RechargePlan from "../models/recharge-plan.model";
import Coupon from "../models/coupon.model";
import CouponLog from "../models/coupon-log.model";

declare module "sequelize" {
  interface Sequelize {
    Op: typeof Op; // Attach Op to Sequelize instance
  }
}
declare module "fastify" {
  interface FastifyInstance {
    sequelize: Sequelize;
    models: {
      Transaction: typeof Transaction;
      RechargePlan: typeof RechargePlan;
      Coupon: typeof Coupon;
      CouponLog: typeof CouponLog;
    };
  }
}
