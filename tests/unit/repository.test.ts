import { describe, expect, it } from "vitest";
import { parseGitHubUrl, repositorySchema } from "@/lib/repo-access/repository";

describe("parseGitHubUrl", () => {
  it.each([
    "https://github.com/simarjeetdua/blog-generator",
    "https://github.com/simarjeetdua/blog-generator/",
    "https://github.com/simarjeetdua/blog-generator.git",
    "  https://GitHub.com/simarjeetdua/blog-generator  ",
  ])("accepts %s", (url) => {
    expect(parseGitHubUrl(url)).toEqual({ owner: "simarjeetdua", name: "blog-generator" });
  });

  it.each([
    "http://github.com/a/b",
    "https://github.com.evil.com/a/b",
    "https://evil.com/github.com/a/b",
    "https://user:pass@github.com/a/b",
    "https://github.com@evil.com/a/b",
    "https://github.com:8443/a/b",
    "https://github.com/a/b/tree/main",
    "https://github.com/a/b?x=1",
    "https://github.com/a/b#x",
    "https://github.com/a/..",
    "https://github.com/a/%2e%2e",
    "https://github.com\\evil/a/b",
    "https://github.com/a/b;calc",
    "https://github.com/a/b\nx",
    "https://github.com/--upload-pack/b",
    "git@github.com:a/b.git",
    "ssh://github.com/a/b",
    "javascript:alert(1)",
    "file:///c:/windows",
    "",
  ])("rejects %j", (url) => {
    expect(parseGitHubUrl(url)).toBeNull();
  });
});

describe("branch validation", () => {
  const valid = (branch: string) => repositorySchema.safeParse({ owner: "a", name: "b", branch }).success;

  it.each(["main", "release/1.0", "feature/new_ui"])("accepts %s", (b) => expect(valid(b)).toBe(true));
  it.each(["", "-x", "a..b", "a b", "a;b", "a/", "/a", "a.lock", "a/.b", "a&b", "$(x)", "a\nb"])("rejects %j", (b) =>
    expect(valid(b)).toBe(false),
  );
});
