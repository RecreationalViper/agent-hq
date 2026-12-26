# Repo Manager

_2026-12-26 19:44 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google OAuth refresh token for Account 1 expired or was revoked (invalid_grant, typically caused by 7-day expiration on testing-mode OAuth consent apps).

**Fix:** Generate a new OAuth refresh token for Account 1 via Google OAuth Playground (or publish the OAuth consent screen to avoid 7-day expiry) and update the secret in repository settings.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token for Gmail Account 1 and update the repository secret with the new token._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51976487711)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **15 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **17 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

