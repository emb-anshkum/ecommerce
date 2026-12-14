# Search and filter the Verdora collection by price

Customers need to find a plant by name and budget within the loaded collection.

## Scope and constraints

Use client-side state and existing CSS Modules. Keep the original product order and existing loading and API error handling. Add no dependencies. Exclude sorting, persistence, featured plants, cart, checkout, API and database changes.

## Acceptance criteria

- [ ] Typing a partial name matches immediately regardless of case or surrounding spaces.
- [ ] Either price limit may be blank. Include both endpoints, including equal limits and zero.
- [ ] Combine all active filters and show the matching count.
- [ ] Explain invalid, negative or reversed prices separately from an empty result.
- [ ] Reset clears every field and restores the original list and count.
- [ ] Controls remain usable on a phone and by keyboard.
- [ ] Run existing and new tests, lint and production builds.
