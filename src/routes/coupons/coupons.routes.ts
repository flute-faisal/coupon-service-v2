import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
    CouponListRequestType,
    CouponStatusListRequestType,
    couponListPayloadSchema
} from "../../schemas/coupons.schema";
import { couponServicePlugin } from "../../services/coupons.service";
import { couponList, specialCoupons } from "../../controllers/coupons.controller";

const couponsRouterPlugin: FastifyPluginAsyncTypebox =
    async function couponsRouterPlugin(fastify) {
        await fastify.register(couponServicePlugin);
        fastify.addHook("onRequest", fastify.authenticate);

        fastify.get<CouponListRequestType>(
            "/",
            {
                schema: {
                    ...couponListPayloadSchema,
                    tags: ["Coupon"],
                }
            },
            couponList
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
    }

export default couponsRouterPlugin;