# Repo Manager

_2026-12-29 03:59 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** Script exits with code 1 because Payhip links return HTTP 403, which the audit script treats as a fatal error

**Fix:** Update the audit script to treat 403 responses from Payhip as non‑fatal (e.g., skip or warn instead of exiting with error)

_category `code-bug` · confidence `high` · you: Modify the link‑checking logic in the audit script to ignore 403 responses from Payhip domains_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52415587283)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **16 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **17 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **22 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

