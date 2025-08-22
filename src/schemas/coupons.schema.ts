import { Static, Type } from '@sinclair/typebox';
import {
  authTokenHeaderSchema,
  createBaseResponseAndPayloadSchemas,
  createListResponseAndPayloadSchemas,
} from './common.schema';
import { APP_CONSTANT } from '../constants/app.constant';

export const couponSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    code: Type.Union([Type.String(), Type.Null()]), // Matches model's AllowNull(true)
    description: Type.String(),
    discount_value: Type.Number(),
    discount_type: Type.Enum(APP_CONSTANT.DISCOUNT_TYPE),
    minimum_order_amount: Type.Number(),
    usage_count: Type.Union([Type.Number(), Type.Null()]), // Matches model's AllowNull(true)
    start_date: Type.Any(), // Koi bhi type allow karo
    end_date: Type.Any(),    // Koi bhi type allow karo
    coupon_type: Type.Enum(APP_CONSTANT.COUPON_TYPE),
    is_active: Type.Boolean()
  },
  { $id: "schema:coupon" }
);
//transactionRecord type for Type Box schema
export type CouponRecord = Static<typeof couponSchema>;

export const CreateCouponRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(couponSchema, ["id"],
    {
      $id: "schema:coupon",
      additionalProperties: false,
    })
})
export type CouponCreateRequestType = Static<typeof CreateCouponRequestSchema>;

//this is response type format
export const {
  BasePayloadSchema: CouponResponseSchema,
  BaseApiResponseSchema: CouponApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(couponSchema);

export type CouponResponseType = Static<typeof CouponResponseSchema>;

export const couponPayloadSchema = {
  headers: CreateCouponRequestSchema.properties.Headers,
  body: CreateCouponRequestSchema.properties.Body,
  response: {
    200: CouponApiResponseSchema,
  },
}

// Base query parameters (reusable)
const baseQueryParams = Type.Object({
  page: Type.Number({ default: 1, minimum: 1 }),
  size: Type.Number({ default: 10, maximum: 100 })
});

// List Coupons Query Schema
const ListCouponsQuery = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: baseQueryParams
});

export type CouponListRequestType = Static<typeof ListCouponsQuery>;

export const {
  ListPayloadSchema: CouponListResponseSchema,
  ListApiResponseSchema: CouponApiListResponseSchema,
} = createListResponseAndPayloadSchemas(couponSchema);

export type CouponListResponseType = Static<typeof CouponListResponseSchema>;

export const couponListPayloadSchema = {
  headers: ListCouponsQuery.properties.Headers,
  query: ListCouponsQuery.properties.Querystring,
  response: {
    200: CouponApiListResponseSchema,
  },
}

// New version with is_active filter
const ListCouponsWithStatusQuery = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: Type.Composite([
    baseQueryParams,
    Type.Object({
      is_active: Type.Optional(Type.Boolean())
    })
  ])
});

export type CouponStatusListRequestType = Static<typeof ListCouponsWithStatusQuery>;

//Details by Id
export const CouponsByIdParams = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    coupon_id: Type.Number(),
  })
});

export type CouponDetailRequestType = Static<typeof CouponsByIdParams>;

export const couponByIdPayloadSchema = {
  headers: CouponsByIdParams.properties.Headers,
  params: CouponsByIdParams.properties.Params,
  response: {
    200: CouponApiResponseSchema,
  },
}


//Update/Delete Schema
export const UpdateCouponRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(couponSchema, ["id"],
    {
      $id: "schema:coupon",
      additionalProperties: false,
    }),
  Params: Type.Object({
    coupon_id: Type.Number(),
  })
})

export type CouponUpdateDeleteRequestType = Static<typeof UpdateCouponRequestSchema>;

//Update Coupon Schema
export const couponUpdateByIdPayloadSchema = {
  headers: UpdateCouponRequestSchema.properties.Headers,
  params: UpdateCouponRequestSchema.properties.Params,
  body: UpdateCouponRequestSchema.properties.Body,
  response: {
    200: CouponApiResponseSchema,
  },
}
