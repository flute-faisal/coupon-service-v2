import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyPluginAsync,
} from "fastify";
import fp from "fastify-plugin";
import axios, { AxiosInstance } from "axios";

declare module "fastify" {
  interface FastifyInstance {
    axios: {
      v1: AxiosInstance;
      base: AxiosInstance;
    };
  }
}

const axiosPlugin: FastifyPluginAsync = async function axiosPlugin(
  fastify: FastifyInstance,
  _opts: FastifyPluginOptions,
) {
  const axiosV1: AxiosInstance = axios.create({
    baseURL: `${fastify.config.BASE_URL}/api/v1`,
  });
  const axiosBase: AxiosInstance = axios.create({
    baseURL: `${fastify.config.BASE_URL}`,
  });

  fastify.decorate("axios", {
    v1: axiosV1,
    base: axiosBase,
  });
};

export default fp(axiosPlugin, {
  name: "axios-plugin",
  dependencies: ["@fastify/env"],
});
