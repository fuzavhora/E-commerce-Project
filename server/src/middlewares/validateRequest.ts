// CommonJS runtime imports
const responseService = require("../utils/generalResponse");
const Joi = require("joi");

// Type-only import (TypeScript only, no runtime impact)
import type { Request, Response, NextFunction } from "express";

const validateSchema = (schema: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const errorDetail = error.details.map((err: any) => err.message)[0];
      return responseService.error(res, "validation error", errorDetail);
    }
    next();
  };
};

// CommonJS export
module.exports = validateSchema;
