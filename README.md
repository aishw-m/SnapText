# SnapText

A browser-only rich-text editor hosted on GitHub Pages. Opening the site immediately opens the editor; no account, server, database, or paid API is required.

## Features

- Create and rename documents; switch between saved documents.
- Rich-text formatting with headings, lists, bold, italic, underline, and undo/redo.
- Save automatically in this browser's local storage.
- Import `.txt`, `.md`, `.markdown`, and `.docx` files up to 5 MB, processed on your device.
- Download the current document as HTML.

Documents are specific to the browser and site address. They are not synced or shared. Clearing browser data removes them; download copies to keep backups. Documents saved in the previous Vercel/database version are not automatically migrated. This repository does not implement image OCR or table extraction.

## Development

Use Node.js 22.

```sh
npm ci
npm run dev
npm test
```

Open http://localhost:3000. No environment secrets are needed.

## GitHub Pages

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md). The workflow tests the application and generates static files in `out/`, then deploys them using GitHub Pages.

Expected address after deployment: https://aishw-m.github.io/Smart_Editor/

```sh
GITHUB_PAGES=true npm run build
```

`GITHUB_PAGES=true` sets the `/Smart_Editor` base path. If the repository name changes, update `next.config.js`. The static build can be served without a Node.js server. Vercel and Turso are not required.

## Verification

`npm test` checks stored-document parsing and protects malformed saved data from being silently overwritten. `npm run build` includes TypeScript checks and static export. Previous server authentication, sharing, and upload tests were removed with those server features.
