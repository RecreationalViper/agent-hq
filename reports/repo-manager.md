# Repo Manager

_2026-12-08 13:13 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Web developer output failed guide validation checks due to forbidden terms ('AI/automation', 'Canva'), inclusion of a statistic, and invalid description length.

**Fix:** Adjust the web developer prompt or validation logic to ensure generated guides strictly comply with content restrictions.

_category `code-bug` · confidence `high` · you: Review and adjust the prompt or content validation rules in the web developer agent workflow._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48009264222)

### HQ Audit

**What broke:** 8 Payhip link(s) returned HTTP 403 Forbidden during automated link checking, causing the audit step to exit with code 1.

**Fix:** Update the link auditor script to handle or ignore HTTP 403 responses from Payhip domains rather than failing the audit step.

_category `network` · confidence `high` · you: Approve code update to allow link audit script to ignore HTTP 403 status code from Payhip links._

_Worth re-running once — this looks transient._

Briefed to Mechanic: [#54](https://github.com/RecreationalViper/agent-hq/issues/54)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47987922982)

## Waiting on you

- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#51** Worker reads brief comments and excerpts oversized files — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

