# Repo Manager

_2026-12-20 21:30 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit script failed with exit code 1 after detecting 8 Payhip links returning HTTP 403 (Cloudflare/bot protection), which the script flagged as failing automated checks despite noting it is normal behavior.

**Fix:** Update the link-checking logic in the audit script to treat Payhip 403 responses as warnings or allowlist payhip.com domains so they do not trigger a non-zero exit code.

_category `code-bug` · confidence `high` · you: Review and approve a draft PR from mechanic updating the audit script's Payhip link-handling policy._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50670319356)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **8 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **9 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **11 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **13 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

