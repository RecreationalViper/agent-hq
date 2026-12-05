# Repo Manager

_2026-12-05 04:43 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### HQ Audit

**What broke:** The audit step exits with code 1 because the script treats Payhip 403 responses as fatal errors, even though they are expected.

**Fix:** Update the audit script to ignore 403 responses from Payhip links (e.g., skip error handling for status 403 or treat it as a non‑blocking condition).

_category `code-bug` · confidence `high` · you: Modify the audit script to treat Payhip 403 responses as acceptable and not cause a non‑zero exit code._

Briefed to Mechanic: [#44](https://github.com/RecreationalViper/agent-hq/issues/44)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47440636785)

### Deep Researcher

**What broke:** Backup AI step returned malformed JSON (unexpected '*', '**AI‑and‑S'...), causing JSON parse failure

**Fix:** Add validation and safe‑parse wrapper around the AI response before JSON.parse, and if invalid, log the raw output and exit with a clear error instead of propagating the parse exception

_category `code-bug` · confidence `high` · you: Review the updated parsing logic and approve the PR that adds the validation wrapper_

Briefed to Mechanic: [#45](https://github.com/RecreationalViper/agent-hq/issues/45)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47120055459)

## Waiting on you

- **#43** Drop direct Mistral leg before Free-plan API ends Jan 1 — no "manager:merge" label

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

