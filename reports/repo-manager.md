# Repo Manager

_2026-12-25 21:36 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed for Account 1 with invalid_grant: the OAuth refresh token is invalid, expired, or revoked.

**Fix:** Generate a new Google OAuth refresh token for Account 1 via Google OAuth Playground and update the corresponding repository secret.

_category `missing-secret` · confidence `high` · you: Generate a new Google OAuth refresh token in the OAuth Playground for Account 1 and update the Account 1 refresh token secret in GitHub repository secrets._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51821212746)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **16 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **18 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

