# Repo Manager

_2026-12-17 21:11 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit link checker failed with exit code 1 due to 8 Payhip links returning 403 Forbidden responses from automated bot protection.

**Fix:** Update the audit link check script to exclude Payhip URLs or treat 403 status codes from Payhip as non-fatal warnings rather than test failures.

_category `code-bug` · confidence `high` · you: Approve a PR updating the link checker to allow or ignore 403 responses on Payhip domains._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50144102114)

### Deep Researcher

**What broke:** The backup AI returned markdown-formatted text starting with '**' instead of valid JSON across multiple retries, leading to a JSON parse error in 0_research.

**Fix:** Sanitize or extract JSON from markdown fences/text before parsing in 0_research, or enforce JSON response mode in the API call.

_category `flaky` · confidence `high` · you: None required unless repeated failures occur; verify whether the research script strips markdown formatting prior to JSON parsing._

_Worth re-running once — this looks transient._

Briefed to Mechanic: [#61](https://github.com/RecreationalViper/agent-hq/issues/61)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50112312011)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **8 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **10 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

