// src/server.ts

import { log } from "console";
import express, { Application } from "express";
const routes = require("./routes/index");
const envConfig = require("./config/index");
const db = require("./models");

const app: Application = express();

// Middleware for parsing JSON
app.use(express.json());

// API routes
app.use("/api/v1", routes);

const PORT: number = Number(envConfig.PORT) || 5000;

const start = async () => {
  try {
    await db.sequelize.isAuthenticate;
    console.log("Database connected...");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database error : ", error);
  }
};

start()