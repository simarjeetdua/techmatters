import "server-only";
import mongoose, { type Mongoose } from "mongoose";
import { getServerEnv } from "@/lib/env/server";

// Kept on globalThis so hot reloads and concurrent requests share one connection pool.
const store = globalThis as typeof globalThis & { __techMattersDb?: Promise<Mongoose> };

export function connectToDatabase(): Promise<Mongoose> {
  store.__techMattersDb ??= mongoose
    .connect(getServerEnv().MONGODB_URI, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      // Indexes are created explicitly by syncIndexes(), not on every cold start.
      autoIndex: false,
    })
    .catch((error: unknown) => {
      store.__techMattersDb = undefined; // let the next request retry
      throw error;
    });
  return store.__techMattersDb;
}

export async function disconnectFromDatabase(): Promise<void> {
  store.__techMattersDb = undefined;
  await mongoose.disconnect();
}
