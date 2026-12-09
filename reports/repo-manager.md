# Repo Manager

_2026-12-09 00:19 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant because the OAuth refresh token for Account 1 is expired, revoked, or invalid.

**Fix:** Generate a new Google OAuth refresh token and update the Account 1 refresh token secret in repository secrets.

_category `missing-secret` · confidence `high` · you: Generate a new Google OAuth refresh token for Account 1 (e.g. via Google OAuth Playground or by publishing the OAuth app to production) and update the corresponding secret in repository secrets._

Briefed to Config Keeper: [#55](https://github.com/RecreationalViper/agent-hq/issues/55)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48172097829)

## Waiting on you

- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#51** Worker reads brief comments and excerpts oversized files — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

