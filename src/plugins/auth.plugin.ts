import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply,
  FastifyPluginAsync,
} from "fastify";
import fp from "fastify-plugin";
import { EncryptJWT, base64url, errors } from "jose";
import { UsersType } from "../schemas/common.schema";
import { v4 } from "uuid";
import { InvalidError, JWTExpiredError } from "../utils/error-helper";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply,
    ) => Promise<void>;
    generateToken: (payload: { id: number; user_role: string }) => Promise<{
      token: string;
      jti: string;
    }>;
    revokeToken: (userRole: string, jti: string) => Promise<void>;
    approveToken: (userRole: string, jti: string) => Promise<void>;
  }

  interface FastifyRequest {
    user: UsersType; // Ensure that user properties are correctly typed
    token: string;
  }
}

const authenticationPlugin: FastifyPluginAsync =
  async function authenticationPlugin(
    fastify: FastifyInstance,
    _opts: FastifyPluginOptions,
  ) {
    fastify.decorate(
      "authenticate",
      async function authenticate(
        request: FastifyRequest,
        reply: FastifyReply,
      ) {
        // const secret = base64url.decode(fastify.config.JWT_SECRET_KEY);
        const token = request.headers.authorization?.split(" ")[1];
        if (!token) {
          throw new Error();
          // NoAuthorizationInHeaderError();
        }
        try {
          // const { payload }: { payload: UsersType } = await jwtDecrypt(
          //   token,
          //   secret,
          //   {
          //     issuer: fastify.config.JWT_ISSUER,
          //     audience: "user-auth-service",
          //   },
          // );

          // const isValidToken = await fastify.redis.get(
          //   `${payload.user_role.toLowerCase()}_auth:${payload.jti}`,
          // );

          // if (!isValidToken) {
          //   throw new InvalidError("token");
          // }

          request.user = {
            id: 1,
            user_role: "USER",
            jti: "payload",
            expiryIn: "365",
          } as UsersType;

          request.token = token;
        } catch (err) {
          if (err instanceof errors.JWTExpired) {
            reply.send(new JWTExpiredError());
          } else {
            reply.send(new InvalidError("token"));
          }
          return reply;
        }
      },
    );

    fastify.decorate("revokeToken", async function (userRole, jti) {
      await fastify.redis.del(`${userRole.toLowerCase()}_auth:${jti}`);
    });

    fastify.decorate("approveToken", async function (userRole, jti) {
      await fastify.redis.set(`${userRole.toLowerCase()}_auth:${jti}`, 1);
    });

    fastify.decorate("generateToken", async function (payload) {
      const secret = base64url.decode(fastify.config.JWT_SECRET_KEY);
      const jti = v4();
      const token = await new EncryptJWT(payload)
        .setProtectedHeader({ alg: "dir", enc: "A128CBC-HS256" })
        .setJti(jti)
        .setIssuedAt()
        .setIssuer(fastify.config.JWT_ISSUER)
        .setAudience(JSON.parse(fastify.config.JWT_AUDIENCE))
        .setExpirationTime(fastify.config.JWT_EXPIRE_IN_DAYS)
        .encrypt(secret);

      return { token, jti };
    });
  };

export default fp(authenticationPlugin, {
  name: "authentication-plugin",
  dependencies: ["@fastify/env"],
});
