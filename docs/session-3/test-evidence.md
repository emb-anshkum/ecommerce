# Session 3 validation

## GitHub Actions run #5

The [PR #2](https://github.com/emb-anshkum/ecommerce/pull/2) run summary supplied by Anshul showed success in 53 seconds.

| Node.js | Client Vitest | Server Vitest |
| --- | --- | --- |
| 22.x | 10/10 | 3/3 |
| 24.x | 10/10 | 3/3 |

The same 13 tests ran twice. Five image optimization warnings appeared on each Node version, for ten annotations across the homepage, Cart, FeatureCard, OrderSummary and ProductCard.

## Local verification after remediation

On Windows with Node 24.24.0 and npm 11, both builds, lint checks and all 13 tests passed. Local npm audits reported zero vulnerabilities for the root, client and server lockfiles. The workflow now fails audits at moderate severity or above.

[Collection tests](../../client/src/app/Collection.test.tsx) cover combined partial search, equal limits, one-sided bounds including zero, negative, malformed and over-precision prices, reversed ranges, no matches and reset. Existing product card and API tests also passed.

Anshul confirmed search, filtering, reset, cart and checkout in the [human review](human-review.md). Keyboard navigation, specific viewport widths, cart persistence across refreshes and live MongoDB connectivity remain unconfirmed.
