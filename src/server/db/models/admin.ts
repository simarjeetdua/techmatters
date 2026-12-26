import "server-only";
import { model, models, Schema, type Model } from "mongoose";

/** Someone the owner has approved. The owner comes from CONTACT_TO_EMAIL and is never stored here. */
export interface AdminRecord {
  /** The email address in lower case, which also keeps it unique. */
  _id: string;
  createdAt: Date;
}

const adminSchema = new Schema<AdminRecord>(
  { _id: { type: String, required: true, maxlength: 254 } },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const Admin = (models.Admin as Model<AdminRecord>) ?? model<AdminRecord>("Admin", adminSchema);
