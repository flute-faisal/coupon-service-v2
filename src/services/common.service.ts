import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import commonHelper from "../utils/common-helper";

export const commonHelperServicePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const commonHelperService = commonHelper;
    // Define productService with a getter to avoid reference type error
    fastify.decorate("commonHelperService", {
      getter: () => commonHelperService,
    });
  },
);
