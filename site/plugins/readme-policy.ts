const README_ONLY_SECTIONS = new Set(["table-of-contents", "documentation"]);

export const isDocumentationSiteSection = (id: string) =>
  !README_ONLY_SECTIONS.has(id);
