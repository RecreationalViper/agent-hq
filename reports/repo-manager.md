# Repo Manager

_2026-12-09 11:59 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The generated Web Developer guide failed output validation checks because the draft contained prohibited topics ('mentions AI/automation').

**Fix:** Refine the prompt parameters or relaxation/retry logic in the webdev guide generation tool to avoid generating forbidden AI/automation topics.

_category `code-bug` · confidence `high` · you: Approve updates to the prompt instructions or content validation criteria for the Web Developer workflow._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48241435185)

### pages build and deployment

**What broke:** HttpError: Deployment request failed for 9358be0984b5fcd1cab71e99ceeb484119e8f632 due to in progress deployment.

**Fix:** Wait for the running deployment fa5456fef2f5fb1c0f31338fff1c9214cf5538cb to complete or cancel it, and ensure concurrency settings are enabled for the workflow.

_category `flaky` · confidence `high` · you: Cancel the in-progress Pages deployment fa5456fef2f5fb1c0f31338fff1c9214cf5538cb or wait for it to finish, then re-run the workflow._

_Worth re-running once — this looks transient._

Briefed to Mechanic: [#56](https://github.com/RecreationalViper/agent-hq/issues/56)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48204924145)

## Hiring

- **Code Bug Specialist** — [#57](https://github.com/RecreationalViper/agent-hq/pull/57) · `code-bug` has failed 3 times with no owner. Issue #52.

_The hire is a pull request because `manager/` is protected. Mark it ready, read the charter, then merge._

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

