import fastifyRedis from "@fastify/redis";
import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

const redisPlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    await fastify.register(fastifyRedis, {
      host: fastify.config.REDIS_HOST,
      port: fastify.config.REDIS_PORT,
      password: fastify.config.REDIS_PASSWORD,
    });
    const response = await fastify.redis.ping();
    if (response === "PONG") {
      fastify.log.info("Redis connected");
    } else {
      throw new Error("Redis is not connected.");
    }
    // Ensure the Redis connection is closed on Fastify shutdown
    fastify.addHook("onClose", async () => {
      await fastify.redis.quit();
      fastify.log.info("Redis connection is closed.");
    });
  },
  {
    fastify: "5.x",
    name: "plugin-redis",
    dependencies: ["@fastify/env"],
  },
);

export default redisPlugin;
