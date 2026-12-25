import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";
import { DIFFICULTIES, HTTP_METHODS, PACKAGE_MANAGERS, PROJECT_CATEGORIES, SCREENSHOT_DEVICES } from "@/lib/catalog";
import type { ProjectData } from "@/lib/validation/project";

export interface ProjectRecord extends Omit<ProjectData, "repo"> {
  _id: Types.ObjectId;
  repo: ProjectData["repo"] & { verifiedAt?: Date };
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const screenshot = new Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true },
    caption: String,
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    device: { type: String, enum: SCREENSHOT_DEVICES, required: true },
    order: { type: Number, default: 0 },
  },
  { _id: false },
);

const setupStep = new Schema(
  {
    title: { type: String, required: true },
    cwd: { type: String, default: "." },
    packageManager: { type: String, enum: PACKAGE_MANAGERS, default: "none" },
    commands: [String],
    note: String,
  },
  { _id: false },
);

const environmentVariable = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    required: { type: Boolean, default: true },
    example: String,
    file: { type: String, required: true },
  },
  { _id: false },
);

const walkthroughStep = new Schema(
  { title: { type: String, required: true }, text: { type: String, required: true } },
  { _id: false },
);

const apiEndpoint = new Schema(
  {
    method: { type: String, enum: HTTP_METHODS, required: true },
    path: { type: String, required: true },
    text: { type: String, required: true },
    signedIn: { type: Boolean, default: false },
  },
  { _id: false },
);

const projectSchema = new Schema<ProjectRecord>(
  {
    title: { type: String, required: true, maxlength: 100 },
    slug: { type: String, required: true },
    shortDescription: { type: String, required: true, maxlength: 200 },
    fullDescription: { type: String, required: true },
    objectives: [String],
    walkthrough: [walkthroughStep],
    apiEndpoints: [apiEndpoint],
    priceInr: Number,
    category: { type: String, enum: PROJECT_CATEGORIES, required: true },
    difficulty: { type: String, enum: DIFFICULTIES, required: true },
    technologies: [String],
    features: [String],
    frontendDetails: String,
    backendDetails: String,
    databaseDetails: String,
    architecture: String,
    screenshots: [screenshot],
    repo: {
      owner: { type: String, required: true },
      name: { type: String, required: true },
      branch: { type: String, default: "main" },
      verifiedAt: Date,
    },
    sourceAvailable: { type: Boolean, default: true },
    liveUrl: String,
    prerequisites: [String],
    setupSteps: [setupStep],
    environmentVariables: [environmentVariable],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    seoTitle: String,
    seoDescription: String,
    publishedAt: Date,
  },
  { timestamps: true },
);

projectSchema.index({ slug: 1 }, { unique: true });
projectSchema.index({ published: 1, publishedAt: -1 });
projectSchema.index({ published: 1, featured: 1, publishedAt: -1 });
projectSchema.index({ published: 1, technologies: 1 });
projectSchema.index({ title: "text", shortDescription: "text", technologies: "text" });

export const Project = (models.Project as Model<ProjectRecord>) ?? model<ProjectRecord>("Project", projectSchema);
