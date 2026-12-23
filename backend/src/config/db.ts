import mongoose from "mongoose";
import { getEnv } from "./env.js";

export async function connectDatabase(): Promise<void> {
  const { mongodbUri } = getEnv();
  if (!mongodbUri) {
    throw new Error("MONGODB_URI environment variable is required.");
  }

  await mongoose.connect(mongodbUri);
  console.log("Connected to MongoDB Atlas");
}
