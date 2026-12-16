# Repo Manager

_2026-12-16 15:31 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** 8 Payhip link(s) blocked automated checks (403, normal for Payhip; open one by hand if in doubt)

**Fix:** Update the link audit script/configuration to exclude or allow 403 responses from Payhip domain URLs.

_category `network` · confidence `high` · you: Manually verify the 8 Payhip links and approve excluding Payhip URLs from strict automated status code checks._

_Worth re-running once — this looks transient._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49743913119)

### Deep Researcher

**What broke:** The backup AI returned markdown-formatted text starting with bold syntax (`**`) instead of valid JSON, causing JSON parsing to fail.

**Fix:** Sanitize the AI output by stripping markdown formatting (e.g. bolding and markdown code blocks) before parsing JSON, or enforce JSON output mode in the prompt/API options.

_category `code-bug` · confidence `high` · you: Review and approve the code fix to safely parse non-strict AI JSON responses._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49724576400)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret that stores this token (e.g., GMAIL_REFRESH_TOKEN)

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret value in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49721531068)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **9 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

