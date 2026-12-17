import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HomePageView } from "@/components/HomePageView";

describe("HomePageView", () => {
  it("renders the portuguese home with links and the project list", () => {
    const html = renderToStaticMarkup(
      createElement(HomePageView, { locale: "pt" }),
    );

    expect(html).toContain("Eduardo Marques");
    expect(html).toContain('href="https://github.com/eedumarquess"');
    expect(html).toContain('href="https://www.linkedin.com/in/eduardo-marquess/"');
    expect(html).toContain('href="mailto:eedumarquess@gmail.com"');
    expect(html).toContain('href="/curriculo-eduardo-marques-pt-br.pdf"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("Projetos");
    expect(html).toContain('href="/projetos/ai-content-engine"');
    expect(html).toContain('href="/projetos/integracoes-iilex"');
    expect(html).toContain("Foto de Eduardo Marques.");
  });

  it("renders the english home with localized resume and project routes", () => {
    const html = renderToStaticMarkup(
      createElement(HomePageView, { locale: "en" }),
    );

    expect(html).toContain("Projects");
    expect(html).toContain('href="/resume-eduardo-marques-en.pdf"');
    expect(html).toContain('href="/en/projects/document-parser"');
    expect(html).toContain("Photo of Eduardo Marques.");
  });
});
