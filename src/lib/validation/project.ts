import { z } from "zod";
import { DIFFICULTIES, HTTP_METHODS, MINIMUM_PRICE_INR, PACKAGE_MANAGERS, PROJECT_CATEGORIES, SCREENSHOT_DEVICES } from "@/lib/catalog";
import { repositorySchema } from "@/lib/repo-access/repository";
import { httpsUrl, shortText, slugSchema, textList } from "./shared";

// Uploaded images are https; launch images ship with the site under /screenshots.
const imageUrl = z.union([httpsUrl, z.string().regex(/^\/screenshots\/[\w-]+\.(?:webp|png|jpg)$/)]);

export const screenshotSchema = z.object({
  url: imageUrl,
  alt: shortText(200),
  caption: z.string().trim().max(300).optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  device: z.enum(SCREENSHOT_DEVICES),
  order: z.number().int().nonnegative().default(0),
});

const relativeFolder = z
  .string()
  .regex(/^(?:\.|[\w-][\w.-]*(?:\/[\w-][\w.-]*)*)$/, "Must be a folder inside the project")
  .default(".");

export const setupStepSchema = z.object({
  title: shortText(120),
  cwd: relativeFolder,
  packageManager: z.enum(PACKAGE_MANAGERS).default("none"),
  // One command per entry: "&&" is a syntax error in Windows PowerShell 5.1.
  commands: z
    .array(shortText(300).refine((c) => !/&&|[\r\n]/.test(c), "Enter one command per line, without &&"))
    .max(10)
    .default([]),
  note: z.string().trim().max(500).optional(),
});

export const environmentVariableSchema = z.object({
  name: z.string().regex(/^[A-Z_][A-Z0-9_]*$/i, "Invalid variable name"),
  description: shortText(300),
  required: z.boolean().default(true),
  example: z.string().max(200).optional(),
  file: shortText(100),
});

export const walkthroughStepSchema = z.object({ title: shortText(80), text: shortText(400) });

export const apiEndpointSchema = z.object({
  method: z.enum(HTTP_METHODS),
  path: z.string().regex(/^\/[\w/:.-]*$/, "Must start with /").max(120),
  text: shortText(160),
  signedIn: z.boolean().default(false),
});

export const projectInputSchema = z.object({
  title: shortText(100),
  slug: slugSchema,
  shortDescription: shortText(200),
  fullDescription: shortText(20_000),
  /** What a developer can learn from the code. */
  objectives: textList(12),
  /** How the main feature works, in order. */
  walkthrough: z.array(walkthroughStepSchema).max(8).default([]),
  /** For APIs, which have no screens to show. */
  apiEndpoints: z.array(apiEndpointSchema).max(40).default([]),
  /** A project with a price is for sale, so its repository link is never sent to the browser. */
  priceInr: z.number().int().min(MINIMUM_PRICE_INR).optional(),
  category: z.enum(PROJECT_CATEGORIES),
  difficulty: z.enum(DIFFICULTIES),
  technologies: z.array(slugSchema).min(1).max(30),
  features: textList(30),
  frontendDetails: z.string().max(5000).optional(),
  backendDetails: z.string().max(5000).optional(),
  databaseDetails: z.string().max(5000).optional(),
  architecture: z.string().max(5000).optional(),
  screenshots: z.array(screenshotSchema).max(20).default([]),
  repo: repositorySchema,
  /** Off hides every link to the repository, for example while leaked credentials are being removed. */
  sourceAvailable: z.boolean().default(true),
  liveUrl: httpsUrl.optional(),
  prerequisites: textList(12),
  setupSteps: z.array(setupStepSchema).max(15).default([]),
  environmentVariables: z.array(environmentVariableSchema).max(50).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  seoTitle: z.string().trim().max(70).optional(),
  seoDescription: z.string().trim().max(170).optional(),
});

export type ProjectInput = z.input<typeof projectInputSchema>;
export type ProjectData = z.output<typeof projectInputSchema>;
