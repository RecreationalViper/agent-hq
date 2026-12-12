# Repo Manager

_2026-12-12 18:02 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** The generated webdev guide failed automated content validation checks due to invented statistics or social proof.

**Fix:** Re-run the workflow to allow the generator another attempt, or update prompt constraints in the generator script to strictly forbid citing unverified statistics.

_category `flaky` · confidence `medium` · you: Trigger a re-run of the Web Developer workflow or approve prompt constraint updates if failures persist._

_Worth re-running once — this looks transient._

Briefed to Mechanic: [#59](https://github.com/RecreationalViper/agent-hq/issues/59)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48968947347)

### Web Developer

**What broke:** The generated guide failed validation checks because it still mentioned 'Canva' after rewriting.

**Fix:** Retry the generation workflow or adjust the generation prompt/forbidden-terms enforcement to ensure 'Canva' is excluded.

_category `flaky` · confidence `high` · you: Re-run the workflow. If it continues to fail content checks, inspect the webdev generation prompt and rewrite logic._

_Worth re-running once — this looks transient._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48949318565)

### Deep Researcher

**What broke:** The backup AI model returned markdown-formatted text beginning with '**' instead of valid raw JSON, causing JSON.parse to fail after multiple attempts.

**Fix:** Sanitize LLM output by extracting JSON blocks or stripping markdown formatting prior to JSON.parse, and request structured JSON output where supported.

_category `code-bug` · confidence `high` · you: Review and approve a draft PR from mechanic to add robust JSON extraction/fallback handling for AI responses._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/48931088747)

## Hiring

- **Code Bug Specialist** — [#60](https://github.com/RecreationalViper/agent-hq/pull/60) · `code-bug` has failed 3 times with no owner. Issue #45.

_The hire is a pull request because `manager/` is protected. Mark it ready, read the charter, then merge._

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

