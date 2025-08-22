import { FastifyReply, FastifyRequest } from "fastify";
import {
  BaseApiResponseType,
  BasePayloadType,
  ErrorPayloadType,
  ListApiResponseWithAdditionalType,
  ListPayloadWithAdditionalType,
} from "../schemas/response.schema";

export async function responseHandler(
  request: FastifyRequest,
  reply: FastifyReply,
  payload: BasePayloadType | ErrorPayloadType | ListPayloadWithAdditionalType,
) {
  // Skip response handler for Swagger
  if (
    request.routeOptions.url?.startsWith("/docs") ||
    request.routeOptions.url?.startsWith("/swagger")
  ) {
    return payload;
  }
  const statusCode = reply.statusCode || 200;
  let isSuccess = statusCode >= 200 && statusCode < 300;

  reply.log.debug(payload, "RESPONSE PAYLOAD");
  if ("isError" in payload) {
    isSuccess = false;
  }

  let message: string;
  if (isSuccess) {
    message = payload.message || "Success";
  } else {
    message = payload.message || "An error occurred";
  }

  // if (statusCode >= 400) {
  //   return payload;
  // }

  // Define the response
  const response:
    | BaseApiResponseType
    | ListApiResponseWithAdditionalType = {
    status: isSuccess,
    statusCode: statusCode,
    message,
    data: null,
  };

  if (payload) {
    if ("records" in payload) {
      // Handle case where payload has a records property (IListPayload)
      response.data = {
        records: payload.records,
        metadata: payload.metadata,
        additional: payload.additional || {},
      };
    } else if ("record" in payload) {
      // Handle case where payload has a single record (IBasePayload)
      response.data = payload.record;
    } else {
      response.data = null;
    }
  }

  return response;
}
