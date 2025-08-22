import fp from "fastify-plugin";
import RazorPayInstance from "../config/razorPay.config"; // Adjust the import path as necessary

export default fp(async (fastify) => {
    // Register Razorpay instance
    fastify.decorate("razorPayInstance", RazorPayInstance);
});