import express, { Router } from "express";

const router: Router = express.Router();

// CommonJS-style requires
const validateSchema = require("../middlewares/validateRequest");
const createUserSchema = require("../validations/userValidations");
const userController = require("../controller/user.controller");

router.post(
  "/register",
  validateSchema(createUserSchema),
  userController.userRegister
);

module.exports = router;
