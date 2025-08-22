import { Static, Type } from "@sinclair/typebox";

export const envConfigSchema = Type.Object(
  {
    NODE_ENV: Type.String({ default: "development" }),
    BIND_PORT: Type.Number({ default: 15005 }),
    BIND_ADDR: Type.String({ default: "127.0.0.1" }),
    APP_SERVER_NAME: Type.Optional(Type.String({ default: "localhost" })),
    PROJECT_NAME: Type.Optional(Type.String({ default: "flute-project" })),
    FREE_VIBE: Type.Number({ default: 5 }),
    DB_NAME: Type.String(),
    DB_USER: Type.String(),
    DB_PASS: Type.String(),
    DB_HOST: Type.String(),
    DB_PORT: Type.Number(),
    DB_DIALECT: Type.String(),
    SECRETKEY: Type.String(),
    AWS_ACCESS_KEY_ID: Type.String(),
    AWS_SECRET_ACCESS_KEY: Type.String(),
    AWS_REGION: Type.String(),
    BASE_URL: Type.String(),
    REDIS_HOST: Type.String(),
    REDIS_PORT: Type.Number(),
    REDIS_PASSWORD: Type.String(),
    ENABLE_SWAGGER: Type.Boolean({ default: true }),
    INTERNAL_TOKEN: Type.String(),
    JWT_EXPIRE_IN_DAYS: Type.String(),
    JWT_SECRET_KEY: Type.String(),
    JWT_ISSUER: Type.String(),
    JWT_AUDIENCE: Type.String(),
    SERVICE_ACCOUNT_KEY_FILE: Type.String(),
    APPLE_SHARED_SECRET: Type.String(),
  },
  {
    additionalProperties: false,
  },
);

export type EnvConfigType = Static<typeof envConfigSchema>;
