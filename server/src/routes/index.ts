import express, { Router } from "express";
const router: Router = express.Router();

const userRoutes = require("./user.routes");

router.use("/auth", userRoutes);

module.exports = router;
