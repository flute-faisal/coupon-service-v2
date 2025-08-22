import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { APP_CONSTANT } from "../constants/app.constant";

const Sequelize = require("sequelize");
const { Op } = Sequelize

import {
  CouponCreateRequestType,
  CouponResponseType,
  CouponListRequestType,
  CouponListResponseType,
  CouponStatusListRequestType,
  CouponDetailRequestType,
  CouponUpdateDeleteRequestType
} from "../schemas/coupons.schema";
import Coupon from "../models/coupon.model";

export interface ICouponService {
  create_coupon: (data: CouponCreateRequestType["Body"]) => Promise<CouponResponseType>;
  coupon_list: (data: CouponListRequestType["Querystring"]) => Promise<CouponListResponseType>;
  special_list: (data: CouponStatusListRequestType["Querystring"]) => Promise<CouponListResponseType>;
  admin_coupon_list: (data: CouponStatusListRequestType["Querystring"]) => Promise<CouponListResponseType>;
  coupons_detail: (data: CouponDetailRequestType["Params"]) => Promise<CouponResponseType>;
  update_coupon: (data: CouponUpdateDeleteRequestType["Params"] & CouponUpdateDeleteRequestType["Body"]) => Promise<CouponResponseType>;
  delete_coupon: (data: CouponUpdateDeleteRequestType["Params"]) => Promise<CouponResponseType>;
}

