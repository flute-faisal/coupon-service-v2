import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
  RechargePlanRequestType,
  RechargePlanDetailsRequestType,
  RechargePlanListRequestType,
  RechargePlanDeleteRequestType,
  RechargePlanUpdateRequestType,
  rechargePlanRequestPayloadSchema,
  rechargePlanDetailsRequestPayloadSchema,
  rechargePlanListRequestPayloadSchema,
  rechargePlanDeleteRequestPayloadSchema,
  rechargePlanUpdateRequestPayloadSchema,
} from "../../schemas/recharge-plan.schema";

import { rechargePlanServicePlugin } from "../../services/recharge-plan.service";
import {
  addRechargePlan,
  getRechargePlanDetail,
  getRechargePlansList,
  deleteRechargePlan,
  updateRechargePlan,
} from "../../controllers/rechargePlan.controller";

const rechargeAdminPlanRouterPlugin: FastifyPluginAsyncTypebox =
  async function rechargeAdminPlanRouterPlugin(fastify) {
    await fastify.register(rechargePlanServicePlugin);
    // fastify.addHook("onRequest", fastify.authenticate);
    //add one rechargePlan
    fastify.post<RechargePlanRequestType>(
      "/",
      {
        schema: {
          ...rechargePlanRequestPayloadSchema,
          tags: ["RechargePlan"],
        },
      },
      addRechargePlan,
    );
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
    //Delete one rechargePlan
    fastify.delete<RechargePlanDeleteRequestType>(
      "/:id",
      {
        schema: {
          ...rechargePlanDeleteRequestPayloadSchema,
          tags: ["RechargePlan"],
        },
      },
      deleteRechargePlan,
    );
    //Update one rechargePlan
    fastify.put<RechargePlanUpdateRequestType>(
      "/:id",
      {
        schema: {
          ...rechargePlanUpdateRequestPayloadSchema,
          tags: ["RechargePlan"],
        },
      },
      updateRechargePlan,
    );
  }
export default rechargeAdminPlanRouterPlugin;


