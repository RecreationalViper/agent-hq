# Repo Manager

_2026-12-19 21:51 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** Step . / 0_audit exited with code 1 because the audit script treats HTTP 403 responses from Payhip links as fatal errors

**Fix:** Update the audit script to treat 403 responses from Payhip URLs as non‑fatal (e.g., skip or log them) and ensure the script exits 0 when only Payhip links are blocked

_category `code-bug` · confidence `high`_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50528719882)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **8 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **12 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

