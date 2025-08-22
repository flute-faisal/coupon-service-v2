import { FastifyRequest, FastifyReply } from "fastify";
import {
  CouponCreateRequestType,
  CouponResponseType,
  CouponListRequestType,
  CouponListResponseType,
  CouponStatusListRequestType,
  CouponDetailRequestType,
  CouponUpdateDeleteRequestType
} from "../schemas/coupons.schema";

export async function createCoupon(
  request: FastifyRequest<{ Body: CouponCreateRequestType["Body"] }>,
  reply: FastifyReply
): Promise<CouponResponseType> {
  const attr = request.body;
  return await request.couponService.create_coupon(attr);
}
export async function couponList(
  request: FastifyRequest<{ Querystring: CouponListRequestType["Querystring"] }>,
  reply: FastifyReply
): Promise<CouponListResponseType> {
  const attr = request.query;
  return await request.couponService.coupon_list(attr);
}
export async function specialCoupons(
  request: FastifyRequest<{ Querystring: CouponStatusListRequestType["Querystring"] }>,
  reply: FastifyReply
): Promise<CouponListResponseType> {
  const attr = request.query;
  return await request.couponService.special_list(attr);
}
export async function AdminCoupons(
  request: FastifyRequest<{ Querystring: CouponStatusListRequestType["Querystring"] }>,
  reply: FastifyReply
): Promise<CouponListResponseType> {
  const attr = request.query;
  return await request.couponService.admin_coupon_list(attr);
}
export async function couponDetail(
  request: FastifyRequest<{ Params: CouponDetailRequestType["Params"] }>,
  reply: FastifyReply
): Promise<CouponResponseType> {
  const attr = request.params;
  return await request.couponService.coupons_detail(attr);
}
export async function updateCoupon(
  request: FastifyRequest<CouponUpdateDeleteRequestType>,
  reply: FastifyReply
): Promise<CouponResponseType> {
  const attr = { ...request.body, ...request.params };
  return await request.couponService.update_coupon(attr);
}
export async function deleteCoupon(
  request: FastifyRequest<{ Params: CouponUpdateDeleteRequestType["Params"] }>,
  reply: FastifyReply
): Promise<CouponResponseType> {
  const attr = request.params;
  return await request.couponService.delete_coupon(attr);
}
