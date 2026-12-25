import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/lib/env/schema";

describe("parseServerEnv", () => {
  it("accepts a valid configuration and applies defaults", () => {
    const env = parseServerEnv({ MONGODB_URI: "mongodb://localhost/techmatters", NEXT_PUBLIC_SITE_URL: "" });
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("names a missing variable", () => {
    expect(() => parseServerEnv({})).toThrow(/MONGODB_URI/);
  });

  it("never repeats a rejected value", () => {
    let message = "";
    try {
      parseServerEnv({ MONGODB_URI: "postgres://admin:hunter2@host/db" });
    } catch (error) {
      message = String(error);
    }
    expect(message).toMatch(/MONGODB_URI/);
    expect(message).not.toContain("hunter2");
  });
});
