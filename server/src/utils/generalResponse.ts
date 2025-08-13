import { Response } from "express";

interface GeneralResponseData<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: any;
}

const responseService = {
  statusCodes: {
    ok: 200,
    created: 201,
    accepted: 202,
    noContent: 204,
    badRequest: 400,
    unauthorized: 401,
    forbidden: 403,
    notFound: 404,
    internalServerError: 500,
    serviceUnavailable: 503,
  },

  success<T>(res: Response, message: string, data: T) {
    return generalResponse<T>(res, this.statusCodes.ok, true, message, null, data);
  },

  error(res: Response, message: string, errors: any) {
    return generalResponse(res, this.statusCodes.badRequest, false, message, errors, null);
  },

  unauthorizedError(res: Response, message: string) {
    return generalResponse(res, this.statusCodes.unauthorized, false, message, "Unauthorized", null);
  },

  forbiddenError(res: Response, message: string) {
    return generalResponse(res, this.statusCodes.forbidden, false, message, "Forbidden", null);
  },

  notFoundError(res: Response, message: string) {
    return generalResponse(res, this.statusCodes.notFound, false, message, "Not Found", null);
  },

  internalServerError(res: Response, message: string) {
    return generalResponse(res, this.statusCodes.internalServerError, false, message, "Internal Server Error", null);
  },

  serviceUnavailableError(res: Response, message: string) {
    return generalResponse(res, this.statusCodes.serviceUnavailable, false, message, "Service Unavailable", null);
  },
};

export const generalResponse = <T>(
  res: Response,
  status: number,
  success: boolean,
  message: string,
  error: any,
  data: T | null
) => {
  const response: GeneralResponseData<T> = { success, message };

  if (success && data !== null) {
    response.data = data;
  } else if (!success && error) {
    response.error = error;
  }

  return res.status(status).json(response);
};

module.exports =  responseService;
