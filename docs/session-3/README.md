# Session 3 · Verdora product discovery

Start with the [issue draft](github-issue.md) and [approved plan](agent-plan.md). The feature lives on `feature/product-search-filter`. See [pull request #2](https://github.com/emb-anshkum/ecommerce/pull/2).

## Implementation and review

The homepage passes all products to Collection. Only the displayed cards and count change. Reset clears local inputs. No search data is stored or transmitted. The original product list still feeds cart synchronization and featured sections.

Review the original feature with `git diff dc28bcc 904e983 -- client/src/app`. The follow-up commit `af5c029` addresses audit findings, upgrades the runtime and dependencies, and migrates the tests to Vitest. Review these changes separately with `git show af5c029`.

## Agent customization

[Repository instructions](../../.github/copilot-instructions.md) record a recurring project risk. Filtering upstream could remove hidden items from the data used to synchronize the bag. A repository instruction keeps that constraint available across future catalog tasks. The guidance is advisory and still needs test and human verification.

## Submission checklist

1. Read the [test evidence](test-evidence.md) and [MCP assessment](mcp-security-assessment.md). No integration was enabled.
2. Complete the [human review](human-review.md), record any findings and choose a recommendation.
3. Confirm the issue is linked from PR #2 and include the review decision and any remaining limitations.
