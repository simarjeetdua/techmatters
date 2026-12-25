import "server-only";
import { RateLimit } from "@/server/db/models";

const HOUR = 60 * 60 * 1000;

/** Counts one use of a key this hour and says whether it is still within the limit. */
export async function withinHourlyLimit(key: string, limit: number): Promise<boolean> {
  const window = Math.floor(Date.now() / HOUR);
  const hit = () =>
    RateLimit.findOneAndUpdate(
      { key: `${key}:${window}` },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((window + 1) * HOUR) } },
      { upsert: true, returnDocument: "after" },
    ).lean();
  // Two first requests can race to create the record; the loser finds it on the second try.
  const record = await hit().catch((error: { code?: number }) => {
    if (error.code === 11000) return hit();
    throw error;
  });
  return (record?.count ?? 1) <= limit;
}
