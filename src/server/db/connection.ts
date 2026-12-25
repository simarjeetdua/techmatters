import "server-only";
import mongoose, { type Mongoose } from "mongoose";
import { getServerEnv } from "@/lib/env/server";

// Kept on globalThis so hot reloads and concurrent requests share one connection pool.
const store = globalThis as typeof globalThis & { __devlaunchDb?: Promise<Mongoose> };

export function connectToDatabase(): Promise<Mongoose> {
  store.__devlaunchDb ??= mongoose
    .connect(getServerEnv().MONGODB_URI, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      // Indexes are created explicitly by syncIndexes(), not on every cold start.
      autoIndex: false,
    })
    .catch((error: unknown) => {
      store.__devlaunchDb = undefined; // let the next request retry
      throw error;
    });
  return store.__devlaunchDb;
}

export async function disconnectFromDatabase(): Promise<void> {
  store.__devlaunchDb = undefined;
  await mongoose.disconnect();
}
