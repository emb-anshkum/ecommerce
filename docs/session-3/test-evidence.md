# Local validation · 15 December 2026

Windows, Node 20.17.0. Results summarized from the local runs.

| Command | Result |
| --- | --- |
| npm test --prefix client -- --runInBand | 2 suites, 10 tests passed |
| npm test --prefix server -- --runInBand | 1 suite, 3 tests passed |
| npm run lint | Exit 0. Five existing Next.js image optimization warnings. |
| npm run build --prefix server | TypeScript compilation passed |
| npm run build --prefix client | Passed in isolated client copy after the workspace build failed opening .next/trace with EPERM |
| git diff --check | No whitespace errors |

The isolated Next.js 14.2.35 build used the same source, public assets, configuration and installed dependencies without local environment files. It generated the homepage, checkout, order success and not-found routes.

[Collection tests](../../client/src/app/Collection.test.tsx) cover combined partial search, equal limits, one-sided bounds including zero, negative, malformed and over-precision prices, reversed ranges, no matches and reset. Existing product card and API tests also passed.

Browser layout, keyboard navigation, checkout and bag persistence still need human verification. No remote CI run was performed. Hold the merge decision until the reviewer records results.
