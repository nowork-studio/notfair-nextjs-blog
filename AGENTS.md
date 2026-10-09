# NotFair Next.js blog library

This public package is the server-side Next.js client for NotFair SEO content.
Keep the package name `notfair-nextjs-blog`, root and `/react` exports,
`NOTFAIR_SEO_API_KEY`, `NOTFAIR_SEO_API_URL`, and content API contract compatible.
Never expose the site API key in a browser bundle or commit credentials.
Native posts win slug collisions; preserve the existing-source fallback order.

Use Node.js 24 and `npm ci`. Run `npm test` before a release; it includes a
Next.js App Router build. Inspect the actual `npm pack` archive and verify
compiled JavaScript, declaration files, README, and LICENSE are present.
Increment package.json for each release and tag `v<version>` only after tests
pass. GitHub Releases are the current distribution source; npm publication
requires separately configured publisher authentication.
