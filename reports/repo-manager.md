# Repo Manager

_2026-12-23 21:19 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The automated guide generator produced a guide with a slug that already exists in the repository, failing the slug uniqueness check.

**Fix:** Update the guide generation/rewriting step to check existing slugs and ensure uniqueness before saving, or retry with a unique topic.

_category `code-bug` · confidence `high` · you: Review the guide generator script to ensure slug collision detection re-rolls or appends a suffix, or re-run the workflow if topics are randomly generated._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51436074217)

### Deep Researcher

**What broke:** The research planning step failed with 'ERROR: The planner returned no sub-questions', indicating the LLM or planning logic produced an empty set of sub-queries.

**Fix:** Update the research planner step to handle empty sub-question responses with a fallback query or a retry mechanism instead of failing immediately.

_category `code-bug` · confidence `high` · you: Re-run the workflow to test if the failure was non-deterministic, or inspect the planner prompt and script to add fallback handling for empty planner outputs._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51403789438)

### Gmail Junk Sweeper + Customer Care

**What broke:** Google sign-in failed: invalid_grant — the refresh token is wrong, expired or revoked

**Fix:** Generate a new OAuth refresh token (testing-mode tokens last 7 days) via the Google OAuth Playground and update the repository secret used for Gmail authentication

_category `missing-secret` · confidence `high` · you: Create a new refresh token in the OAuth Playground and replace the existing secret in the repository settings_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51395259613)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **11 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **12 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **14 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **16 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

