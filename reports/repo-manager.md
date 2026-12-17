# Repo Manager

_2026-12-17 03:13 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit step exited with code 1 because the script treats Payhip 403 responses as fatal errors, even though they are expected.

**Fix:** Update the audit script to ignore 403 responses for Payhip links (e.g., skip or treat them as non‑blocking).

_category `code-bug` · confidence `high` · you: Review and merge a PR that adjusts the script to treat Payhip 403 responses as acceptable, then re‑run the workflow._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49924288658)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **10 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

