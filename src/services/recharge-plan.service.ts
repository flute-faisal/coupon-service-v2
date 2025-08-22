import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

import {
  RechargePlanRequestType,
  RechargePlanDetailsRequestType,
  RechargePlanListResponsePayloadType,
  RechargePlanDeleteRequestType,
  RechargePlanResponsePayloadType,
  RechargePlanListRequestType,
  RechargePlanUpdateRequestType,
} from "../schemas/recharge-plan.schema";

import createError from "@fastify/error";
import { ResourceNotExistedError } from "../utils/error-helper";

export interface IRechargePlanService {
  add_recharge_plan: (attr: RechargePlanRequestType["Body"]) => Promise<RechargePlanResponsePayloadType>;
  recharge_plan_detail: (attr: RechargePlanDetailsRequestType["Params"],) => Promise<RechargePlanResponsePayloadType>;
  recharge_plan_list: (attr: RechargePlanListRequestType["Querystring"],) => Promise<RechargePlanListResponsePayloadType>;
  recharge_plan_delete: (attr: RechargePlanDeleteRequestType["Params"],) => Promise<RechargePlanResponsePayloadType>;
  recharge_plan_update: (attr: RechargePlanUpdateRequestType["Params"] & RechargePlanUpdateRequestType["Body"],) => Promise<RechargePlanResponsePayloadType>;
}

export const rechargePlanServicePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const rechargePlanService: IRechargePlanService = {
      add_recharge_plan: async function add_recharge_plan(data) {
        const records = await fastify.models.RechargePlan.create(data);
        if (!records) {
          throw new (createError(
            "FLT_INTERNAL_ERROR",
            "INTERNAL SERVER ERORR!",
            404,
          ))();
        }
        return {
          message: "RechargePlan is added successfully",
          record: records.toJSON(),
        };
      },
      recharge_plan_detail: async function recharge_plan_detail(data) {
        const records = await fastify.models.RechargePlan.findOne({
          where: { id: data.id },
        });
        if (!records) {
          throw new ResourceNotExistedError();
        }
        return {
          message: "RechargePlan is fetched successfully",
          record: records.toJSON(),
        };
      },
      recharge_plan_list: async function recharge_plan_list(data) {
        const { page = 1, size = 10, ...whereCondition } = data;
        const offset = (page - 1) * size;
        // const records = await fastify.models.RechargePlan.findAll({ where: data });
        const { count: total_count, rows: records } = await fastify.models.RechargePlan.findAndCountAll({
          where: whereCondition,
          limit: size,
          offset,
        });
        const total_page = Math.ceil(total_count / size);
        return {
          message: "RechargePlan list fetched successfully",
          records: records.map((r: any) => r.toJSON ? r.toJSON() : r),
          metadata: {
            total_count,
            total_page,
            current_page: page,
            current_size: size,
          },
        };
      },
      recharge_plan_delete: async function recharge_plan_delete(data) {
        const records = await fastify.models.RechargePlan.destroy({
          where: { id: data.id },
        });
        if (!records) {
          throw new ResourceNotExistedError();
        }
        return {
          message: "RechargePlan is deleted successfully",
          record: null,
        };
      },
      recharge_plan_update: async function recharge_plan_update(data) {
        const records = await fastify.models.RechargePlan.update(data, {
          where: { id: data.id },
        });
        if (!records) {
          throw new ResourceNotExistedError();
        }
        return {
          message: "RechargePlan is updated successfully",
          record: null,
        };
      },
    }
    fastify.decorateRequest("rechargePlanService", {
      getter: () => rechargePlanService
    });
  },
);
