import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

import { Header } from "@/components/Header";

describe("Header", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  it("keeps the project page when switching from portuguese to english", () => {
    mockPathname = "/projetos/ai-content-engine";

    const html = renderToStaticMarkup(createElement(Header));

    expect(html).toContain('href="/en/projects/ai-content-engine"');
    expect(html).toContain('href="/"');
    expect(html).toContain("Eduardo Marques");
    expect(html).toContain("Idioma");
  });

  it("keeps the project page when switching from english to portuguese", () => {
    mockPathname = "/en/projects/ai-content-engine";

    const html = renderToStaticMarkup(createElement(Header));

    expect(html).toContain('href="/projetos/ai-content-engine"');
    expect(html).toContain('href="/en"');
    expect(html).toContain("Language");
  });
});
