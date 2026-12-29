# Repo Manager

_2026-12-29 20:27 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant – the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) in the Google OAuth Playground and update the repository secret used for Gmail authentication

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret in the repo's Settings → Secrets_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52583639358)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **17 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **18 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **20 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **22 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

