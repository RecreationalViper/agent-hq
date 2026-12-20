# Repo Manager

_2026-12-20 17:44 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant: the refresh token for Account 1 is expired, revoked, or invalid (often happens when Google OAuth app is in testing mode where tokens expire after 7 days).

**Fix:** Re-generate a valid OAuth refresh token for Account 1 via Google OAuth Playground and update the corresponding repository secret.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token for Account 1 in Google OAuth Playground (or publish the GCP OAuth app to prevent 7-day expiration) and update the Account 1 Google refresh token secret in GitHub repository settings._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50646043165)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **9 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **11 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **13 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

