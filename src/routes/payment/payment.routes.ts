import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import {
  PaymentVerificationRequestType,
  paymentVerificationPayloadSchema,
  AdminPaymentListRequestType,
  adminPaymentListPayloadSchema,
  UserPaymentListRequestType,
  userPaymentListPayloadSchema,
  prepaymentAmountPayloadSchema,
  adminDashboardRequestPayloadSchema,
  InitialPaymentRequestType,
  initialPaymentPayloadSchema,
  PrepaymentAmountRequestType
} from "../../schemas/transaction.schema";
import {
  verifyPayment,
  adminGetPaymentList,
  userPaymentList,
  calculatePrepayment,
  getAdminDashboardData,
  initialPayment
} from "../../controllers/transaction.controller";
import { transactionServicePlugin } from "../../services/transaction.service";
// import { appleServicePlugin } from "../../services/apple-webhook.service";
// import { googleInAppPurchaseServicePlugin } from "../../services/google-inapp-purchase.service";

const paymentRouterPlugin: FastifyPluginAsyncTypebox =
  async function paymentRouterPlugin(fastify) {
    await fastify.register(transactionServicePlugin);
    //Middleware to authenticate requests before processing them
    fastify.addHook("onRequest", fastify.authenticate);

    // Initial payment request
    fastify.post<InitialPaymentRequestType>(
      "/initial-payment",
      {
        schema: {
          ...initialPaymentPayloadSchema,
          tags: ["Payment"],
        }
      },
      initialPayment,
    );
    // Verify payment request
    fastify.post<PaymentVerificationRequestType>(
      "/verify",
      {
        schema: {
          ...paymentVerificationPayloadSchema,
          tags: ["Payment"],
        }
      },
      verifyPayment,
    );
    // Calculate prepayment amount
    fastify.get<PrepaymentAmountRequestType>(
      "/pre-payment",
      {
        schema: {
          ...prepaymentAmountPayloadSchema,
          tags: ["Payment"],
        }
      },
      calculatePrepayment
    )
    // Get all payment list for admin
    fastify.get<AdminPaymentListRequestType>(
      "/all-payment-list",
      {
        schema: {
          ...adminPaymentListPayloadSchema,
          tags: ["Payment"],
        },
      },
      adminGetPaymentList
    );
    // Get all payment list for user
    fastify.get<UserPaymentListRequestType>(
      "/user-payment",
      {
        schema: {
          ...userPaymentListPayloadSchema,
          tags: ["Payment"],
        },
      },
      userPaymentList
    )
    //Admin Data for Dashboard
    fastify.get(
      "/dashboard-data",
      {
        schema: {
          ...adminDashboardRequestPayloadSchema,
          tags: ["Payment"],
        }
      },
      getAdminDashboardData
    )
  }
export default paymentRouterPlugin;