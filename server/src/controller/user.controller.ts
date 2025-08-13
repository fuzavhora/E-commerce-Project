import type { Request, Response, NextFunction } from "express";

// CommonJS import style in TypeScript
const userService = require("../services/user.service");
const responseService = require("../utils/generalResponse");

const userRegister = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);
    console.log("user : ", user);

    if(user.success === false){
      return responseService.error(res, user.message, "")
    }

    return responseService.success(res, "User created successfully", user);
  } catch (error) {
    console.error("error :", error);
  }
};

const userController = {
  userRegister,
};

// CommonJS export
module.exports = userController;
