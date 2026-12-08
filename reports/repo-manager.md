# Repo Manager

_2026-12-08 01:59 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Deep Researcher

**What broke:** Backup AI response returned markdown-formatted text starting with asterisks ('**AI‑and‑S...') instead of raw valid JSON, causing JSON parsing to fail.

**Fix:** Sanitize and extract JSON from AI response strings (e.g. stripping markdown backticks/formatting) before parsing with JSON.parse, or update the prompt instructions to enforce strict raw JSON.

_category `code-bug` · confidence `high` · you: Approve a PR that sanitizes markdown/text formatting out of AI JSON responses before parsing, or re-run the workflow._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47956871512)

## Waiting on you

- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#51** Worker reads brief comments and excerpts oversized files — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

