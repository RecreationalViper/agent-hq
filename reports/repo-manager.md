# Repo Manager

_2026-12-10 02:56 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in for Account 1 failed with 'invalid_grant' because the OAuth refresh token has expired, been revoked, or timed out under Google's 7-day testing-mode limit.

**Fix:** Generate a new Google OAuth refresh token for Account 1 and update the corresponding repository secret.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token for Account 1 in the Google OAuth Playground (or set the OAuth app publishing status to Production to prevent 7-day expiration) and update the Account 1 refresh token secret in GitHub repository settings._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48445336622)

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

