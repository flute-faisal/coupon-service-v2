import { fastify } from "fastify";
import fastifyEnv from "@fastify/env";
import fastifyCors from "@fastify/cors";
import fastifyCompress from "@fastify/compress";
import fastifyHelmet from "@fastify/helmet";

import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";

import envConfig from "./config/env.config";
import corsConfig from "./config/cors.config";
import loggerConfig from "./config/logger.config";
import compressConfig from "./config/compress.config";
import sequelizePlugin from "./plugins/sequelize.plugin";
import helmetConfig from "./config/helmet.config";
import { swaggerConfig } from "./config/swagger.config";

import { routers } from "./routes";
import {
  TypeBoxTypeProvider,
  TypeBoxValidatorCompiler,
} from "@fastify/type-provider-typebox";
import authPlugin from "./plugins/auth.plugin";
import { responseHandler } from "./utils/response-handler";
import axiosPlugin from "./plugins/axios.plugin";
import redisPlugin from "./plugins/redis.plugin";
import { commonHelperServicePlugin } from "./services/common.service";
import awsS3Plugin from "./plugins/aws-s3.plugin";
import fastifyMultipart from "@fastify/multipart";
import constantPlugin from "./plugins/constant.plugin";
import razorpayPlugin from "./plugins/razorpay.plugin";

const main = async () => {
  const app = fastify({
    logger: loggerConfig,
    ignoreTrailingSlash: true,
  })
    .setValidatorCompiler(TypeBoxValidatorCompiler)
    .withTypeProvider<TypeBoxTypeProvider>();

  // Now we setup our app, plugins and such
  await app.register(fastifyEnv, envConfig);
  await app.register(fastifyCors, corsConfig);
  await app.register(fastifyCompress, compressConfig);
  await app.register(fastifyHelmet, helmetConfig);
  await app.register(sequelizePlugin);
  await app.register(redisPlugin);
  await app.register(authPlugin);
  await app.register(axiosPlugin);
  await app.register(constantPlugin);
  await app.register(razorpayPlugin);
  await app.register(commonHelperServicePlugin);
  await app.register(fastifyMultipart, {
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB
    },
    attachFieldsToBody: true,
  });
  await app.register(awsS3Plugin);

  app.addHook("preSerialization", responseHandler);

  // Swagger Docs
  if (app.config.ENABLE_SWAGGER) {
    await app.register(fastifySwagger, swaggerConfig);
    await app.register(fastifySwaggerUi, {
      routePrefix: "/docs",
    });
  }

  app.setErrorHandler((error, _request, reply) => {
    // For other errors, you can handle them here as well
    return reply.status(error.statusCode || 500).send({
      isError: true,
      message: error.message || "Internal Server Error",
    });
  });

  await app.register(routers, { prefix: "/api/v1/user/payment" });

  return app;
};

export { main };
