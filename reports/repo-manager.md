# Repo Manager

_2027-01-01 09:42 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Repo Checks

**What broke:** Log download returned HTTP 404; run logs and workflow file are unavailable.

**Fix:** Inspect the run directly in the GitHub Actions UI or re-trigger the workflow to obtain logs.

_category `unknown` · confidence `low` · you: Review the workflow run at https://github.com/RecreationalViper/agent-hq/actions/runs/53031255101 directly on GitHub or re-run it to view error logs._

Briefed to Mechanic: [#76](https://github.com/RecreationalViper/agent-hq/issues/76)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/53031255101)

## Waiting on you

- **#74** Friday: Hold memories for later when saving them fails — no "manager:merge" label
- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot · **13 days old**
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **19 days old**
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **21 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **22 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **25 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

