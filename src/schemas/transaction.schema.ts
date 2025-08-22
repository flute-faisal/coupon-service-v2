import { Static, Type } from '@sinclair/typebox';
import {
  authTokenHeaderSchema,
  createBaseResponseAndPayloadSchemas,
  createListResponseAndPayloadSchemas,
} from './common.schema';


export const transactionSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()), // Changed to optional
    user_id: Type.Optional(Type.Number()), // Changed to optional
    transaction_type: Type.String(),
    plan_id: Type.Number(),
    coupon_id: Type.Optional(Type.Number()),  // optional banaya
    wallet_amount: Type.Number(),
    transaction_amount: Type.Number(),
    currency: Type.String(),
    transaction_id: Type.String(),
    payment_method: Type.String(),
    status: Type.String(),
    gateway_response: Type.Optional(Type.Object({})),  // empty object type
    razorpay_order_id: Type.Optional(Type.String()),  // optional banaya
    created_at: Type.String({ format: "date-time" }),  // date-time format
    updated_at: Type.String({ format: "date-time" }),  // date-time format
  },
  { $id: "schema:transaction" },  // schema identifier
);
// TransactionRecord type for TypeBox schema
export type TransactionRecord = Static<typeof transactionSchema>;

// Common base schema for both admin/user
const PaymentListQuerySchema = Type.Object({
  type: Type.Optional(Type.String()),
  start_date: Type.Optional(Type.String({ format: 'date-time' })),
  end_date: Type.Optional(Type.String({ format: 'date-time' })),
  status: Type.Optional(Type.String()),
  page: Type.Optional(Type.Number({ default: 1 })),
  size: Type.Optional(Type.Number({ default: 10 }))
});

//Initial Payment Request Schema
export const InitialPaymentRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(transactionSchema,
    ['id', 'created_at', 'updated_at', 'gateway_response', 'wallet_amount', 'status', 'transaction_id', 'razorpay_order_id'],
    {
      $id: "schema:initialPayment",
      additionalProperties: false,
    }),
})
export type InitialPaymentRequestType = Static<typeof InitialPaymentRequestSchema>;

export const {
  BasePayloadSchema: InitialPaymentPayloadSchema,
  BaseApiResponseSchema: InitialpaymentApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(transactionSchema);

export type InitialPaymentResponseType = Static<typeof InitialPaymentPayloadSchema>;

export const initialPaymentPayloadSchema = {
  headers: InitialPaymentRequestSchema.properties.Headers,
  body: InitialPaymentRequestSchema.properties.Body,
  response: {
    200: InitialpaymentApiResponseSchema,
  },
};
//Admin Payment List Request Type
export const AdminPaymentListRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: Type.Composite([
    PaymentListQuerySchema,
    Type.Object({
      user_id: Type.Optional(Type.Number()) // Only admin can filter by user_id
    })
  ])
});
export type AdminPaymentListRequestType = Static<typeof AdminPaymentListRequestSchema>;

//Admin Payment List Response Type
export const {
  ListPayloadSchema,
  ListApiResponseSchema
} = createListResponseAndPayloadSchemas(transactionSchema);
export type AdminPaymentListResponsePayloadType = Static<typeof ListPayloadSchema>;

//Admin PaymentPayload Schema
export const adminPaymentListPayloadSchema = {
  headers: AdminPaymentListRequestSchema.properties.Headers,
  query: AdminPaymentListRequestSchema.properties.Querystring,
  response: {
    200: ListApiResponseSchema,
  },
};

// User Payment List Request (directly uses base)
export const UserPaymentListRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: PaymentListQuerySchema // No user_id here
});
export type UserPaymentListRequestType = Static<typeof UserPaymentListRequestSchema>;

//User Payment List Response Schema
export const userPaymentListPayloadSchema = {
  headers: UserPaymentListRequestSchema.properties.Headers,
  query: UserPaymentListRequestSchema.properties.Querystring,
  response: {
    200: ListApiResponseSchema,
  },
};

// Prepayment Amount Request Type
export const prepaymentAmountRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: Type.Object({
    amount: Type.Number()
  })
});
export type PrepaymentAmountRequestType = Static<typeof prepaymentAmountRequestSchema>;

export const prepaymentAmountResponseSchema = Type.Object({
  amount: Type.Number(),
  gstAmount: Type.Number(),
  totalAmount: Type.Number(),
  rate: Type.Number()
});

export const {
  BasePayloadSchema: PrePaymentPayloadSchema,
  BaseApiResponseSchema: PrePaymentApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(prepaymentAmountResponseSchema);

export type PrepaymentAmountResponseType = Static<typeof PrePaymentPayloadSchema>;

//User Payment Amount Payload Schema
export const prepaymentAmountPayloadSchema = {
  headers: prepaymentAmountRequestSchema.properties.Headers,
  query: prepaymentAmountRequestSchema.properties.Querystring,
  response: {
    200: PrePaymentApiResponseSchema,
  },
};
//Payment Verification Request Type
export const paymentVerificationRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Object({
    id: Type.Number(),
    status: Type.String(),
    gateway_response: Type.Object({
      razorpay_order_id: Type.String(),
      razorpay_payment_id: Type.String(),
      razorpay_signature: Type.String(),
    }),
  }),
});
export type PaymentVerificationRequestType = Static<typeof paymentVerificationRequestSchema>;

