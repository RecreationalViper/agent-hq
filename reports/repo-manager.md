# Repo Manager

_2026-12-27 22:13 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Guide validation failed with error: 'slug already exists'.

**Fix:** Update the webdev generator logic to check existing slugs and append a unique identifier or pick a non-colliding slug before running checks.

_category `code-bug` · confidence `high` · you: Review the generated guide topic/slug or approve logic changes to handle duplicate slugs gracefully._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52164679908)

### HQ Audit

**What broke:** The link audit script reported 8 Payhip links returning HTTP 403 (expected behavior for Payhip blocking automated scrapers) and exited with code 1.

**Fix:** Update the link auditor to ignore 403 responses from Payhip domains or treat them as warnings rather than failing the audit step.

_category `code-bug` · confidence `high` · you: Review and adjust the link checking logic in the audit step to exclude or tolerate 403 responses from Payhip._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/52163431937)

## Waiting on you

- **#66** Fix junk reports and skipped weekly/monthly agents — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **8 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **15 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **16 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **18 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **20 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

