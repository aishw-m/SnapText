import { describe, it, expect } from "vitest";
import { parseDocuments } from "../src/lib/local-documents";
describe("saved documents", () => {
  it("starts empty when no storage exists", () =>
    expect(parseDocuments(null)).toEqual([]));
  it("preserves rich text and titles", () => {
    const docs = [
      {
        id: "1",
        title: "Test",
        content: "<p><strong>00125</strong></p>",
        updatedAt: "now",
      },
    ];
    expect(parseDocuments(JSON.stringify(docs))).toEqual(docs);
  });
  it("rejects corrupt storage instead of replacing it", () => {
    expect(() => parseDocuments("{bad")).toThrow();
    expect(() => parseDocuments('[{"id":1}]')).toThrow();
  });
});
