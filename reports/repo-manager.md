# Repo Manager

_2026-12-28 21:07 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google OAuth sign-in failed with invalid_grant because Account 1's refresh token is expired, revoked, or invalid (often expiring after 7 days if the OAuth app is in testing mode).

**Fix:** Generate a new Google OAuth refresh token for Account 1 via the OAuth Playground and update the repository secret for Account 1's refresh token.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token for Account 1 in the Google OAuth Playground (or move the GCP OAuth consent screen from Testing to Production to prevent 7-day expirations), then update the Account 1 refresh token secret in repository secrets._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52385480582)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **9 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **16 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **17 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **21 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

