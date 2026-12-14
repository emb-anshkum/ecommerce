# Session 3 · Verdora product discovery

Start with the [issue draft](github-issue.md) and [approved plan](agent-plan.md). The feature lives on `feature/product-search-filter`. The issue is local and no pull request has been opened.

## Implementation and review

The homepage passes all products to Collection. Only the displayed cards and count change. Reset clears local inputs. No search data is stored or transmitted. The original product list still feeds cart synchronization and featured sections.

Review the four-file change with `git diff dc28bcc -- client/src/app`. The separate session-3-feature.patch in the assignment workspace contains the same code and tests. The diff has 157 additions and 12 deletions. No API, dependency, credential or checkout files changed.

## Agent customization

[Repository instructions](../../.github/copilot-instructions.md) record a recurring project risk. Filtering upstream could remove hidden items from the data used to synchronize the bag. A repository instruction keeps that constraint available across future catalog tasks. The guidance is advisory and still needs test and human verification.

## Submission checklist

1. Read the [test evidence](test-evidence.md) and [MCP assessment](mcp-security-assessment.md). No integration was enabled.
2. Complete the [human review](human-review.md), record any findings and choose a recommendation.
3. If publishing, use the issue draft on GitHub and link it from a pull request against main. Include test results, remaining limitations and the review decision.
