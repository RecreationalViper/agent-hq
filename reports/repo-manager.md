# Repo Manager

_2026-12-14 10:56 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The link audit step exited with code 1 after Payhip returned HTTP 403 for automated requests, which the checker treated as a fatal failure despite noting it is expected behavior.

**Fix:** Update the link audit checker to allowlist Payhip domains or treat HTTP 403 responses from Payhip as non-fatal warnings instead of hard failures.

_category `code-bug` · confidence `high` · you: Review the mechanic's PR to allowlist Payhip 403 status codes in the link verification audit._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49222808345)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret used for the Gmail account (e.g., GMAIL_REFRESH_TOKEN) with the new value

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49196573667)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **7 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

