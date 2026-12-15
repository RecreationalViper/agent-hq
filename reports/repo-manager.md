# Repo Manager

_2026-12-15 08:38 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant because the OAuth refresh token for Account 1 is wrong, expired, or revoked.

**Fix:** The Google OAuth refresh token for Account 1 is expired or revoked. Google OAuth refresh token secret needs updating.

_category `missing-secret` · confidence `high` · you: Generate a new OAuth refresh token in the Google OAuth Playground and update the corresponding Gmail refresh token secret in repository settings._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49492332618)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **8 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

