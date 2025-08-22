import { Static, Type } from '@sinclair/typebox';
import {
  authTokenHeaderSchema,
  createBaseResponseAndPayloadSchemas,
  createListResponseAndPayloadSchemas
} from './common.schema';


export const couponLogSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    coupon_id: Type.Number(),
    user_id: Type.Number(),
    discount_amount: Type.Number(),
    redeemed_at: Type.Optional(Type.String({ format: 'date-time' })),
  }
)

export const CouponLogSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(couponLogSchema, ['id', 'redeemed_at'])
},
  {
    $id: "schema: couponLog",
    additionalProperties: false,
  });

export type CouponLogRequestType = Static<typeof CouponLogSchema>;

//Responst Type of CouponLog
export const {
  BasePayloadSchema: CouponLogResponseSchema,
  BaseApiResponseSchema: CouponLogApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(couponLogSchema);

export type CouponLogResponseType = Static<typeof CouponLogResponseSchema>;

//Validation Schema on Router for create and get
export const couponLogPayloadSchema = {
  header: CouponLogSchema.properties.Headers,
  Body: CouponLogSchema.properties.Body,
  response: {
    200: CouponLogApiResponseSchema
  }
}

//Get Request Schema
export const CouponLogGetSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    coupon_id: Type.Number(),
  }),
});

export type CouponLogGetRequestType = Static<typeof CouponLogGetSchema>;

//Responst Type of CouponLog
export const {
  ListPayloadSchema: CouponLogGetResponseSchema,
  ListApiResponseSchema: CouponLogGetApiResponseSchema,
} = createListResponseAndPayloadSchemas(couponLogSchema);

export type CouponLogGetResponseType = Static<typeof CouponLogGetResponseSchema>;
