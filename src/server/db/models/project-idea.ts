import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";
import { DIFFICULTIES, IDEA_CATEGORIES } from "@/lib/catalog";
import type { ProjectIdeaData } from "@/lib/validation/project-idea";

export interface ProjectIdeaRecord extends ProjectIdeaData {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectIdeaSchema = new Schema<ProjectIdeaRecord>(
  {
    title: { type: String, required: true, maxlength: 100 },
    slug: { type: String, required: true },
    description: { type: String, required: true, maxlength: 500 },
    category: { type: String, enum: IDEA_CATEGORIES, required: true },
    difficulty: { type: String, enum: DIFFICULTIES, required: true },
    technologies: [String],
    features: [String],
    learningOutcomes: [String],
    published: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

projectIdeaSchema.index({ slug: 1 }, { unique: true });
projectIdeaSchema.index({ published: 1, category: 1, order: 1 });

export const ProjectIdea =
  (models.ProjectIdea as Model<ProjectIdeaRecord>) ?? model<ProjectIdeaRecord>("ProjectIdea", projectIdeaSchema);
