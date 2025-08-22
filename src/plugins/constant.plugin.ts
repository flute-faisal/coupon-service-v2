import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { APP_CONSTANT  } from "../constants/app.constant";
import { DB_CONSTANT  } from "../constants/database.constant";

export interface IConstants {
  APP_CONSTANT: typeof APP_CONSTANT;
  DB_CONSTANT: typeof DB_CONSTANT;
}

const constantPlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const CONSTANTS: IConstants = Object.freeze({
      APP_CONSTANT,
      DB_CONSTANT,
    });
    fastify.decorate("constants", {
      getter: () => CONSTANTS,
    });
  },
  {
    fastify: "5.x",
    name: "plugin-aws-s3",
    dependencies: ["@fastify/env"],
  },
);

export default constantPlugin;
