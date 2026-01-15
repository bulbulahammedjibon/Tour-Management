/* eslint-disable no-console */
import { Server } from "http";
import express, { type Application } from "express";
import mongoose from "mongoose";
import { envVars } from "./app/config/env.js";

let server: Server;

console.log(envVars.NODE_ENV);

const app: Application = express();
 
const startServer = async () => {
  try {
    await mongoose.connect(
       envVars.DB_URL
    );
    console.log("Connect to DB");

    server = app.listen(5000, () => {
      console.log("Server is listening port 5000");
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

process.on("unhandledRejection", (err) => {
  console.log("unhandle Rejection detection ... Server shutting down", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on("uncaughtException", (err) => {
  console.log("uncaught Exception detection ... Server shutting down", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on("SIGTERM", () => {
  console.log("Sigterm detection ... Server shutting down");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on("SIGINT", (err) => {
  console.log("SIGINT signal recived ... Server shutting down", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
// uncaughtException example
// throw new Error("I forgot to handle local error")

// unhandle rejection error example
// Promise.reject(new Error("i for"));
/**
 * unhandle rejection error
 * uncaught rejection error
 * signal termination error (sigterm)
 *
 */
export default app;
