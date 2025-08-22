import { FastifyTypebox } from "../utils/exit-handler";
import adminRouterPlugin from "./admin.routes";
import rechargeUserPlanRouterPlugin from "./rechargePlan/recharge-user.routes";
import paymentRouterPlugin from "./payment/payment.routes";
import couponsRouterPlugin from "./coupons/coupons.routes";
import couponLogRouterPlugin from "./couponLogs/coupon-log.routes";

export async function routers(api: FastifyTypebox) {
  api.register(adminRouterPlugin, { prefix: "/admin" });
  api.register(rechargeUserPlanRouterPlugin, { prefix: "/recharge-plan" });
  api.register(paymentRouterPlugin, { prefix: "/payment-route" });
  api.register(couponsRouterPlugin, { prefix: "/coupon" });
  api.register(couponLogRouterPlugin, { prefix: "/coupon-log" });
}
