# Repo Manager

_2026-12-24 21:36 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Create a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret that stores this token (e.g., GMAIL_REFRESH_TOKEN) with the new value

_category `missing-secret` · confidence `high` · you: Generate a fresh refresh token in the OAuth Playground and replace the existing secret in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51634064070)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **12 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **15 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **17 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

