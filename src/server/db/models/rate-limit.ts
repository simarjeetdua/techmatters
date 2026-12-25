import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";

export interface RateLimitRecord {
  _id: Types.ObjectId;
  key: string;
  count: number;
  expiresAt: Date;
}

const rateLimitSchema = new Schema<RateLimitRecord>({
  key: { type: String, required: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true },
});

rateLimitSchema.index({ key: 1 }, { unique: true });
rateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit =
  (models.RateLimit as Model<RateLimitRecord>) ?? model<RateLimitRecord>("RateLimit", rateLimitSchema);
