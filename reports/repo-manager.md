# Repo Manager

_2027-01-02 00:09 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit link checker failed with exit code 1 after receiving 403 Forbidden responses on 8 Payhip links, which block automated checks by default.

**Fix:** Update the audit link-checking logic or configuration to ignore 403 responses from Payhip or exclude payhip.com URLs from blocking automated checks.

_category `code-bug` · confidence `high` · you: Review and approve a PR that excludes or softens status code requirements for Payhip links in the audit script._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53204773160)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret used for Gmail authentication

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the Google OAuth Playground and replace the existing secret (e.g., GMAIL_REFRESH_TOKEN) in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53180643367)

## Waiting on you

- **#74** Friday: Hold memories for later when saving them fails — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **20 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **21 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **23 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **25 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