//paymentVerificationRequestPayloadSchema
export const paymentVerificationPayloadSchema = {
  headers: paymentVerificationRequestSchema.properties.Headers,
  body: paymentVerificationRequestSchema.properties.Body,
  response: {
    200: {},
  },
};

//Transaction Request Type
export const transactionRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(transactionSchema, ['id', 'created_at', 'updated_at'], {
    $id: "schema:addTransaction",
    additionalProperties: false,
  }),
});
export type TransactionRequestType = Static<typeof transactionRequestSchema>;

export const {
  BasePayloadSchema: transactionResponsePayloadSchema,
  BaseApiResponseSchema: transactionApiResponsePayloadSchema,
} = createBaseResponseAndPayloadSchemas(transactionSchema);

// TransactionResponsePayloadType for Transactions And Details
export type TransactionResponsePayloadType = Static<typeof transactionResponsePayloadSchema>;

//transactionRequestPayloadSchemaf
export const transactionRequestPayloadSchema = {
  headers: transactionRequestSchema.properties.Headers,
  body: transactionRequestSchema.properties.Body,
  response: {
    200: transactionApiResponsePayloadSchema,
  },
};

//TransactionDetailsRequestType
export const transactionDetailsRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
});
export type TransactionDetailsRequestType = Static<typeof transactionDetailsRequestSchema>;

// TransactionDetailsResponsePayloadType is same as TransactionResponsePayloadType

// transactionDetailsRequestPayloadSchema
export const transactionDetailsRequestPayloadSchema = {
  headers: transactionDetailsRequestSchema.properties.Headers,
  params: transactionDetailsRequestSchema.properties.Params,
  response: {
    200: transactionApiResponsePayloadSchema,
  },
};

// TransactionListRequestType
export const transactionListRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: Type.Object({
    page: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Number()),
    search: Type.Optional(Type.String()),
  }),
});
export type TransactionListRequestType = Static<typeof transactionListRequestSchema>;

// TransactionListResponsePayloadType
export const {
  ListPayloadSchema: transactionListResponsePayloadSchema,
  ListApiResponseSchema: transactionListApiResponsePayloadSchema,
} = createListResponseAndPayloadSchemas(transactionSchema);

export type TransactionListResponsePayloadType = Static<typeof transactionListResponsePayloadSchema>;

// transactionListRequestPayloadSchema
export const transactionListRequestPayloadSchema = {
  headers: transactionListRequestSchema.properties.Headers,
  querystring: transactionListRequestSchema.properties.Querystring,
  response: {
    200: transactionListApiResponsePayloadSchema,
  },
};

//transactionDeleteRequestType
export const transactionDeleteRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
});
export type TransactionDeleteRequestType = Static<typeof transactionDeleteRequestSchema>;

// transactionDeleteRequestPayloadSchema
export const transactionDeleteRequestPayloadSchema = {
  headers: transactionDeleteRequestSchema.properties.Headers,
  params: transactionDeleteRequestSchema.properties.Params,
  response: {
    200: transactionApiResponsePayloadSchema,
  },
};

// TransactionUpdateRequestType
export const transactionUpdateRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
  Body: Type.Omit(transactionSchema, ['id', 'created_at', 'updated_at'], {
    $id: "schema:updateTransaction",
    additionalProperties: false,
  }),
});
export type TransactionUpdateRequestType = Static<typeof transactionUpdateRequestSchema>;

// transactionUpdateRequestPayloadSchema
export const transactionUpdateRequestPayloadSchema = {
  headers: transactionUpdateRequestSchema.properties.Headers,
  params: transactionUpdateRequestSchema.properties.Params,
  body: transactionUpdateRequestSchema.properties.Body,
  response: {
    200: transactionApiResponsePayloadSchema,
  },
};

//AdminDashboardRequuestSchema
export const AdminDashboardRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
});
export type AdminDashboardRequestType = Static<typeof AdminDashboardRequestSchema>;

//AdminDashboardResponseSchema
export const AdminDashboardResponseSchema = Type.Object({
  overall_sum: Type.Number(),
  today_sum: Type.Number(),
  weekly_sum: Type.Number(),
  monthly_sum: Type.Number(),
  yearly_sum: Type.Number(),
});

//AdminResponsePayloadtype for Admin Dashboard
export const {
  BasePayloadSchema: AdminDashboardPayloadSchema,
  BaseApiResponseSchema: AdminDashboardApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(AdminDashboardResponseSchema);

export type AdminDashboardResponsePayloadType = Static<typeof AdminDashboardApiResponseSchema>;

//AdminDashboardRequestPayloadSchema
export const adminDashboardRequestPayloadSchema = {
  headers: AdminDashboardRequestSchema.properties.Headers,
  response: {
    200: AdminDashboardApiResponseSchema,
  },
};