# Repo Manager

_2026-12-26 23:37 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit step exited with code 1 because the script treats Payhip 403 responses as fatal errors

**Fix:** Update the audit script to ignore 403 responses from Payhip URLs (e.g., skip or treat them as non‑blocking)

_category `code-bug` · confidence `high` · you: Review and merge the PR that adjusts the link‑checking logic to treat Payhip 403 as acceptable_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51998713956)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **8 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **15 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **17 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

