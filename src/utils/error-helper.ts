import createError from "@fastify/error";
import { ERR_MESSAGE } from "../constants/error-message.constant";

export const ResourceNotExistedError = createError(
  "FLT_RESOURCE_NOT_EXIST",
  ERR_MESSAGE.RESOURCE_NOT_EXISTED,
  200,
);
export const ResourceAlreadyExisted = createError(
  "FLT_RESOURCE_ALREADY_EXIST",
  ERR_MESSAGE.RESOURCE_ALREADY_EXISTED,
  200,
);

export const RequestExeecedError = createError(
  "FLT_REQUEST_EXCEEDED",
  ERR_MESSAGE.REQUEST_EXCEEDED,
  400,
);

export const InvalidOTPError = createError(
  "FLT_INVALID_OTP",
  ERR_MESSAGE.INVALID_OTP,
  400,
);

export const UnauthoririzedAccessError = createError(
  "FLT_UNAUTHORIZED_ACCESS_ERROR",
  ERR_MESSAGE.UNAUTHORIZED_ACCESS,
  403,
);

export const InvalidError = createError(
  "FLT_INVALID_ERROR",
  ERR_MESSAGE.INVALID,
  400,
);

export const JWTExpiredError = createError(
  "JWT_TOKEN_EXPIRED",
  ERR_MESSAGE.JWT_TOKEN_EXPIRED,
  403,
);
