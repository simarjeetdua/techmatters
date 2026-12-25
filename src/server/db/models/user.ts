import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";

/** Name, email, avatar and role deliberately stay in Clerk. */
export interface UserRecord {
  _id: Types.ObjectId;
  clerkId: string;
  savedProjects: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserRecord>(
  {
    clerkId: { type: String, required: true },
    savedProjects: [{ type: Schema.Types.ObjectId, ref: "Project" }],
  },
  { timestamps: true },
);

userSchema.index({ clerkId: 1 }, { unique: true });

export const User = (models.User as Model<UserRecord>) ?? model<UserRecord>("User", userSchema);
