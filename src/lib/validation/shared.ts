import { z } from "zod";

export const slugSchema = z
  .string()
  .max(100)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

export const shortText = (max: number) => z.string().trim().min(1).max(max);
export const textList = (maxItems: number, maxLength = 300) => z.array(shortText(maxLength)).max(maxItems).default([]);
export const httpsUrl = z.url({ protocol: /^https$/, error: "Must be an https:// address" });
