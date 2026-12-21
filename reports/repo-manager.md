# Repo Manager

_2026-12-21 23:48 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Deep Researcher

**What broke:** git push failed due to branch protection or insufficient permissions

**Fix:** Remove or modify the git push step in the workflow so it does not attempt to push directly to the protected main branch, or adjust branch protection settings to allow pushes from the GITHUB_TOKEN if appropriate

_category `permissions` · confidence `high` · you: Update the workflow to stop pushing to main or change branch protection settings to permit the action's token to push, then re‑run the workflow_

Briefed to Config Keeper: [#64](https://github.com/RecreationalViper/agent-hq/issues/64)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50891495386)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret that stores this token (e.g., GMAIL_REFRESH_TOKEN)

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret value in the repo settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50885806146)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **9 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **12 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **14 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

