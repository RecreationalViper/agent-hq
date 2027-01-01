# Repo Manager

_2027-01-01 01:39 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Guide validation script exited with code 1 because the draft contained a prohibited mention of "Canva" which failed the content checks

**Fix:** Update the validation logic (e.g., in tools/validateGuide.js) to either remove the Canva mention from the draft or adjust the whitelist to allow Canva if it is now acceptable

_category `code-bug` · confidence `high` · you: Review the draft content and either remove the Canva reference or approve it by updating the validation whitelist; then re‑run the workflow_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53041977419)

### HQ Audit

**What broke:** Payhip links returned HTTP 403 causing the audit script to exit with code 1

**Fix:** Modify the audit script (e.g., workers/0_audit) to treat 403 responses from Payhip as non‑fatal and continue processing instead of exiting with an error

_category `code-bug` · confidence `medium` · you: Review and merge the proposed PR that updates the script to handle 403 responses gracefully_

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53041454834)

### Friday Guard

**What broke:** log download refused: HTTP 404

**Fix:** Add the repository secret DISCORD_BOT_TOKEN (value must be a valid Discord bot token) in the repository settings under Settings → Secrets and variables → Actions.

_category `missing-secret` · confidence `high` · you: Create the missing DISCORD_BOT_TOKEN secret in the repo settings._

Briefed to Config Keeper: [#75](https://github.com/RecreationalViper/agent-hq/issues/75)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53031255100)

## Waiting on you

- **#74** Friday: Hold memories for later when saving them fails — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **20 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **22 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **24 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