export const couponServicePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const couponService: ICouponService = {
      create_coupon: async function create_coupon(data) {
        try {
          if (data.code) {
            const existingCoupon = await Coupon.findOne({
              where: { code: data.code }
            });
            if (existingCoupon) {
              return {
                message: "Coupon code already exists",
                record: null
              }
            }
          }
          const coupon = await Coupon.create(data);
          if (!coupon) {
            return {
              message: "interal error",
              record: null,
            }
          }
          return {
            message: "Coupon added successfully",
            record: {
              ...coupon.get({ plain: true }),
              start_date: coupon.start_date?.toISOString() || null,
              end_date: coupon.end_date?.toISOString() || null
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
      coupon_list: async function coupon_list(data) {
        try {
          const current_page = Number(data.page) || 1;
          const current_size = Number(data.size) || 10;
          const offset = (current_page - 1) * current_size;

          const { count: total_count, rows: records } = await fastify.models.Coupon.findAndCountAll({
            where: { is_active: true },
            limit: current_size,
            offset,
            order: [['created_at', 'DESC']] // Optional: sort by newest
          });

          if (records.length == 0) {
            return {
              message: "Coupon list is empty",
              records: [],
              metadata: {
                total_count: 0,
                total_page: 0,
                current_page,
                current_size
              }
            };
          }
          // Get total count for pagination
          const total_page = Math.ceil(total_count / current_size);
          return {
            message: "Coupon list fetched successfullly",
            records: records.map((coupon: any) => ({
              ...coupon.get({ plain: true }),
              start_date: coupon.start_date ? coupon.start_date.toISOString() : null,
              end_date: coupon.end_date ? coupon.end_date.toISOString() : null
            })),
            metadata: {
              total_count,
              total_page,
              current_page,
              current_size
            }
          };
        }
        catch (error) {
          console.error("Error in coupon_list service:", error);
          return {
            message: "Error fetching coupons",
            records: [],
            metadata: {
              total_count: 0,
              total_page: 0,
              current_page: 0,
              current_size: 0
            }
          };
        }
      },
      special_list: async function special_list(data) {
        try {
          const current_page = Number(data.page) || 1;
          const current_size = Number(data.size) || 10;
          const offset = (current_page - 1) * current_size;


          // Build where conditions
          const whereConditions: any = { coupon_type: APP_CONSTANT.COUPON_TYPE.SPECIAL };

          if (data.is_active !== undefined) {
            whereConditions.is_active = data.is_active;
          }

          // Get coupons with pagination
          const { count: total_count, rows: records } = await Coupon.findAndCountAll({
            where: whereConditions,
            limit: current_size,
            offset: offset,
            order: [['created_at', 'DESC']]
          });
          if (records.length == 0) {
            return {
              message: "Coupon list is empty",
              records: [],
              metadata: {
                total_count: 0,
                total_page: 0,
                current_page,
                current_size
              }
            };
          }
          // Get total count for pagination
          const total_page = Math.ceil(total_count / current_size);

          return {
            message: "Special coupons fetched successfullly",
            records: records.map((coupon: any) => ({
              ...coupon.get({ plain: true }),
              start_date: coupon.start_date ? coupon.start_date.toISOString() : null,
              end_date: coupon.end_date ? coupon.end_date.toISOString() : null
            })),
            metadata: {
              total_count,
              total_page,
              current_page,
              current_size
            }
          };
        } catch (error) {
          console.error("Error in special_coupons service:", error);
          return {
            message: "Error fetching special coupons",
            records: [],
            metadata: {
              total_count: 0,
              total_page: 0,
              current_page: 0,
              current_size: 0
            }
          };
        }
      },
      admin_coupon_list: async function admin_coupon_list(data) {
        try {
          const current_page = Number(data.page) || 1;
          const current_size = Number(data.size) || 10;
          const offset = (current_page - 1) * current_size;


          // Build where conditions
          const whereConditions: any = {};

          if (data.is_active !== undefined) {
            whereConditions.is_active = data.is_active;
          }

          // Get coupons with pagination
          const { count: total_count, rows: records } = await Coupon.findAndCountAll({
            where: whereConditions,
            limit: current_size,
            offset: offset,
            order: [['created_at', 'DESC']]
          });
          if (records.length == 0) {
            return {
              message: "Coupon list is empty",
              records: [],
              metadata: {
                total_count: 0,
                total_page: 0,
                current_page,
                current_size
              }
            };
          }
          // Get total count for pagination
          const total_page = Math.ceil(total_count / current_size);

          return {
            message: "Admin coupons fetched successfullly",
            records: records.map((coupon: any) => ({
              ...coupon.get({ plain: true }),
              start_date: coupon.start_date ? coupon.start_date.toISOString() : null,
              end_date: coupon.end_date ? coupon.end_date.toISOString() : null
            })),
            metadata: {
              total_count,
              total_page,
              current_page,
              current_size
            }
          };
        } catch (error) {
          console.error("Error in admin_coupons service:", error);
          return {
            message: "Error fetching admin coupons",
            records: [],
            metadata: {
              total_count: 0,
              total_page: 0,
              current_page: 0,
              current_size: 0
            }
          };
        }
      },
      coupons_detail: async function coupons_detail(data) {
        try {
          const coupon_id = Number(data.coupon_id);
          const coupon = await Coupon.findByPk(coupon_id);
          if (!coupon) {
            return {
              message: "Coupon does not exists",
              record: null
            }
          }
          const plainCoupon = coupon.get({ plain: true });
          return {
            message: "Coupon detail fetched successfully",
            record: {
              ...plainCoupon,
              start_date: plainCoupon.start_date ? plainCoupon.start_date.toISOString() : null,
              end_date: plainCoupon.end_date ? plainCoupon.end_date.toISOString() : null
            }
          }
        } catch (error) {
          console.log("Error fetching details: ", error);
          return {
            message: "Internal server error",
            record: null
          }
        }
      },
      update_coupon: async function update_coupon(data) {
        try {
          const { coupon_id, ...updateData } = data;
          //Find the coupon by id
          const coupon = await Coupon.findByPk(coupon_id);
          if (!coupon) {
            return {
              message: "Coupon doesn't exist",
              record: null
            }
          }
          // Check if code already exists (excluding current coupon)
          if (updateData.code) {
            const existingCoupon = await Coupon.findOne({
              where: {
                code: updateData.code,
                id: {
                  [Op.not]: coupon_id
                }
              }
            });
            if (existingCoupon) {
              return {
                message: "Coupon code already exists",
                record: null
              };
            }
          }
          await coupon.update(updateData);
          await coupon.reload();
          return {
            message: "Coupon updated successfully",
            record: {
              ...coupon.get({ plain: true }),
              start_date: coupon.start_date?.toISOString() || null,
              end_date: coupon.end_date?.toISOString() || null
            }
          };
        } catch (error) {
          console.error("Error in update_coupon service:", error);
          return {
            message: "Internal server error",
            record: null
          };
        }
      },
      delete_coupon: async function delete_coupon(data) {
        try {
          const coupon_id = Number(data.coupon_id);
          const coupon = await Coupon.findByPk(coupon_id);
          if (!coupon) {
            return {
              message: "Coupon does not exists",
              record: null
            }
          }
          await coupon.destroy();
          const plainCoupon = coupon.get({ plain: true });
          return {
            message: "Coupon is Deleted successfully",
            record: {
              ...plainCoupon,
              start_date: plainCoupon.start_date ? plainCoupon.start_date.toISOString() : null,
              end_date: plainCoupon.end_date ? plainCoupon.end_date.toISOString() : null
            }
          }
        } catch (error) {
          console.log("Error deleting details: ", error);
          return {
            message: "Internal server error",
            record: null
          }
        }
      }
    };
    // Decorate fastify with couponService
    // fastify.decorate('couponService', couponService);
    fastify.decorateRequest("couponService", {
      getter: () => couponService,
    });
  }
)
