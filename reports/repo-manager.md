# Repo Manager

_2026-12-23 01:20 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The guide generation step failed validation checks because the generated or selected guide slug already exists in the repository.

**Fix:** Update the guide generator logic to check existing slugs before creation and ensure unique slugs, or handle collisions gracefully.

_category `code-bug` · confidence `high` · you: Review the generated guide topic or slug conflict and ensure the generator filters out existing guide slugs._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51169438217)

### Trading Desk

**What broke:** Unexpected token '*', "**Quick ma"... is not valid JSON

**Fix:** Correct the truncated command in the "Save results" step – close the quote and provide a valid argument (e.g., `bash tools/save.sh "Trading Desk"`). This prevents the script from receiving malformed input that leads to JSON parsing errors.

_category `config` · confidence `high` · you: Edit the workflow file to fix the `run:` line of the "Save results" step so it reads: `run: | bash tools/save.sh "Trading Desk"`_

Briefed to Config Keeper: [#65](https://github.com/RecreationalViper/agent-hq/issues/65)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/51168342205)

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **10 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **11 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **15 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

