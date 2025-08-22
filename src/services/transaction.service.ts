import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
const Sequelize = require("sequelize");
const { Op } = Sequelize
import moment from "moment";
import { DB_CONSTANT } from "../constants/database.constant";

import {
  PaymentVerificationRequestType,
  AdminPaymentListRequestType,
  UserPaymentListRequestType,
  AdminPaymentListResponsePayloadType,
  PrepaymentAmountResponseType,
  AdminDashboardResponsePayloadType,
  InitialPaymentRequestType,
  InitialPaymentResponseType,
  TransactionRecord
} from "../schemas/transaction.schema";

import createError from "@fastify/error";
import { ResourceNotExistedError } from "../utils/error-helper";

export interface ITransactionService {
  initialPayment: (data: InitialPaymentRequestType["Body"], user: any) => Promise<InitialPaymentResponseType>;
  verify_payment: (attr: PaymentVerificationRequestType['Body']) => Promise<any>;
  admin_payment_list: (attr: AdminPaymentListRequestType["Querystring"]) => Promise<AdminPaymentListResponsePayloadType>;
  user_payment_list: (attr: UserPaymentListRequestType["Querystring"] & { user: any }) => Promise<AdminPaymentListResponsePayloadType>;
  calculatePrepayment: (amount: number) => Promise<PrepaymentAmountResponseType>;
  admin_dashboard_data: () => Promise<AdminDashboardResponsePayloadType>;
}
async function getGst(amount: any, gstPercent: any) {
  try {
    amount = parseFloat(amount).toFixed(2);
    // const gstpercent = amount * (gstPercent / 100);
    const actualAmount = parseFloat(amount);

    const GstAmount = (amount * (gstPercent / 100)).toFixed(2);
    let totalAmount;

    totalAmount = parseFloat(amount) + parseFloat(GstAmount);
    return { status: true, actualAmount, GstAmount, totalAmount };
  } catch (e) {
    return {
      status: false,
      message: (e as Error).message,
      data: null,
    };
  }
}
export const transactionServicePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const transactionService: ITransactionService = {
      // Initial payment function
      initialPayment: async function initialPayment(data, user) {
        try {
          // const { userId, auth_token: token } = user;
          const { userId } = user;
          // 1. User wallet balance check
          console.log("before user wallet balance check....................................");
          let userWallet = 200;
          try {
            // const userWalletResponse = await fastify.axios.base.get(
            //   `${fastify.config.BASE_URL}/user/profile/user-wallet-balance/`,
            //   { headers: { Authorization: `Bearer ${token}` } }
            // );
            console.log("after user wallet balance check.....................................");
            // userWallet = userWalletResponse?.data?.data?.wallet_balance || 0;
          } catch (error) {
            console.error("Error fetching user wallet balance:", error);
          }
          //2. Recharge plan validation 
          if (data.plan_id && data.transaction_type === DB_CONSTANT.PAYMENT_TYPE.RECHARGE) {
            const recharge = await fastify.models.RechargePlan.findOne({
              where: {
                id: data.plan_id,
                status: DB_CONSTANT.PLAN_STATUS.ACTIVE,
              },
            });
            if (!recharge) {
              throw new (createError("INVALID_RECHARGE_PLAN", "Invalid Recharge plan", 400))();
            }
          }
          //3. GST calculation
          const gstAmount = await getGst(data.transaction_amount, 18);
          if (!gstAmount.status) {
            throw new (createError("GST_CALCULATION_ERROR", gstAmount.message ?? "GST calculation error", 500))();
          }
          //4. Razorpay order creation
          // const options = {
          //   amount: (gstAmount.totalAmount ?? 0) * 100, // Convert to paise
          //   currency: data.currency || "INR",
          // };

          // const order = await fastify.razorPayInstance.orders.create(options);
          // if (!order || !order.id) {
          //   throw new (createError("ORDER_CREATION_ERROR", "Failed to create Razorpay order", 500))();
          // }

          //5. Create transaction record
          const payload = {
            user_id: userId,
            transaction_amount: data.transaction_amount,
            transaction_type: data.transaction_type,
            wallet_amount: userWallet,
            // transaction_id: order.id ?? "0",
            transaction_id: "2",
            plan_id: data.plan_id,
            coupon_id: data.coupon_id,
            currency: data.currency,
            payment_method: data.payment_method,
            status: DB_CONSTANT.PAYMENT_STATUS.PENDING,
          }

          const payment = await fastify.models.Transaction.create(payload);
          if (!payment) {
            throw new (createError("PAYMENT_CREATION_ERROR", "Failed to create payment record", 500))();
          }
          return {
            message: "Payment initiated successfully",
            record: {
              ...(payment.toJSON() as TransactionRecord),
              razorpay_order_id: "2",
              amount: gstAmount.totalAmount ?? 0,
              gateway_response: payment.gateway_response || {}
            }
          };
        } catch (error) {
          console.error("Payment error:", error);
          throw new (createError("PAYMENT_INITIATION_ERROR", (error instanceof Error ? error.message : String(error)), 500))();
        }
      },
      verify_payment: async function verify_payment(data) {
        const {
          id,
          status,
          // gateway_response 
        } = data;
        // const crypto = require('crypto');

        const payment = await fastify.models.Transaction.findOne({
          where: { id },
        });

        if (!payment) {
          throw new ResourceNotExistedError("Invalid payment transaction");
        }

        if (payment.status === DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL) {
          return {
            message: "Payment transaction is already done",
            record: payment.toJSON(),
          };
        }
        if (status === DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL) {
          // Signature verification
          // const generated_signature = crypto
          //   .createHmac("sha256", process.env.RAZOR_PAY_KEY_SECRET)
          //   .update(
          //     `${gateway_response.razorpay_order_id}|${gateway_response.razorpay_payment_id}`
          //   )
          //   .digest("hex");

          // if (generated_signature !== gateway_response.razorpay_signature) {
          //   throw new (createError("INVALID_SIGNATURE", "Invalid Signature", 400))();
          // }

          // Update payment status
          await payment.update({ status });

          if (payment.transaction_type === DB_CONSTANT.PAYMENT_TYPE.RECHARGE) {
            // Handle wallet recharge
            // const walletTransaction = {
            //   user_id: payment.user_id,
            //   amount: payment.transaction_amount,
            //   transaction_type: "credit",
            //   type: "recharge",
            //   status: "successful",
            //   reference_id: payment.id,
            //   description: "Recharge",
            // };

            // await fastify.axios.base.post(
            //   `${fastify.config.BASE_URL}/user/profile/user-wallet-transactions`,
            //   walletTransaction
            // );

            // Handle coupon if exists
            if (payment.coupon_id) {
              const couponRes = await fastify.models.Coupon.findOne({
                where: { id: payment.coupon_id }
              })
              if (!couponRes) {
                return {
                  message: 'invalid coupon',
                  record: null
                }
              }
              // const coupon = couponRes;
              // const amount = coupon.discount_type === "percentage"
              //   ? payment.transaction_amount * (coupon.discount_value / 100)
              //   : coupon.discount_value;

              // const couponTransaction = {
              //   user_id: payment.user_id,
              //   amount: amount,
              //   transaction_type: "credit",
              //   type: "coupon",
              //   status: "successful",
              //   reference_id: payment.id,
              //   description: "Cashback",
              // };

              // await fastify.axios.base.post(
              //   `${fastify.config.BASE_URL}/user/profile/user-wallet-transactions`,
              //   couponTransaction
              // );
            }

            // Get updated wallet balance
            // const walletRes = await fastify.axios.base.get(
            //   `${fastify.config.BASE_URL}/user/profile/user-wallet-balance/${payment.user_id}`,
            //   { headers: { Authorization: `Bearer ${fastify.config.INTERNAL_TOKEN}` } }
            // );
            const wallet_balance = 200;
            return {
              message: "Wallet is updated",
              record: {
                ...payment.toJSON(),
                user_wallet: wallet_balance || 0
              },
            };
          }
        }
        // Update status for non-successful cases
        await payment.update({ status });
        return {
          message: "Payment's Details updated",
          record: payment.toJSON(),
        };
      },
      admin_payment_list: async function admin_payment_list(query) {
        const {
          start_date: startAt,
          end_date: endAt,
          user_id,
          status,
          type,
          page = 1,
          size = 10,
        } = query;

        const whereCondition: any = {};

        // Date filtering
        if (startAt && endAt) {
          whereCondition.created_at = {
            [Op.between]: [
              moment(startAt).startOf('day').toDate(),
              moment(endAt).endOf('day').toDate(),
            ],
          };
        } else if (startAt) {
          whereCondition.created_at = {
            [Op.gte]: moment(startAt).startOf('day').toDate(),
          };
        } else if (endAt) {
          whereCondition.created_at = {
            [Op.lte]: moment(endAt).endOf('day').toDate(),
          };
        }

        // Additional filters
        if (type) whereCondition.transaction_type = type;
        if (user_id) whereCondition.user_id = user_id;
        if (status) whereCondition.status = status;

        const { count: total_count, rows: records } = await fastify.models.Transaction.findAndCountAll({
          where: whereCondition,
          limit: size,
          offset: (page - 1) * size,
          order: [['created_at', 'DESC']],
        });

        if (!records.length) {
          throw new ResourceNotExistedError("");
        }

        return {
          message: "Payments retrieved successfully",
          records: (records.length > 0) ? records.map((r: any) => r.toJSON()) : [],
          metadata: {
            total_page: Math.ceil(total_count / size),
            total_count,
            current_page: page,
            current_size: size,
          },
        };
      },
      user_payment_list: async function (attr) {
        const {
          user: { id: user_id },
          start_date: startAt,
          end_date: endAt,
          type,
          status,
          page = 1,
          size = 10,
        } = attr;

        const whereCondition: any = { user_id };

        // Date filtering
        if (startAt && endAt) {
          whereCondition.created_at = {
            [Op.between]: [
              moment(startAt).startOf('day').toDate(),
              moment(endAt).endOf('day').toDate(),
            ],
          };
        } else if (startAt) {
          whereCondition.created_at = {
            [Op.gte]: moment(startAt).startOf('day').toDate(),
          };
        } else if (endAt) {
          whereCondition.created_at = {
            [Op.lte]: moment(endAt).endOf('day').toDate(),
          };
        }

        // Additional filters
        if (type) whereCondition.transaction_type = type;
        if (status) whereCondition.status = status;

        const { count: total_count, rows: records } = await fastify.models.Transaction.findAndCountAll({
          where: whereCondition,
          limit: size,
          offset: (page - 1) * size,
          order: [['created_at', 'DESC']],
        });

        if (!records.length) {
          throw new ResourceNotExistedError("No payments found for this user");
        }

        return {
          message: "User payment history retrieved successfully",
          records: records.map(r => r.toJSON()),
          metadata: {
            total_page: Math.ceil(total_count / size),
            total_count,
            current_page: page,
            current_size: size,
          },
        };
      },
      calculatePrepayment: async (amount: number) => {
        const gstdata = await getGst(amount, 18);

        console.log("GST Data................................:", gstdata);
        if (!gstdata.status) {
          return {
            message: 'GST calculation failed',
            record: null
          };
        }

        // Ensure actualAmount and totalAmount are numbers
        const actualAmount = typeof gstdata.actualAmount === 'number' ? gstdata.actualAmount : 0;
        const totalAmount = typeof gstdata.totalAmount === 'number' ? gstdata.totalAmount : 0;

        return {
          message: 'Prepayment data fetch successfully',
          record: {
            amount: actualAmount,
            gstAmount: parseFloat(gstdata.GstAmount ?? "0"),
            totalAmount: totalAmount,
            rate: 18
          }
        };
      },
      admin_dashboard_data: async function () {
        const result: any = await fastify.models.Transaction.findAll({
          attributes: [
            [
              fastify.sequelize.cast(
                fastify.sequelize.fn(
                  "SUM",
                  fastify.sequelize.literal(
                    `CASE WHEN status = '${DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL}' THEN transaction_amount ELSE 0 END`
                  )
                ),
                "DECIMAL(10, 2)"
              ),
              "overall_sum",
            ],
            [
              fastify.sequelize.cast(
                fastify.sequelize.fn(
                  "SUM",
                  fastify.sequelize.literal(
                    `CASE WHEN DATE(created_at) = CURDATE() AND status = '${DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL}' THEN transaction_amount ELSE 0 END`
                  )
                ),
                "DECIMAL(10, 2)"
              ),
              "today_sum",
            ],
            [
              fastify.sequelize.cast(
                fastify.sequelize.fn(
                  "SUM",
                  fastify.sequelize.literal(
                    `CASE WHEN YEARWEEK(created_at, 1) = YEARWEEK(CURDATE(), 1) AND status = '${DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL}' THEN transaction_amount ELSE 0 END`
                  )
                ),
                "DECIMAL(10, 2)"
              ),
              "weekly_sum",
            ],
            [
              fastify.sequelize.cast(
                fastify.sequelize.fn(
                  "SUM",
                  fastify.sequelize.literal(
                    `CASE WHEN MONTH(created_at) = MONTH(CURDATE()) AND YEAR(created_at) = YEAR(CURDATE()) AND status = '${DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL}' THEN transaction_amount ELSE 0 END`
                  )
                ),
                "DECIMAL(10, 2)"
              ),
              "monthly_sum",
            ],
            [
              fastify.sequelize.cast(
                fastify.sequelize.fn(
                  "SUM",
                  fastify.sequelize.literal(
                    `CASE WHEN YEAR(created_at) = YEAR(CURDATE()) AND status = '${DB_CONSTANT.PAYMENT_STATUS.SUCCESSFUL}' THEN transaction_amount ELSE 0 END`
                  )
                ),
                "DECIMAL(10, 2)"
              ),
              "yearly_sum",
            ],
          ],
          raw: true,
        });

        if (!result || result.length === 0) {
          return {
            message: "Could not calculate dashboard data",
            status: false,
            statusCode: 500,
            data: null
          };
        }

        return {
          message: "Admin dashboard data retrieved successfully",
          status: true,
          statusCode: 200,
          data: {
            overall_sum: parseFloat(result[0].overall_sum) || 0,
            today_sum: parseFloat(result[0].today_sum) || 0,
            weekly_sum: parseFloat(result[0].weekly_sum) || 0,
            monthly_sum: parseFloat(result[0].monthly_sum) || 0,
            yearly_sum: parseFloat(result[0].yearly_sum) || 0,
          }
        };
      }
    };
    fastify.decorateRequest("transactionService", {
      getter: () => transactionService,
    });
  },
);

