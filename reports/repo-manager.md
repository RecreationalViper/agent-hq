# Repo Manager

_2026-12-10 18:01 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The guide generation script failed validation checks because the generated draft mentioned Canva.

**Fix:** Update the webdev generator prompt to strictly forbid mentioning Canva or modify the validation check.

_category `code-bug` · confidence `high`_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48483679498)

## Waiting on you

- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#51** Worker reads brief comments and excerpts oversized files — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

