import { describe, expect, it } from "vitest";
import {
  getHomeLinks,
  getHomePath,
  getLocaleFromPathname,
  getLocalizedPath,
  getProjectPath,
} from "@/lib/site-content";

describe("site-content locale routing", () => {
  it("detects locale from pathname", () => {
    expect(getLocaleFromPathname("/")).toBe("pt");
    expect(getLocaleFromPathname("/projetos/ai-content-engine")).toBe("pt");
    expect(getLocaleFromPathname("/en")).toBe("en");
    expect(getLocaleFromPathname("/en/projects/ai-content-engine")).toBe("en");
  });

  it("builds home and project paths per locale", () => {
    expect(getHomePath("pt")).toBe("/");
    expect(getHomePath("en")).toBe("/en");
    expect(getProjectPath("pt", "x")).toBe("/projetos/x");
    expect(getProjectPath("en", "x")).toBe("/en/projects/x");
  });

  it("translates project paths between locales", () => {
    expect(getLocalizedPath("/projetos/ai-content-engine", "en")).toBe(
      "/en/projects/ai-content-engine",
    );
    expect(getLocalizedPath("/en/projects/ai-content-engine/", "pt")).toBe(
      "/projetos/ai-content-engine",
    );
  });

  it("falls back to the home of the other locale", () => {
    expect(getLocalizedPath("/", "en")).toBe("/en");
    expect(getLocalizedPath("/en", "pt")).toBe("/");
    expect(getLocalizedPath("/rota-antiga", "en")).toBe("/en");
  });
});

describe("getHomeLinks", () => {
  it("returns real links with the localized resume", () => {
    expect(getHomeLinks("pt").map((link) => link.href)).toEqual([
      "https://github.com/eedumarquess",
      "https://www.linkedin.com/in/eduardo-marquess/",
      "mailto:eedumarquess@gmail.com",
      "/curriculo-eduardo-marques-pt-br.pdf",
    ]);

    expect(getHomeLinks("en")[3]).toEqual({
      key: "resume",
      label: "Resume",
      href: "/resume-eduardo-marques-en.pdf",
      external: false,
    });
  });
});
