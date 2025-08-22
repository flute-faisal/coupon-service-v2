import { FastifyTypebox } from "../utils/exit-handler";
import { UsersType } from "../schemas/common.schema";
import { ICommonHelper } from "../utils/common-helper";
import { IAwsS3Client } from "../plugins/aws-s3.plugin";
import { IConstants } from "../plugins/constant.plugin";
import { EnvConfigType } from "../schemas/env.schema";
import { IRechargePlanService } from "../services/recharge-plan.service";
import { ITransactionService } from "../services/transaction.service";
import { ICouponService } from "../services/coupons.service";
import { ICouponLogService } from "../services/coupon-log.service";
import Razorpay from "razorpay";


declare module "fastify" {
  interface FastifyInstance {
    commonHelperService: ICommonHelper;
    awsS3Client: IAwsS3Client;
    constants: IConstants;
    config: EnvConfigType;
    razorPayInstance: Razorpay; // Add Razorpay instance to Fastify instance
  }
  interface FastifyRequest {
    server: FastifyTypebox; // TypeScript will infer that `this` is the Fastify instance.
    rechargePlanService: IRechargePlanService;
    transactionService: ITransactionService;
    couponService: ICouponService;
    couponLogService: ICouponLogService;
  }
}
declare module "@fastify/jwt" {
  interface FastifyJWT {
    user: UsersType; // Use the custom User type here
  }
}
