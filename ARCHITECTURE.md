# Architecture

Next.js generates static HTML, CSS, and JavaScript using `output: 'export'`. GitHub Pages serves the generated `out/` directory. There is no runtime server or application API.

`src/app/page.tsx` opens the editor directly and manages document selection, local saving, browser imports, and HTML export. `src/lib/local-documents.ts` validates stored data. `src/components/Editor.tsx` and `Toolbar.tsx` provide TipTap rich-text editing.

Documents are stored in localStorage under `smart-editor.documents.v1`. Storage failures are shown in the UI, and malformed existing data is not overwritten. HTML imports and exports are sanitized with DOMPurify. Markdown uses marked; Word imports use Mammoth's browser build.

Local storage is scoped to the site origin and browser profile; there is no cross-device synchronization or collaboration. Concurrent tabs are not coordinated. Download HTML backups before clearing browser storage.
