import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
  CouponCreateRequestType,
  CouponStatusListRequestType,
  CouponDetailRequestType,
  CouponUpdateDeleteRequestType,
  couponPayloadSchema,
  couponListPayloadSchema,
  couponByIdPayloadSchema,
  couponUpdateByIdPayloadSchema
} from "../../schemas/coupons.schema";

import { couponServicePlugin } from "../../services/coupons.service";
import { AdminCoupons, couponDetail, createCoupon, deleteCoupon, specialCoupons, updateCoupon } from "../../controllers/coupons.controller";

const couponsAdminRouterPlugin: FastifyPluginAsyncTypebox =
  async function couponsAdminRouterPlugin(fastify) {
    await fastify.register(couponServicePlugin);
    fastify.addHook("onRequest", fastify.authenticate);

    fastify.post<CouponCreateRequestType>(
      "/create",
      {
        schema: {
          ...couponPayloadSchema,
          tags: ["Coupon"],
        }
      },
      createCoupon
    );
    fastify.get<CouponStatusListRequestType>(
      "/",
      {
        schema: {
          ...couponListPayloadSchema,
          tags: ["Coupon"],
        }
      },
      AdminCoupons
    );
    fastify.get<CouponStatusListRequestType>(
      "/special",
      {
        schema: {
          ...couponListPayloadSchema,
          tags: ["Coupon"],
        }
      },
      specialCoupons
    );
    fastify.get<CouponDetailRequestType>(
      "/:coupon_id",
      {
        schema: {
          ...couponByIdPayloadSchema,
          tags: ["Coupon"],
        }
      },
      couponDetail
    );
    fastify.put<CouponUpdateDeleteRequestType>(
      "/:coupon_id",
      {
        schema: {
          ...couponUpdateByIdPayloadSchema,
          tags: ["Coupon"],
        }
      },
      updateCoupon
    );
    fastify.delete<CouponUpdateDeleteRequestType>(
      "/:coupon_id",
      {
        schema: {
          ...couponByIdPayloadSchema,
          tags: ["Coupon"],
        }
      },
      deleteCoupon
    );

  }

export default couponsAdminRouterPlugin;