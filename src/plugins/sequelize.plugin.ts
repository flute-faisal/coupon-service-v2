import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { Sequelize, SequelizeOptions } from "sequelize-typescript";
import dbConfig from "../config/sequelize.config.js";
import { Dialect, Op } from "sequelize";

import Transaction from "../models/transaction.model";
import RechargePlan from "../models/recharge-plan.model";
import Coupon from "../models/coupon.model";
import CouponLog from "../models/coupon-log.model";

const sequelizePlugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    // Define Sequelize config with TypeScript types
    const config: SequelizeOptions = {
      username: dbConfig.username,
      password: dbConfig.password,
      database: dbConfig.database,
      host: dbConfig.host,
      port: dbConfig.port,
      dialect: dbConfig.dialect as Dialect,
      pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
      define: {
        underscored: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
        deletedAt: "deleted_at",
      },
      logging: (msg: string) => fastify.log.debug(msg),
      models: [Transaction, RechargePlan, Coupon, CouponLog],
    };

    // Create a new Sequelize instance with TypeScript
    const sequelize = new Sequelize(config);

    try {
      await sequelize.authenticate();
      fastify.log.info("Database Connected.");
    } catch (error) {
      fastify.log.error("Database is not connected.");
      throw error;
    }

    // Sync models in development mode
    // if (fastify.config.NODE_ENV === "development") {
    //   await sequelize.sync({ alter: true });
    // }

    // Attach Op to the Sequelize instance
    sequelize["Op"] = Op;

    // Make Sequelize available throughout the application
    fastify.decorate("sequelize", sequelize);
    fastify.decorate("models", { Transaction, RechargePlan, Coupon, CouponLog });

    // Ensure the Sequelize connection is closed on Fastify shutdown
    fastify.addHook("onClose", async () => {
      await sequelize.close();
      fastify.log.info("Database connection is closed.");
    });
  },
  {
    fastify: "5.x",
    name: "plugin-sequelize",
    dependencies: ["@fastify/env"],
  },
);

export default sequelizePlugin;
