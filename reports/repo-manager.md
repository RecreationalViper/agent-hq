# Repo Manager

_2026-12-30 22:49 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Process exited with code 1 in step . / 1_build due to draft failing checks (mentions AI/automation and statistic)

**Fix:** Update the draft validation script to relax or correct the checks that reject mentions of AI/automation and statistics, ensuring it returns success when appropriate

_category `code-bug` · confidence `medium` · you: Review and adjust the draft validation logic in the build script to align with the repo's policy on AI mentions and statistical content_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52845686098)

### HQ Audit

**What broke:** The audit step exited with code 1 because the script treats Payhip 403 responses as fatal errors, even though they are expected.

**Fix:** Modify the audit script to ignore 403 responses from Payhip links (e.g., skip or treat them as non‑blocking).

_category `code-bug` · confidence `high` · you: Update the script to handle Payhip 403 responses as non‑fatal._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52845364460)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret that stores this token

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret value in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52807834320)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **12 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **18 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **21 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **23 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

