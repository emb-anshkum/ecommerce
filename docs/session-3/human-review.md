# Human review · pending

Reviewer __________  Date __________  Branch feature/product-search-filter

Start the API and storefront in separate terminals from the repository root with `npm run dev --prefix server` and `npm run dev --prefix client`. Open [the collection](http://localhost:3000/#top-selling). Use sample data and avoid real customer information.

- [ ] Compare the diff with the [issue](github-issue.md). Confirm scope, permissions and absence of secrets or new dependencies.
- [ ] Pick a visible plant. Search part of its name with mixed case and surrounding spaces. Set both price limits to its price. Verify the card and count.
- [ ] Try a negative price and a minimum above the maximum. Confirm clear errors. Try a nonexistent name with valid prices and verify the distinct empty message.
- [ ] Reset and verify all fields clear and the original order and count return.
- [ ] Use Tab and keyboard activation. Check focus, labels and layout at 375px and desktop widths.
- [ ] Add a plant, filter it out and confirm the bag retains it. Verify featured plants remain unchanged. Refresh and open checkout without submitting an order.
- [ ] Review test evidence and any warnings. Record defects with reproduction steps.

Findings and evidence links __________

Choose one recommendation and explain why.

- [ ] Merge
- [ ] Request changes
- [ ] Reject

Reason __________

Anshul owns follow-up and should escalate unresolved regressions to the project lead. Merge only after all checks pass and the reviewer approves. After release, repeat the search, reset and bag checks. Revert the feature commit if any fail and verify the original behavior.
