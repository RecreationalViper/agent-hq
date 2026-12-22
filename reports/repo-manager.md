# Repo Manager

_2026-12-22 20:50 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant because the OAuth refresh token for Account 1 is expired, wrong, or revoked.

**Fix:** Generate a new Google OAuth refresh token in OAuth Playground and update the Account 1 refresh token secret in repository secrets.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token using the Google OAuth Playground for Account 1 and update the corresponding repository secret._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51125626130)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **11 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **15 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

