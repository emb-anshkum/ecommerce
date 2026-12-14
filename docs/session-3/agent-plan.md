# Planning record · 15 December 2026

Branch `feature/product-search-filter` starts at `dc28bcc`.

Inspection found that useProducts synchronizes the full list with the cart. The homepage also looks up featured plants by ID. Filtering upstream could change both.

1. Isolate the collection grid and keep its three input values local.
2. Derive visible cards and count from the original list. Distinguish invalid prices from valid searches with no results.
3. Exercise search, boundaries, validation and reset with Jest and React Testing Library. Run lint and builds for both apps.
4. Capture the diff and results for human review.

Before code edits, Codex proposed live name search, inclusive minimum and maximum prices, validation, reset and count on the collection only, preserving featured plants, cart and API. Anshul selected **“Approve the plan and implement locally”**. No redirection was requested. Publication and merge remain outside this approval.
