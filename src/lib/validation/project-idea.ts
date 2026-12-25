import { z } from "zod";
import { DIFFICULTIES, IDEA_CATEGORIES } from "@/lib/catalog";
import { shortText, slugSchema, textList } from "./shared";

export const projectIdeaInputSchema = z.object({
  title: shortText(100),
  slug: slugSchema,
  description: shortText(500),
  category: z.enum(IDEA_CATEGORIES),
  difficulty: z.enum(DIFFICULTIES),
  technologies: z.array(slugSchema).min(1).max(15),
  features: textList(12),
  learningOutcomes: textList(12),
  published: z.boolean().default(false),
  order: z.number().int().nonnegative().default(0),
});

export type ProjectIdeaInput = z.input<typeof projectIdeaInputSchema>;
export type ProjectIdeaData = z.output<typeof projectIdeaInputSchema>;
