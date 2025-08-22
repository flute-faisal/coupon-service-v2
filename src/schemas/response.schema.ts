import { Static, Type } from "@sinclair/typebox";
import {
  createBaseResponseAndPayloadSchemas,
  createListResponseAndPayloadSchemas,
  createResponseAndPayloadWithAdditionalSchemas,
} from "../schemas/common.schema";

/* eslint-disable @typescript-eslint/no-unused-vars */
export const {
  BasePayloadSchema,
  BaseApiResponseSchema,
} = createBaseResponseAndPayloadSchemas(Type.Any());

export const {
  ListPayloadSchema,
  ListApiResponseSchema,
} = createListResponseAndPayloadSchemas(Type.Any());

const { ListPayloadWithAdditionalSchema, ListApiResponseWithAdditionalSchema } =
  createResponseAndPayloadWithAdditionalSchemas(ListPayloadSchema, Type.Object({}));

export const ErrorPayloadSchema = Type.Object({
  message: Type.String(),
  isError: Type.Boolean(),
});

export type BasePayloadType = Static<typeof BasePayloadSchema>;
export type BaseApiResponseType = Static<typeof BaseApiResponseSchema>;
export type ListPayloadType = Static<typeof ListPayloadSchema>;
export type ListApiResponseType = Static<typeof ListApiResponseSchema>;
export type ListPayloadWithAdditionalType = Static<typeof ListPayloadWithAdditionalSchema>;
export type ListApiResponseWithAdditionalType = Static<typeof ListApiResponseWithAdditionalSchema>;
export type ErrorPayloadType = Static<typeof ErrorPayloadSchema>;
