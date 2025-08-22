import { FastifyRequest, FastifyReply } from "fastify";
import {
  CouponLogRequestType,
  CouponLogResponseType,
  CouponLogGetRequestType,
  CouponLogGetResponseType
} from '../schemas/coupon-log.schema';

export async function createCouponLog(
  request: FastifyRequest<CouponLogRequestType>,
  reply: FastifyReply
): Promise<CouponLogResponseType> {
  const attr = request.body;
  return await request.couponLogService.create_coupon_log(attr);
}
export async function getCouponLog(
  request: FastifyRequest<CouponLogGetRequestType>,
  reply: FastifyReply
): Promise<CouponLogGetResponseType> {
  const attr = request.params;
  return await request.couponLogService.get_coupon_log(attr);
}
