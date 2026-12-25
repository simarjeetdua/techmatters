import { z } from "zod";

const OWNER = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const NAME = /^(?!\.{1,2}$)[\w.-]{1,100}$/;
// Mirrors the ref names VS Code's clone handler refuses, plus shell and URL metacharacters.
const BRANCH = /^(?![-./])(?!.*(?:\.\.|\/\/|\/\.|\.lock(?:\/|$)))[\w./-]{1,200}(?<![./])$/;

export const repositorySchema = z.object({
  owner: z.string().regex(OWNER, "Invalid GitHub owner"),
  name: z.string().regex(NAME, "Invalid GitHub repository name"),
  branch: z.string().regex(BRANCH, "Invalid branch name").default("main"),
});

export type Repository = z.infer<typeof repositorySchema>;

export function repositoryUrl({ owner, name }: Pick<Repository, "owner" | "name">): string {
  return `https://github.com/${owner}/${name}`;
}

/** Accepts only https://github.com/{owner}/{repo}; returns null for anything else. */
export function parseGitHubUrl(input: string): Pick<Repository, "owner" | "name"> | null {
  // Matching the raw text avoids URL-parser normalisation hiding "..", "\" or encoded characters.
  const match = /^https:\/\/github\.com\/([^/?#\\%\s]+)\/([^/?#\\%\s]+?)(?:\.git)?\/?$/i.exec(input.trim());
  const owner = match?.[1];
  const name = match?.[2];
  if (!owner || !name || !OWNER.test(owner) || !NAME.test(name)) return null;
  return { owner, name };
}
