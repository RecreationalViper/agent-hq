# Repo Manager

_2026-12-18 22:27 UTC · `RecreationalViper/agent-hq` · token: `app` (downscoped to policy.json)_

## Broken runs

### Web Developer

**What broke:** Git clone/fetch failed with RPC error and HTTP 503 responses

**Fix:** No code change needed; the runner could not reach GitHub due to a transient service outage. Wait and re‑run the workflow when GitHub is reachable, or add a retry step if desired.

_category `network` · confidence `high` · you: None required – just re‑run the workflow after the service recovers_

_Worth re-running once — this looks transient._

Briefed to Mechanic: [#62](https://github.com/RecreationalViper/agent-hq/issues/62)

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50378470349)

### HQ Audit

**What broke:** Failed to connect to github.com and TLS errors during git operations

**Fix:** Check the runner's network connectivity and firewall settings; ensure it can reach https://github.com on port 443, and retry the job when connectivity is restored

_category `network` · confidence `high` · you: Verify that the self‑hosted runner (or GitHub hosted runner) has outbound internet access to github.com, no proxy or firewall blocks, and that GitHub's status page shows no incidents; then re‑run the workflow_

_Worth re-running once — this looks transient._

[run](https://github.com/RecreationalViper/agent-hq/actions/runs/50377220453)

## Hiring

- **Network Specialist** — [#63](https://github.com/RecreationalViper/agent-hq/pull/63) · `network` has failed 3 times with no owner. Issue #54.

_The hire is a pull request because `manager/` is protected. Mark it ready, read the charter, then merge._

## Waiting on you

- **#63** Hire: Network Specialist — draft — a draft is never merged by a robot
- **#60** Hire: Code Bug Specialist — draft — a draft is never merged by a robot
- **#58** Hire: Missing Secret Specialist — draft — a draft is never merged by a robot · **7 days old**
- **#57** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **9 days old**
- **#53** Hire: Code Bug Specialist — draft — a draft is never merged by a robot · **11 days old**

## The org

- `mechanic` — Investigate code-bug, network and flaky failures; create the smallest clear repair and a draft PR.
- `config-keeper` — Diagnose missing keys, provider quotas, access scopes and configuration. Explain what the owner must change; never edit secrets.
- `dependency-scout` — Research dependency and provider changes, then propose pinned low-risk updates and evidence.
- `docs-scribe` — Improve documentation, runbooks and reports to reflect the current repo; avoid changing code.
- `quartermaster` — Review the org chart, stale employee tasks, stale PRs, repeated incidents and weekly metrics; suggest what to hire next.

