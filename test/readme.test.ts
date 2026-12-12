import { describe, expect, it } from "vitest";

import { isDocumentationSiteSection } from "../site/plugins/readme-policy.js";

describe("documentation README", () => {
  it("keeps the README-only Documentation section out of the site", () => {
    expect(isDocumentationSiteSection("documentation")).toBe(false);
    expect(isDocumentationSiteSection("about")).toBe(true);
  });
});
