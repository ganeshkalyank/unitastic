// @vitest-environment node
import { describe, expect, test, vi } from "vitest";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { renderPage } from "./prerender";

vi.mock("./firebase", () => ({ analytics: null, auth: null, db: null }));

describe("prerendered calculator pages", () => {
  test.each([
    ["attendance", "Class Skippability Calculator", "How the attendance estimate works"],
    ["cgpa", "CGPA Calculator", "How to calculate CGPA"],
    ["externals", "Expected Externals", "How to estimate external marks"],
    ["sgpa", "SGPA Calculator", "How to calculate SGPA"],
    ["targetcgpa", "Required SGPA Calculator", "How to calculate the SGPA you need"],
  ])("includes useful content and metadata for /%s", (route, heading, guide) => {
    const content = JSDOM.fragment(renderPage(route));

    expect(content.querySelectorAll("h1")).toHaveLength(1);
    expect(content.querySelector("h1").textContent).toBe(heading);
    expect(content.querySelector("h2").textContent).toBe(guide);
    expect(content.querySelector("title").textContent).toContain("Unitastic");
    expect(content.querySelector('meta[name="description"]').content).toBeTruthy();
    expect(content.querySelector('link[rel="canonical"]').href).toBe(
      `https://unitastic.netlify.app/${route}`,
    );
    expect(content.querySelector("button")).not.toBeNull();
  });

  test("rejects unknown routes", () => {
    expect(() => renderPage("unknown")).toThrow("Unknown prerender route");
  });

  test("Netlify routes calculator URLs to their generated HTML before the SPA fallback", () => {
    const redirects = readFileSync("public/_redirects", "utf8").trim().split("\n");
    const fallback = redirects.indexOf("/* /index.html  200");
    for (const route of ["attendance", "cgpa", "externals", "sgpa", "targetcgpa"]) {
      const rule = redirects.indexOf(`/${route} /${route}/index.html 200`);
      expect(rule).toBeGreaterThanOrEqual(0);
      expect(rule).toBeLessThan(fallback);
    }
  });
});
