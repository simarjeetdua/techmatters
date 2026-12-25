import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";
import { MESSAGE_STATUSES } from "@/lib/catalog";

export interface ContactMessageRecord {
  _id: Types.ObjectId;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: (typeof MESSAGE_STATUSES)[number];
  emailDelivered: boolean;
  createdAt: Date;
}

const contactMessageSchema = new Schema<ContactMessageRecord>(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 254 },
    subject: { type: String, required: true, maxlength: 150 },
    message: { type: String, required: true, maxlength: 5000 },
    status: { type: String, enum: MESSAGE_STATUSES, default: "new" },
    emailDelivered: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

contactMessageSchema.index({ status: 1, createdAt: -1 });

export const ContactMessage =
  (models.ContactMessage as Model<ContactMessageRecord>) ??
  model<ContactMessageRecord>("ContactMessage", contactMessageSchema);
