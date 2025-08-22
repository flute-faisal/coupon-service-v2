import { FastifyReply, FastifyRequest } from "fastify";
import {
  RechargePlanRequestType,
  RechargePlanDetailsRequestType,
  RechargePlanListRequestType,
  RechargePlanDeleteRequestType,
  RechargePlanUpdateRequestType,
  RechargePlanResponsePayloadType,
  RechargePlanListResponsePayloadType,
} from "../schemas/recharge-plan.schema";

export async function addRechargePlan(
  request: FastifyRequest<RechargePlanRequestType>,
  _reply: FastifyReply,
): Promise<RechargePlanResponsePayloadType> {
  const attr = request.body;
  return await request.rechargePlanService.add_recharge_plan(attr);
}

export async function getRechargePlanDetail(
  request: FastifyRequest<RechargePlanDetailsRequestType>,
  _reply: FastifyReply,
): Promise<RechargePlanResponsePayloadType> {
  const attr = request.params;
  return await request.rechargePlanService.recharge_plan_detail(attr);
}

export async function getRechargePlansList(
  request: FastifyRequest<RechargePlanListRequestType>,
  _reply: FastifyReply,
): Promise<RechargePlanListResponsePayloadType> {
  const attr = request.query;
  return await request.rechargePlanService.recharge_plan_list(attr);
}

export async function deleteRechargePlan(
  request: FastifyRequest<RechargePlanDeleteRequestType>,
  _reply: FastifyReply,
): Promise<RechargePlanResponsePayloadType> {
  const attr = request.params;
  return await request.rechargePlanService.recharge_plan_delete(attr);
}

export async function updateRechargePlan(
  request: FastifyRequest<RechargePlanUpdateRequestType>,
  _reply: FastifyReply,
): Promise<RechargePlanResponsePayloadType> {
  const attr = { ...request.params, ...request.body };
  return await request.rechargePlanService.recharge_plan_update(attr);
}
