
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import userRouter from "./routes/user.routes.js";

import type { Request, Response } from "express";

dotenv.config();

console.log("ENV FILE:", process.cwd());
console.log("MONGO URL:", process.env.MONGO_URL ? "FOUND" : "NOT FOUND");
const app = express();

app.use(express.json());

app.get("/get", (req: Request, res: Response) => {
  res.send("HELLO MONGODB WITH EXPRESS!");
});

app.use("/api/users", userRouter);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    const MONGO_URL = process.env.MONGO_URL;

    if (!MONGO_URL) {
      throw new Error("MONGO_URL is missing in .env file");
    }

    await mongoose.connect(MONGO_URL);

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
    });

  } catch (error) {
    console.error("Connection error:", error);
  }
};

startServer();
