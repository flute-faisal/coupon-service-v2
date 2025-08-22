/*
 * Simple global schemas that are going to be used across all of our app.
 *
 * See More: https://www.fastify.io/docs/latest/Reference/Validation-and-Serialization/
 */

import { Type, TSchema, Static } from "@sinclair/typebox";
export const authTokenHeaderSchema = Type.Object(
  {
    authorization: Type.String({
      pattern: "^Bearer [a-zA-Z0-9-._~+/]+=*$",
    }),
  },
  { $id: "schema:auth:token-header" },
);

export const paginationSchema = Type.Object(
  {
    page: Type.Number({ minimum: 1, default: 1 }),
    size: Type.Number({ minimum: 1, default: 10 }),
  },
  {
    $id: "schema:pagination",
    // additionalProperties: false
  },
);

export const metadataSchema = Type.Object({
  total_count: Type.Number(),
  total_page: Type.Number(),
  current_page: Type.Number(),
  current_size: Type.Number(),
});

export type MetadataType = Static<typeof metadataSchema>;

// Define a generic type parameter for the item schema
export function createBaseResponseAndPayloadSchemas<T extends TSchema>(
  ItemSchema: T,
) {
  // Define schemas using TypeBox
  const BasePayloadSchema = Type.Object({
    message: Type.String(),
    record: Type.Union([ItemSchema, Type.Null()]),
  });

  const BaseApiResponseSchema = Type.Object({
    status: Type.Boolean(),
    statusCode: Type.Number(Type.Literal(200)),
    message: Type.String(),
    data: BasePayloadSchema.properties.record,
  });

  return {
    BasePayloadSchema,
    BaseApiResponseSchema,
  } as const;
}

export function createListResponseAndPayloadSchemas<T extends TSchema>(
  ItemSchema: T,
) {
  const ListPayloadSchema = Type.Object({
    message: Type.String(),
    records: Type.Array(ItemSchema),
    metadata: metadataSchema,
  });

  const ListApiResponseSchema = Type.Object({
    status: Type.Boolean(),
    statusCode: Type.Number(),
    message: Type.String(),
    data: Type.Object({
      records: ListPayloadSchema.properties.records,
      metadata: ListPayloadSchema.properties.metadata,
    }),
  });

  return {
    ListPayloadSchema,
    ListApiResponseSchema,
  } as const;
}
// Define a generic type parameter for the item schema
export function createResponseAndPayloadWithAdditionalSchemas<
  T extends TSchema,
  U extends TSchema,
>(ItemSchema: T, additionalSchema: U) {
  const ListPayloadWithAdditionalSchema = Type.Object({
    message: Type.String(),
    records: Type.Array(ItemSchema),
    metadata: metadataSchema,
    additional: Type.Union([additionalSchema, Type.Null()]),
  });

  const ListApiResponseWithAdditionalSchema = Type.Object({
    status: Type.Boolean(),
    statusCode: Type.Number(),
    message: Type.String(),
    data: Type.Object({
      records: ListPayloadWithAdditionalSchema.properties.records,
      metadata: ListPayloadWithAdditionalSchema.properties.metadata,
      additional: Type.Union([additionalSchema, Type.Null()]),
    }),
  });

  return {
    ListPayloadWithAdditionalSchema,
    ListApiResponseWithAdditionalSchema,
  } as const;
}

export const userSchema = Type.Object(
  {
    id: Type.Number(),
    user_role: Type.String(),
    jti: Type.String(),
    expiryIn: Type.String(),
  },
  { $id: "schema:user" },
);
export type UsersType = Static<typeof userSchema>;

export const uploadFileSchema = Type.Object({
  fieldname: Type.String(),
  filename: Type.String(),
  mimetype: Type.Optional(Type.String()),
  file: Type.Any(),
  type: Type.String(Type.Literal("file")),
});

export const uploadFieldSchema = Type.Object({
  fieldname: Type.String(),
  mimetype: Type.String(Type.Literal("text/plain")),
  type: Type.String(Type.Literal("field")),
  value: Type.String(),
});
