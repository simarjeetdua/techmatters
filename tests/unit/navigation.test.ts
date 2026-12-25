import { describe, expect, it } from "vitest";
import { technologyLabel } from "@/lib/labels";
import { isActivePath } from "@/lib/navigation";

describe("isActivePath", () => {
  it.each([
    ["/", "/", true],
    ["/projects", "/", false],
    ["/projects", "/projects", true],
    ["/projects/prepflow", "/projects", true],
    ["/projects-archive", "/projects", false],
  ])("%s against %s is %s", (pathname, href, expected) => expect(isActivePath(pathname, href)).toBe(expected));
});

it("names technologies, including unknown ones", () => {
  expect(technologyLabel("nextjs")).toBe("Next.js");
  expect(technologyLabel("vector-database")).toBe("Vector database");
});
