export interface LocalDocument {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}
export const STORAGE_KEY = "smart-editor.documents.v1";
export function parseDocuments(raw: string | null): LocalDocument[] {
  if (!raw) return [];
  const data: unknown = JSON.parse(raw);
  if (
    !Array.isArray(data) ||
    !data.every(
      (d) =>
        d &&
        typeof d.id === "string" &&
        typeof d.title === "string" &&
        typeof d.content === "string" &&
        typeof d.updatedAt === "string",
    )
  )
    throw new Error(
      "Saved documents could not be read. They have not been overwritten.",
    );
  return data;
}
