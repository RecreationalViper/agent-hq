# Repo Manager

_2027-01-02 19:39 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant because the OAuth refresh token for Account 1 has expired or been revoked.

**Fix:** Generate a new Google OAuth refresh token for Account 1 in the Google OAuth Playground (or set the OAuth app status to production to prevent 7-day expiration) and update the corresponding repository secret.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token for Account 1 via Google OAuth Playground and update the repository secret holding Account 1's refresh token._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53329018628)

## Waiting on you

- **#74** Friday: Hold memories for later when saving them fails — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **21 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **22 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **24 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **26 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

