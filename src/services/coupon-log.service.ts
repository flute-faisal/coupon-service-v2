import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

import {
  CouponLogRequestType,
  CouponLogResponseType,
  CouponLogGetRequestType,
  CouponLogGetResponseType
} from '../schemas/coupon-log.schema';

export interface ICouponLogService {
  create_coupon_log: (data: CouponLogRequestType["Body"]) => Promise<CouponLogResponseType>;
  get_coupon_log: (data: CouponLogGetRequestType["Params"]) => Promise<CouponLogGetResponseType>;
}

export const couponLogServicePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const couponLogService: ICouponLogService = {
      create_coupon_log: async function create_coupon_log(data) {
        try {
          const coupon = await fastify.models.Coupon.findByPk(data.coupon_id);
          if (!coupon) {
            return {
              message: "coupon does not exist",
              record: null,
            }
          }
          const couponlog = await fastify.models.CouponLog.create(data);
          if (!couponlog) {
            return {
              message: "coupon is not in used",
              record: null,
            }
          }
          return {
            message: "Couponlog added successfully",
            record: {
              ...couponlog.get({ plain: true }),
            }
          }
        } catch (error) {
          console.log("Error creating coupon: ", error);
          return {
            message: "Internal server error",
            record: null
          }
        }
      },
      get_coupon_log: async function get_coupon_log(data) {
        try {
          const couponlog = await fastify.models.CouponLog.findAll({
            where: {
              coupon_id: data.coupon_id,
            }
          });
          // Map to plain objects and filter out records with null user_id
          const records = couponlog
            .map((log: any) => log.get({ plain: true }))
            .filter((log: any) => log.user_id !== null);

          const total_count = records.length;
          const total_page = 1;
          const current_page = 1;
          const current_size = records.length;

          if (records.length === 0) {
            return {
              message: "Coupon is not used yet",
              records: [],
              metadata: {
                total_count,
                total_page,
                current_page,
                current_size,
              }
            }
          }
          return {
            message: "Coupon log is fetched successfully",
            records: records,
            metadata: {
              total_count,
              total_page,
              current_page,
              current_size,
            }
          }
        } catch (error) {
          console.log("Error creating couponlog: ", error);
          return {
            message: "Internal server error",
            records: [],
            metadata: {
              total_count: 0,
              total_page: 0,
              current_page: 0,
              current_size: 0,
            }
          }
        }
      }
    };
    fastify.decorateRequest("couponLogService", {
      getter: () => couponLogService,
    })
  }
)