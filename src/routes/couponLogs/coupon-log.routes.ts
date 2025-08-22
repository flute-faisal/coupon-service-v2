import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";

import {
  CouponLogRequestType,
  CouponLogGetRequestType,
  couponLogPayloadSchema
} from '../../schemas/coupon-log.schema';

import { couponLogServicePlugin } from "../../services/coupon-log.service";
import { createCouponLog, getCouponLog } from "../../controllers/coupon-log.controller";


const couponLogRouterPlugin: FastifyPluginAsyncTypebox =
  async function couponLogRouterPlugin(fastify) {
    await fastify.register(couponLogServicePlugin);
    fastify.addHook("onRequest", fastify.authenticate);


    fastify.post<CouponLogRequestType>(
      "/",
      {
        schema: {
          ...couponLogPayloadSchema,
          tags: ["Couponlog"],
        }
      },
      createCouponLog
    );

    fastify.get<CouponLogGetRequestType>(
      "/",
      {
        schema: {
          ...couponLogPayloadSchema,
          tags: ["Couponlog"],
        }
      },
      getCouponLog
    );


  }

export default couponLogRouterPlugin;