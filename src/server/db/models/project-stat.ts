import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";

/** Anonymous daily counters. These are clicks, not confirmed clones or downloads. */
export interface ProjectStatRecord {
  _id: Types.ObjectId;
  project: Types.ObjectId;
  day: Date;
  views: number;
  vscodeClicks: number;
  zipClicks: number;
  copyClicks: number;
  demoClicks: number;
}

const counter = { type: Number, default: 0 };

const projectStatSchema = new Schema<ProjectStatRecord>({
  project: { type: Schema.Types.ObjectId, ref: "Project", required: true },
  day: { type: Date, required: true },
  views: counter,
  vscodeClicks: counter,
  zipClicks: counter,
  copyClicks: counter,
  demoClicks: counter,
});

projectStatSchema.index({ project: 1, day: 1 }, { unique: true });

export const ProjectStat =
  (models.ProjectStat as Model<ProjectStatRecord>) ?? model<ProjectStatRecord>("ProjectStat", projectStatSchema);
