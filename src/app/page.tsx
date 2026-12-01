"use client";
import { useEffect, useRef, useState } from "react";
import Editor from "@/components/Editor";
import {
  LocalDocument,
  parseDocuments,
  STORAGE_KEY,
} from "@/lib/local-documents";
import DOMPurify from "dompurify";
import { marked } from "marked";

const blank = (): LocalDocument => ({
  id: crypto.randomUUID(),
  title: "Untitled document",
  content: "<p></p>",
  updatedAt: new Date().toISOString(),
});
const clean = (html: string) =>
  DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "ul",
      "ol",
      "li",
      "h1",
      "h2",
      "h3",
      "blockquote",
      "code",
      "pre",
      "hr",
    ],
    ALLOWED_ATTR: [],
  });
export default function Home() {
  const [docs, setDocs] = useState<LocalDocument[]>([]),
    [active, setActive] = useState(""),
    [ready, setReady] = useState(false),
    [message, setMessage] = useState("Loading your editor…"),
    [busy, setBusy] = useState(false);
  const writable = useRef(true),
    file = useRef<HTMLInputElement>(null),
    current = useRef<LocalDocument[]>([]);
  useEffect(() => {
    try {
      let loaded = parseDocuments(localStorage.getItem(STORAGE_KEY));
      if (!loaded.length) loaded = [blank()];
      current.current = loaded;
      setDocs(loaded);
      setActive(loaded[0].id);
      setMessage("Ready. Documents save in this browser only.");
    } catch (e) {
      writable.current = false;
      const d = blank();
      current.current = [d];
      setDocs([d]);
      setActive(d.id);
      setMessage(String(e) + " Download your work to keep it.");
    }
    setReady(true);
  }, []);
  function persist(next: LocalDocument[]) {
    current.current = next;
    setDocs(next);
    if (!writable.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setMessage("Saved in this browser");
    } catch {
      setMessage(
        "Browser storage is full or unavailable. Download your work before leaving.",
      );
    }
  }
  function change(patch: Partial<LocalDocument>) {
    persist(
      current.current.map((d) =>
        d.id === active
          ? { ...d, ...patch, updatedAt: new Date().toISOString() }
          : d,
      ),
    );
  }
  function add() {
    const d = blank();
    persist([...current.current, d]);
    setActive(d.id);
  }
  async function upload(f: File) {
    setBusy(true);
    try {
      if (!f.size || f.size > 5 * 1024 * 1024)
        throw Error("Choose a nonempty file under 5 MB.");
      let html = "";
      if (/\.docx$/i.test(f.name)) {
        const mammoth = await import("mammoth");
        html = (
          await mammoth.convertToHtml({ arrayBuffer: await f.arrayBuffer() })
        ).value;
      } else if (/\.(md|markdown)$/i.test(f.name)) {
        html = await marked.parse(await f.text());
      } else if (/\.txt$/i.test(f.name)) {
        const element = document.createElement("div");
        element.textContent = await f.text();
        html = "<p>" + element.innerHTML.replace(/\n/g, "<br>") + "</p>";
      } else throw Error("Supported files: .txt, .md and .docx.");
      const d = {
        ...blank(),
        title: f.name.replace(/\.[^.]+$/, ""),
        content: clean(html),
      };
      persist([...current.current, d]);
      setActive(d.id);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Import failed");
    } finally {
      setBusy(false);
    }
  }
  const doc = docs.find((d) => d.id === active);
  function download() {
    if (!doc) return;
    const blob = new Blob(
      [
        '<!doctype html><html><head><meta charset="utf-8"><title>Document</title></head><body>' +
          clean(doc.content) +
          "</body></html>",
      ],
      { type: "text/html;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download =
      (doc.title.replace(/[^a-z0-9 _-]/gi, "_") || "document") + ".html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-semibold">SnapText</h1>
        <span className="text-sm text-gray-500">
          No login · Saved on your device
        </span>
      </header>
      <p className="text-sm text-gray-500 mb-4">
        Start writing below. Documents stay in this browser and are not shared
        or synced. Download copies before clearing browser data.
      </p>
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          className="border rounded px-3 py-2"
          disabled={!ready || busy}
          onClick={add}
        >
          New document
        </button>
        <button
          className="border rounded px-3 py-2"
          disabled={!ready || busy}
          onClick={() => file.current?.click()}
        >
          {busy ? "Importing…" : "Import .txt / .md / .docx"}
        </button>
        <button
          className="border rounded px-3 py-2"
          disabled={!doc}
          onClick={download}
        >
          Download HTML
        </button>
        <input
          ref={file}
          type="file"
          accept=".txt,.md,.markdown,.docx"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = "";
          }}
        />
      </div>
      <div role="status" className="text-sm text-gray-600 mb-5">
        {message}
      </div>
      {doc && (
        <>
          <label htmlFor="documents" className="text-sm mr-2">
            Your documents
          </label>
          <select
            id="documents"
            className="border rounded p-2 mb-4"
            value={active}
            onChange={(e) => setActive(e.target.value)}
          >
            {docs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title || "Untitled document"}
              </option>
            ))}
          </select>
          <label htmlFor="title" className="sr-only">
            Document title
          </label>
          <input
            id="title"
            value={doc.title}
            onChange={(e) => change({ title: e.target.value })}
            className="block w-full text-xl font-semibold p-3 border rounded mb-4"
          />
          <Editor
            key={doc.id}
            initialContent={doc.content}
            editable
            onChange={(content) => change({ content })}
          />
        </>
      )}
    </main>
  );
}
