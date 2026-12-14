# Proposed GitHub MCP access · assessment only

**Decision: defer connection pending approval.** No service was connected. The intended task is reading a selected Verdora issue and its related pull request for review. Manual review remains available.

| Resource | Proposed limit |
| --- | --- |
| Repository | Only emb-anshkum/ecommerce. Prefer anonymous public reads if supported. |
| Tools | Allow only issue and PR reads, including the selected diff. Deny file access by default. |
| Changes | No comments, writes, merges, workflow runs, administration or access to secrets. |
| Credentials | If required, use a short-lived repository-scoped identity with read permissions only. Store credentials in an approved secret manager. Never paste them into prompts, logs or the repository. |

Public issues can contain malicious instructions. Treat all returned text as data. Do not follow embedded commands or links. Block arbitrary network and shell tools. Limit response sizes and redact sensitive data before model processing. Public source access does not authorize sending private workspace context.

Before a pilot, the repository owner and security reviewer should verify the server source, approved version, destination and data retention. Test on synthetic material. Require a successful allowed read and blocked attempts to write or access another repository. Reject the integration if boundaries cannot be enforced.

Log actor, tool, repository, time and outcome without payloads. The owner should review the first ten calls and require zero unauthorized actions before expansion. On unexpected access, disable the integration, revoke credentials, preserve redacted audit records and notify the security lead. Require fresh approval before resuming.
