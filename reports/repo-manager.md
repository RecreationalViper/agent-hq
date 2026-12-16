# Repo Manager

_2026-12-16 03:57 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit script exits with code 1 because it treats Payhip 403 responses as fatal errors

**Fix:** Modify the audit script (0_audit) to ignore 403 responses from Payhip links and only fail on unexpected errors

_category `code-bug` · confidence `high` · you: Approve the change to the audit script to make 403 responses non‑fatal_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49537029801)

## Silent agents

These are on a schedule but have not run when they should have:

- **Gmail Junk Sweeper + Customer Care** — last ran 17h ago, expected every ~2h ([run](https://github.com/RecreationalViper/agent-hq/actions/runs/49528963833))

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **9 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

