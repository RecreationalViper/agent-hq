# Repo Manager

_2026-12-06 03:11 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Guide validation failed because the generated content mentions "Canva", which violates the repository's content policy checks

**Fix:** Update the validation configuration to either allow mentions of Canva or adjust the policy to relax the brand‑mention rule for the Web Developer workflow

_category `config` · confidence `high` · you: Modify the validation config (e.g., .github/validation.yml or the script that enforces brand‑mention rules) to reflect the desired policy and commit the change_

Briefed to Config Keeper: [#50](https://github.com/RecreationalViper/agent-hq/issues/50)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47577142528)

### HQ Audit

**What broke:** Step . / 0_audit exited with code 1 because the audit script treats 403 responses from Payhip links as fatal errors

**Fix:** Update the audit script to ignore 403 responses for Payhip links (e.g., treat them as non‑blocking) so the step returns exit code 0

_category `code-bug` · confidence `medium` · you: Approve a code change that adjusts the audit script’s error handling for Payhip 403 responses_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/47577027788)

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

