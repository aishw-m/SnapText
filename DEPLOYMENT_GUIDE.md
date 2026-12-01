# GitHub Pages deployment

The source changes must be reviewed and approved before they are pushed.

1. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
2. Push the approved changes to `main` (or merge an approved pull request).
3. Open **Actions → Deploy GitHub Pages** and wait for both jobs to succeed. The workflow can also be started manually.
4. Open https://aishw-m.github.io/Smart_Editor/ and verify that the editor appears directly, without a login.

The workflow installs locked dependencies, runs tests, builds a static Next.js export, uploads `out/`, and deploys it to Pages. The deployment job uses GitHub's generated token with `pages: write` and `id-token: write`; no Vercel, database, or API secrets are needed.

## Requirements and remaining setup

GitHub Pages and Actions must be enabled for this repository. Repository/organization policies and deployment-environment protection rules may require an administrator or deployment approval. The repository is public; its source and deployed application are public. The app does not send document contents to a backend.

GitHub Pages cannot run the old Next.js API routes, database, or cookie-based login. This version removes those features and saves documents in each browser instead. Cloud synchronization and permission-based collaboration are unavailable. Existing Vercel database documents must be exported separately before retiring that service.

The old Vercel deployment is not automatically deleted or disconnected by deploying Pages. After confirming the Pages site and preserving any old documents, retire that deployment separately if desired.

## Manual checks

- Open the root URL: the editor appears without authentication.
- Type and rename a document; reload and verify both persist.
- Create a second document; switch between them.
- Import text, Markdown, and Word files; verify formatted content.
- Download HTML and inspect it.
- Confirm assets load under `/Smart_Editor/` and no application API requests occur.
