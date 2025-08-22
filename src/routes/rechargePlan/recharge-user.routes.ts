import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
  RechargePlanDetailsRequestType,
  RechargePlanListRequestType,
  rechargePlanDetailsRequestPayloadSchema,
  rechargePlanListRequestPayloadSchema,
} from "../../schemas/recharge-plan.schema";

import { rechargePlanServicePlugin } from "../../services/recharge-plan.service";
import {
  getRechargePlanDetail,
  getRechargePlansList,
} from "../../controllers/rechargePlan.controller";

const rechargeUserPlanRouterPlugin: FastifyPluginAsyncTypebox =
  async function rechargeUserPlanRouterPlugin(fastify) {
    await fastify.register(rechargePlanServicePlugin);
    // fastify.addHook("onRequest", fastify.authenticate);


    //Get one rechargePlan detail
    fastify.get<RechargePlanDetailsRequestType>(
      "/:id",
      {
        schema: {
          ...rechargePlanDetailsRequestPayloadSchema,
          tags: ["RechargePlan"],
        },
      },
      getRechargePlanDetail,
    );
    //Get all rechargePlans list
    fastify.get<RechargePlanListRequestType>(
      "/list",
      {
        schema: {
          ...rechargePlanListRequestPayloadSchema,
          tags: ["RechargePlan"],
        },
      },
      getRechargePlansList,
    );
  }
export default rechargeUserPlanRouterPlugin;


