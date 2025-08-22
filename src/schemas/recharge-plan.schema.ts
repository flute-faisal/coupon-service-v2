import { Static, Type } from '@sinclair/typebox';
import {
  authTokenHeaderSchema,
  createBaseResponseAndPayloadSchemas,
  createListResponseAndPayloadSchemas,
} from './common.schema';

import { DB_CONSTANT } from '../constants/database.constant';

export const rechargePlanSchema = Type.Object(
  {
    id: Type.Number(),
    coupon_id: Type.Optional(Type.Number()),
    plan_name: Type.String(),
    price: Type.Number(),
    currency: Type.String({ enum: Object.values(DB_CONSTANT.CURRENCY) }),
    status: Type.String({ enum: Object.values(DB_CONSTANT.PLAN_STATUS) }),
    promotional_heading: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { $id: 'schema:addRechargePlan' },
);
//WRITTEN AS 
// REQUESTTYPE 
// RESPONSETYPE 
// SCHEMA

//RechargePlanRequestType
export const rechargePlanRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Body: Type.Omit(rechargePlanSchema, ['id', 'created_at', 'updated_at'], {
    $id: 'schema:rechargePlanAdded',
    additionalProperties: false,
  }),
});
export type RechargePlanRequestType = Static<typeof rechargePlanRequestSchema>;

//RechargePlanResponseType
export const {
  BasePayloadSchema: rechargePlanResponsePayloadSchema,
  BaseApiResponseSchema: rechargePlanApiResponsePayloadSchema,
} = createBaseResponseAndPayloadSchemas(rechargePlanSchema);

//RechargePlanResponsePayloadType for RechargePlans And Details
export type RechargePlanResponsePayloadType = Static<typeof rechargePlanResponsePayloadSchema>;

//RechargePlanRequestPayloadSchema
export const rechargePlanRequestPayloadSchema = {
  headers: rechargePlanRequestSchema.properties.Headers,
  body: rechargePlanRequestSchema.properties.Body,
  response: {
    200: rechargePlanApiResponsePayloadSchema,
  },
};

//RechargePlanDetailsRequestType
export const rechargePlanDetailsRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
});
export type RechargePlanDetailsRequestType = Static<typeof rechargePlanDetailsRequestSchema>;
//Its response type is same as RechargePlanResponsePayloadType

//RechargePlanDetailsRequestPayloadSchema
export const rechargePlanDetailsRequestPayloadSchema = {
  headers: rechargePlanDetailsRequestSchema.properties.Headers,
  params: rechargePlanDetailsRequestSchema.properties.Params,
  response: {
    200: rechargePlanApiResponsePayloadSchema,
  },
};

//RechargePlanListRequestType
export const rechargePlanListRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Querystring: Type.Object({
    page: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Number()),
    search: Type.Optional(Type.String()),
    status: Type.Optional(Type.String({ enum: Object.values(DB_CONSTANT.PLAN_STATUS) })),
  }),
});
export type RechargePlanListRequestType = Static<typeof rechargePlanListRequestSchema>;

//RechargePlanListResponseType
export const { ListPayloadSchema, ListApiResponseSchema } = createListResponseAndPayloadSchemas(rechargePlanSchema);

//RechargePlanListResponsePayloadType
export type RechargePlanListResponsePayloadType = Static<typeof ListPayloadSchema>;

//RechargePlanListRequestPayloadSchema
export const rechargePlanListRequestPayloadSchema = {
  headers: rechargePlanListRequestSchema.properties.Headers,
  query: rechargePlanListRequestSchema.properties.Querystring,
  response: {
    200: ListApiResponseSchema,
  },
};

//RechargePlanDeleteRequestType
export const rechargePlanDeleteRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
});
export type RechargePlanDeleteRequestType = Static<typeof rechargePlanDeleteRequestSchema>;

//ITS RESPONSE TYPE IS MESSAGE AND STATUS

//RechargePlanDeleteRequestPayloadSchema
export const rechargePlanDeleteRequestPayloadSchema = {
  headers: rechargePlanDeleteRequestSchema.properties.Headers,
  params: rechargePlanDeleteRequestSchema.properties.Params,
  response: {
    200: rechargePlanApiResponsePayloadSchema,
  },
};

//RechargePlanUpdateRequestType
export const rechargePlanUpdateRequestSchema = Type.Object({
  Headers: Type.Object({
    ...authTokenHeaderSchema.properties,
  }),
  Params: Type.Object({
    id: Type.Number(),
  }),
  Body: Type.Omit(rechargePlanSchema, ['id', 'created_at', 'updated_at'], {
    $id: 'schema:rechargePlanUpdated',
    additionalProperties: false,
  }),
});
export type RechargePlanUpdateRequestType = Static<typeof rechargePlanUpdateRequestSchema>;

//ITS RESPONSE TYPE IS SAME AS RechargePlanResponsePayloadType

//RechargePlanUpdateRequestPayloadSchema
export const rechargePlanUpdateRequestPayloadSchema = {
  headers: rechargePlanUpdateRequestSchema.properties.Headers,
  params: rechargePlanUpdateRequestSchema.properties.Params,
  body: rechargePlanUpdateRequestSchema.properties.Body,
  response: {
    200: rechargePlanApiResponsePayloadSchema,
  },
};

