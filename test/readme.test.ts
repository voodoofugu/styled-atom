import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { parseReadme } from "../site/plugins/readme.js";

describe("documentation README", () => {
  it("keeps the README-only Documentation section out of the site", () => {
    const readme = parseReadme(readFileSync("README.md", "utf8"));

    expect(readme.sections.map((section) => section.title)).not.toContain(
      "Documentation",
    );
  });
});
