import { FastifyReply, FastifyRequest } from "fastify";
import {
  PaymentVerificationRequestType,
  UserPaymentListRequestType,
  AdminPaymentListRequestType,
  AdminPaymentListResponsePayloadType,
  PrepaymentAmountResponseType,
  AdminDashboardResponsePayloadType,
  InitialPaymentRequestType,
  InitialPaymentResponseType
} from "../schemas/transaction.schema";

//Initial payment function
export async function initialPayment(
  request: FastifyRequest<{ Body: InitialPaymentRequestType['Body'] }>,
  reply: FastifyReply
): Promise<InitialPaymentResponseType> {
  try {
    // Auth middleware se user data nikal rahe hain
    const user = {
      userId: request.user.id,
      auth_token: request.token,
    };
    return await request.transactionService.initialPayment(request.body, user);
  } catch (error: any) {
    request.log.error(error);
    reply.code(error.statusCode || 500);
    return {
      message: error.message,
      record: null
    };
  }
}

// Verify payment function
export async function verifyPayment(
  request: FastifyRequest<{ Body: PaymentVerificationRequestType['Body'] }>,
  reply: FastifyReply
): Promise<any> {
  try {
    return await request.transactionService.verify_payment(request.body);
  } catch (error: any) {
    request.log.error(error);
    reply.code(error.statusCode || 500);
    return {
      message: error.message,
      record: null,
    };
  }
}

// Verify in-app purchase function
export async function adminGetPaymentList(
  request: FastifyRequest<AdminPaymentListRequestType>,
  _reply: FastifyReply,
): Promise<AdminPaymentListResponsePayloadType> {
  const attr = request.query;
  return await request.transactionService.admin_payment_list(attr);
}
export async function userPaymentList(
  request: FastifyRequest<UserPaymentListRequestType>,
  _reply: FastifyReply,
): Promise<AdminPaymentListResponsePayloadType> {
  const attr = { ...request.query, user: request.user };
  return await request.transactionService.user_payment_list(attr);
}

export async function calculatePrepayment(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<PrepaymentAmountResponseType> {
  try {
    const { amount } = request.query as { amount: number };
    return await request.transactionService.calculatePrepayment(amount);
  } catch (error: any) {
    request.log.error('Prepayment error:', error);
    return {
      message: error.message || 'Internal server error',
      record: null
    };
  }
}

// Add new controller function
export async function getAdminDashboardData(
  request: FastifyRequest,
  _reply: FastifyReply,
): Promise<AdminDashboardResponsePayloadType> {
  return await request.transactionService.admin_dashboard_data();
}