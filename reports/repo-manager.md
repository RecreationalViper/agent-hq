# Repo Manager

_2026-12-31 20:13 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Claude Check

**What broke:** tools/claude-check.mjs sends a `temperature` parameter in the API request, which is rejected with a 400 error by Anthropic for the configured model.

**Fix:** Remove or update the `temperature` parameter in tools/claude-check.mjs to comply with the model's API requirements.

_category `code-bug` · confidence `high`_

Briefed to Mechanic: [#70](https://github.com/RecreationalViper/agent-hq/issues/70)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53030612666)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Create a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret used for Gmail authentication (e.g., GMAIL_REFRESH_TOKEN)

_category `missing-secret` · confidence `high` · you: Generate a fresh refresh token in the OAuth Playground and store it in the appropriate GitHub secret; ensure the token has the required scopes and is not expired_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53013824312)

## Waiting on you

- **#69** Friday: a paid Claude brain with spending caps — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **12 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **20 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **22 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **24 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

