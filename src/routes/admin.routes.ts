import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
// import createError from "@fastify/error";
import rechargeAdminPlanRouterPlugin from "./rechargePlan/recharge-admin.routes";
import couponsAdminRouterPlugin from "./coupons/coupons-admin.routes";

const adminRouterPlugin: FastifyPluginAsyncTypebox =
  async function adminRouterPlugin(fastify) {
    fastify.addHook("onRequest", fastify.authenticate);
    // fastify.addHook("preHandler", async function (request, _reply) {
    //   if (
    //     ![
    //       fastify.constants.APP_CONSTANT.USER_TYPE.ADMIN,
    //       fastify.constants.APP_CONSTANT.USER_TYPE.INTERNAL,
    //     ].includes(request.user.user_role)
    //   ) {
    //     const UnauthoririzedAccessError = createError(
    //       "FLT_UNAUTHORIZED_ACCESS_ERROR",
    //       "Unauthorized Access",
    //       403,
    //     );
    //     throw new UnauthoririzedAccessError();
    //   }
    // });
    fastify.register(rechargeAdminPlanRouterPlugin, { prefix: "/recharge-plan" });
    fastify.register(couponsAdminRouterPlugin, { prefix: "/coupon" });
  };

export default adminRouterPlugin;
