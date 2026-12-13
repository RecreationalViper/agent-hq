# Repo Manager

_2026-12-13 07:35 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The web developer generation failed validation checks for 'a statistic' on both the initial draft and after rewriting.

**Fix:** Adjust the prompt instructions or validation criteria for 'a statistic' in the web developer build script to prevent repeated check failures.

_category `code-bug` · confidence `medium` · you: Review the web developer build script and validation checks for 'a statistic', or trigger a rerun if non-deterministic._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49074965205)

### HQ Audit

**What broke:** The audit step failed because automated link checks received 403 Forbidden responses from Payhip, which blocks automated scrapers.

**Fix:** Update the link-checking audit script to ignore or whitelist 403 responses specifically for Payhip URLs.

_category `code-bug` · confidence `high` · you: Review the link audit configuration or script to ignore 403 responses from Payhip domains._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49074804182)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed with invalid_grant because the OAuth refresh token for Account 1 has expired, been revoked, or is invalid.

**Fix:** Generate a new Gmail OAuth refresh token using Google OAuth Playground and update the secret for Account 1.

_category `missing-secret` · confidence `high` · you: Generate a new refresh token in the Google OAuth Playground and update the corresponding Account 1 Gmail refresh token secret in GitHub repository secrets._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/49055422001)

## Waiting on you

- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

